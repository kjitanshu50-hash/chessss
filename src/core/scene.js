// BLOCKVERSE — Three.js 3D scene: board, blocks, tray, ghost, particles.
// Performance notes:
//   - One shared RoundedBoxGeometry + one material per colour (cached).
//   - Placed blocks are pooled meshes (max 64), never re-allocated.
//   - Pixel ratio capped at 2; single shadow-casting light.

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BOARD_SIZE } from './logic.js';
import { PALETTE } from './pieces.js';

const CELL = 1;
const HALF = BOARD_SIZE / 2; // 4

export function cellToWorld(x, y) {
  return { x: x - HALF + 0.5, z: y - HALF + 0.5 };
}

export function worldToCell(wx, wz) {
  return { x: Math.floor(wx + HALF), y: Math.floor(wz + HALF) };
}

// ---------- tiny tween helper ----------
const tweens = [];
function tween({ dur = 0.3, delay = 0, ease = easeOutCubic, update, done }) {
  tweens.push({ t: -delay, dur, ease, update, done });
}
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function easeOutBack(t) { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
function stepTweens(dt) {
  for (let i = tweens.length - 1; i >= 0; i--) {
    const tw = tweens[i];
    tw.t += dt;
    if (tw.t < 0) continue;
    const k = Math.min(tw.t / tw.dur, 1);
    tw.update && tw.update(tw.ease(k));
    if (k >= 1) { tweens.splice(i, 1); tw.done && tw.done(); }
  }
}

// ---------- particle pool ----------
const MAX_PARTICLES = 600;
class Particles {
  constructor(scene) {
    this.pos = new Float32Array(MAX_PARTICLES * 3);
    this.col = new Float32Array(MAX_PARTICLES * 3);
    this.vel = new Float32Array(MAX_PARTICLES * 3);
    this.life = new Float32Array(MAX_PARTICLES);
    this.maxLife = new Float32Array(MAX_PARTICLES);
    this.cursor = 0;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.16, vertexColors: true, transparent: true, opacity: 0.95,
      depthWrite: false, sizeAttenuation: true,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this._c = new THREE.Color();
  }
  burst(wx, wz, hex, count = 14, spread = 1) {
    this._c.setHex(hex);
    for (let i = 0; i < count; i++) {
      const idx = this.cursor;
      this.cursor = (this.cursor + 1) % MAX_PARTICLES;
      this.pos[idx * 3] = wx + (Math.random() - 0.5) * 0.4;
      this.pos[idx * 3 + 1] = 0.5;
      this.pos[idx * 3 + 2] = wz + (Math.random() - 0.5) * 0.4;
      this.vel[idx * 3] = (Math.random() - 0.5) * 3.2 * spread;
      this.vel[idx * 3 + 1] = 2.5 + Math.random() * 3.5;
      this.vel[idx * 3 + 2] = (Math.random() - 0.5) * 3.2 * spread;
      const shade = 0.75 + Math.random() * 0.5;
      this.col[idx * 3] = this._c.r * shade;
      this.col[idx * 3 + 1] = this._c.g * shade;
      this.col[idx * 3 + 2] = this._c.b * shade;
      this.life[idx] = this.maxLife[idx] = 0.5 + Math.random() * 0.6;
    }
  }
  update(dt) {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      if (this.life[i] <= 0) {
        this.pos[i * 3 + 1] = -100;
        continue;
      }
      this.life[i] -= dt;
      this.vel[i * 3 + 1] -= 9 * dt;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      if (this.pos[i * 3 + 1] < 0.05) { this.pos[i * 3 + 1] = 0.05; this.vel[i * 3 + 1] *= -0.4; }
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.color.needsUpdate = true;
  }
}

export class Scene3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    this.cameraBase = new THREE.Vector3(0, 12, 10.5);
    this.camera.position.copy(this.cameraBase);
    this.camera.lookAt(0, 0, 1.0);

    this._buildLights();
    this._buildBoard();
    this._buildPool();
    this.particles = new Particles(this.scene);
    this.trayGroup = new THREE.Group();
    this.scene.add(this.trayGroup);
    this.ghostGroup = new THREE.Group();
    this.scene.add(this.ghostGroup);

    this._clock = new THREE.Clock();
    this._time = 0;
    this._shake = 0;
    this._raf = null;
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    this.resize();
  }

  start() {
    if (this._raf) return;
    const loop = () => {
      this._raf = requestAnimationFrame(loop);
      const dt = Math.min(this._clock.getDelta(), 0.05);
      this._time += dt;
      stepTweens(dt);
      this.particles.update(dt);
      // Gentle idle camera sway + engine-triggered shake.
      this._shake = Math.max(0, this._shake - dt * 2.6);
      const shake = this._shake;
      this.camera.position.x = this.cameraBase.x + Math.sin(this._time * 0.35) * 0.25
        + Math.sin(this._time * 38.7) * shake * 0.22;
      this.camera.position.y = this.cameraBase.y + Math.sin(this._time * 0.5) * 0.12
        + Math.cos(this._time * 42.3) * shake * 0.14;
      this.camera.lookAt(0, 0, 1.0);
      this.renderer.render(this.scene, this.camera);
    };
    loop();
  }

  dispose() {
    if (this._raf) cancelAnimationFrame(this._raf);
    window.removeEventListener('resize', this._onResize);
    this.renderer.dispose();
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Pull the camera back on narrow (portrait phone) screens.
    // Camera base distance scales with aspect so board + tray fit.
    const fit = Math.max(1, 0.95 / this.camera.aspect);
    this.cameraBase.set(0, 12 * fit, 10.5 * fit);
    this.camera.updateProjectionMatrix();
  }

  _buildLights() {
    const hemi = new THREE.HemisphereLight(0xbfd9ff, 0x2a1e4f, 0.9);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(5, 12, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -8; key.shadow.camera.right = 8;
    key.shadow.camera.top = 10; key.shadow.camera.bottom = -6;
    key.shadow.camera.far = 40;
    key.shadow.bias = -0.0005;
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x8ec5ff, 0.7);
    rim.position.set(-6, 4, -6);
    this.scene.add(rim);
  }

  _buildBoard() {
    const geo = new RoundedBoxGeometry(0.94, 0.5, 0.94, 3, 0.1);
    this.cellGeo = geo;
    this.materials = PALETTE.map((hex) => new THREE.MeshStandardMaterial({
      color: hex, roughness: 0.32, metalness: 0.08,
      emissive: hex, emissiveIntensity: 0.12,
    }));
    this.frozenMat = new THREE.MeshStandardMaterial({
      color: 0xbfe8ff, roughness: 0.15, metalness: 0.05,
      emissive: 0x6fc3ff, emissiveIntensity: 0.25, transparent: true, opacity: 0.92,
    });
    this.frozenCrackedMat = new THREE.MeshStandardMaterial({
      color: 0x9fd4f5, roughness: 0.4, metalness: 0.05,
      emissive: 0x6fc3ff, emissiveIntensity: 0.12, transparent: true, opacity: 0.85,
    });
    // Phase 2 materials (bomb / crystal / special blocks).
    this.bombMat = new THREE.MeshStandardMaterial({
      color: 0x2b2b33, roughness: 0.4, metalness: 0.35,
      emissive: 0xff4d00, emissiveIntensity: 0.4,
    });
    this.crystalMat = new THREE.MeshStandardMaterial({
      color: 0xdcf6ff, roughness: 0.12, metalness: 0.15,
      emissive: 0x6fd3ff, emissiveIntensity: 0.3, transparent: true, opacity: 0.92,
    });
    this.specialMat = new THREE.MeshStandardMaterial({
      color: 0xffc14d, roughness: 0.28, metalness: 0.2,
      emissive: 0xff8a00, emissiveIntensity: 0.55,
    });

    // Base plate.
    const base = new THREE.Mesh(
      new RoundedBoxGeometry(8.7, 0.6, 8.7, 4, 0.25),
      new THREE.MeshStandardMaterial({ color: 0x241b4d, roughness: 0.55, metalness: 0.15 }),
    );
    base.position.y = -0.32;
    base.receiveShadow = true;
    this.scene.add(base);

    // Cell pads (the 8x8 grid surface).
    this.padMat = new THREE.MeshStandardMaterial({ color: 0x352a6e, roughness: 0.6, metalness: 0.1 });
    this.zoneMat = new THREE.MeshStandardMaterial({
      color: 0x3a2f6b, roughness: 0.45, metalness: 0.15,
      emissive: 0xffb84d, emissiveIntensity: 0.55,
    });
    const padGeo = new RoundedBoxGeometry(0.9, 0.12, 0.9, 2, 0.05);
    this._pads = new Map();
    for (let y = 0; y < BOARD_SIZE; y++) {
      for (let x = 0; x < BOARD_SIZE; x++) {
        const pad = new THREE.Mesh(padGeo, this.padMat);
        const w = cellToWorld(x, y);
        pad.position.set(w.x, -0.06, w.z);
        pad.receiveShadow = true;
        this.scene.add(pad);
        this._pads.set(`${x},${y}`, pad);
      }
    }

    // Soft shadow-catcher ground far below.
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.ShadowMaterial({ opacity: 0.25 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.65;
    ground.receiveShadow = true;
    this.scene.add(ground);
  }

  _buildPool() {
    this.pool = [];
    for (let i = 0; i < 80; i++) {
      const m = new THREE.Mesh(this.cellGeo, this.materials[0]);
      m.castShadow = true;
      m.receiveShadow = true;
      m.visible = false;
      this.scene.add(m);
      this.pool.push(m);
    }
    this._poolIdx = 0;
  }

  _takeMesh() {
    const m = this.pool[this._poolIdx];
    this._poolIdx = (this._poolIdx + 1) % this.pool.length;
    return m;
  }

  /** Reset the 3D view to an empty board + empty tray (screen transitions). */
  resetScene() {
    if (this._pads) for (const pad of this._pads.values()) pad.material = this.padMat;
    for (const m of this.pool) m.visible = false;
    this._poolIdx = 0;
    while (this.trayGroup.children.length) {
      const g = this.trayGroup.children.pop();
      this.trayGroup.remove(g);
    }
    this.traySlots = [];
    this.hideGhost();
  }

  /** Pick the right material for any cell encoding (Phase 1 + Phase 2 kinds). */
  _materialForCell(cell) {
    if (cell.f !== undefined) return cell.f >= 2 ? this.frozenMat : this.frozenCrackedMat;
    if (cell.kind === 'bomb') return this.bombMat;
    if (cell.kind === 'crystal') return this.crystalMat;
    if (cell.kind === 'special') return this.specialMat;
    return this.materials[cell.c % this.materials.length];
  }

  /** Sync the 3D board with the logic board (after any mutation).
   *  Optional `zoneCells` (array of [x, y]) tints the matching cell pads
   *  so the active objective zone stays visible throughout the level. */
  syncBoard(board, zoneCells = null) {
    // Zone-tinted pads (all other pads stay normal).
    const zoneSet = new Set((zoneCells || []).map(([x, y]) => `${x},${y}`));
    for (const [key, pad] of this._pads) {
      pad.material = zoneSet.has(key) ? this.zoneMat : this.padMat;
    }
    // Hide all pooled meshes, then place one per occupied cell.
    for (const m of this.pool) m.visible = false;
    this._poolIdx = 0;
    for (let y = 0; y < BOARD_SIZE; y++) {
      for (let x = 0; x < BOARD_SIZE; x++) {
        const cell = board[y][x];
        if (cell === 0) continue;
        const m = this._takeMesh();
        const w = cellToWorld(x, y);
        m.position.set(w.x, 0.25, w.z);
        m.scale.setScalar(1);
        m.material = this._materialForCell(cell);
        m.visible = true;
      }
    }
  }

  /** Animate blocks popping in at the given cells. `cellKind` (optional)
   *  overrides the default normal colour material for the whole piece. */
  animatePlace(cells, colour, cellKind) {
    const mat = cellKind === 'bomb' ? this.bombMat
      : cellKind === 'crystal' ? this.crystalMat
      : cellKind === 'special' ? this.specialMat
      : this.materials[colour % this.materials.length];
    cells.forEach(([x, y], i) => {
      const m = this._takeMesh();
      const w = cellToWorld(x, y);
      m.material = mat;
      m.position.set(w.x, 0.25, w.z);
      m.scale.setScalar(0.01);
      m.visible = true;
      tween({
        dur: 0.28, delay: i * 0.03, ease: easeOutBack,
        update: (k) => m.scale.setScalar(Math.max(k, 0.01)),
      });
    });
  }

  /** Particles + shrink animation for cleared cells. */
  animateClear(cells, preBoard) {
    for (const [x, y] of cells) {
      const w = cellToWorld(x, y);
      const cell = preBoard[y][x];
      const hex = cell && cell.f !== undefined ? 0xbfe8ff : 0xffffff;
      this.particles.burst(w.x, w.z, hex, 12);
      // Shrink the pooled mesh sitting on this cell.
      for (const m of this.pool) {
        if (!m.visible) continue;
        if (Math.abs(m.position.x - w.x) < 0.01 && Math.abs(m.position.z - w.z) < 0.01) {
          const mesh = m;
          tween({ dur: 0.18, update: (k) => mesh.scale.setScalar(Math.max(1 - k, 0.01)) });
          break;
        }
      }
    }
  }

  // ---------- tray ----------
  /**
   * Render the tray. `activeIdx === null` (Phase 1/2) keeps all slots fully
   * bright and playable. When `activeIdx` is set (campaign lookahead), the
   * active slot stays bright and the rest render dimmed + non-interactive.
   */
  setTray(tray, activeIdx = null) {
    // Clear old tray meshes.
    while (this.trayGroup.children.length) {
      const g = this.trayGroup.children.pop();
      this.trayGroup.remove(g);
    }
    this.traySlots = [];
    const slotX = [-2.6, 0, 2.6];
    tray.forEach((piece, i) => {
      if (!piece) return;
      const group = this._buildPieceMesh(piece);
      group.position.set(slotX[i], 0.25, 6.4);
      const dimmed = activeIdx !== null && i !== activeIdx;
      if (dimmed) {
        group.traverse((o) => {
          if (o.isMesh) {
            o.material = o.material.clone();
            o.material.transparent = true;
            o.material.opacity = 0.32;
          }
        });
      }
      group.userData.slotIndex = i;
      group.userData.home = group.position.clone();
      group.userData.piece = piece;
      group.userData.dimmed = dimmed;
      this.trayGroup.add(group);
      this.traySlots.push(group);
    });
  }

  _buildPieceMesh(piece) {
    const group = new THREE.Group();
    const mat = this.materials[piece.colour % this.materials.length];
    // Cells are built at full board size; the group scale (0.62 in the tray,
    // 1.0 while dragging) handles display size so the ghost aligns exactly.
    const xs = piece.shape.cells.map((c) => c[0]);
    const ys = piece.shape.cells.map((c) => c[1]);
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2;
    const cy = (Math.max(...ys) + Math.min(...ys)) / 2;
    for (const [dx, dy] of piece.shape.cells) {
      const m = new THREE.Mesh(this.cellGeo, mat);
      m.castShadow = true;
      m.position.set(dx - cx, 0, dy - cy);
      m.scale.setScalar(0.92);
      group.add(m);
    }
    group.scale.setScalar(0.62);
    group.userData.centre = { cx, cy };
    return group;
  }

  /** Animate a tray piece sliding back to its slot. */
  returnToTray(group) {
    const home = group.userData.home;
    const from = group.position.clone();
    const fromScale = group.scale.x;
    tween({
      dur: 0.25, ease: easeOutCubic,
      update: (k) => {
        group.position.lerpVectors(from, home, k);
        group.scale.setScalar(fromScale + (0.62 - fromScale) * k);
      },
    });
  }

  /** Animate a fresh tray dealing in. */
  dealIn() {
    this.traySlots.forEach((g, i) => {
      const home = g.userData.home;
      const start = new THREE.Vector3(home.x, home.y + 1.2, home.z + 1.5);
      g.position.copy(start);
      g.scale.setScalar(0.01);
      tween({
        dur: 0.35, delay: i * 0.08, ease: easeOutBack,
        update: (k) => {
          g.position.lerpVectors(start, home, k);
          g.scale.setScalar(Math.max(0.62 * k, 0.01));
        },
      });
    });
  }

  // ---------- ghost preview ----------
  showGhost(shape, x, y, valid) {
    this.hideGhost();
    const mat = valid ? this.ghostValidMat : this.ghostInvalidMat;
    if (!mat) {
      this.ghostValidMat = new THREE.MeshBasicMaterial({
        color: 0x7CFC9A, transparent: true, opacity: 0.45, depthWrite: false,
      });
      this.ghostInvalidMat = new THREE.MeshBasicMaterial({
        color: 0xff5b6a, transparent: true, opacity: 0.4, depthWrite: false,
      });
    }
    const useMat = valid ? this.ghostValidMat : this.ghostInvalidMat;
    for (const [dx, dy] of shape.cells) {
      const cx = x + dx, cy = y + dy;
      if (cx < 0 || cy < 0 || cx >= BOARD_SIZE || cy >= BOARD_SIZE) continue;
      const m = new THREE.Mesh(this.cellGeo, useMat);
      const w = cellToWorld(cx, cy);
      m.position.set(w.x, 0.28, w.z);
      m.scale.setScalar(0.95);
      this.ghostGroup.add(m);
    }
  }

  hideGhost() {
    while (this.ghostGroup.children.length) {
      const m = this.ghostGroup.children.pop();
      this.ghostGroup.remove(m);
    }
  }

  // ---------- Phase 2 FX ----------
  /** Particle burst + pop-shrink at a cell (engine blockDestroyed events). */
  fxDestroyCell(x, y, hex = 0xffffff, intensity = 1) {
    const w = cellToWorld(x, y);
    this.particles.burst(w.x, w.z, hex, Math.round(10 + 8 * intensity), 1.1);
    for (const m of this.pool) {
      if (!m.visible) continue;
      if (Math.abs(m.position.x - w.x) < 0.01 && Math.abs(m.position.z - w.z) < 0.01) {
        const mesh = m;
        tween({ dur: 0.18, update: (k) => mesh.scale.setScalar(Math.max(1 - k, 0.01)) });
        break;
      }
    }
  }

  /** Small icy burst for a damaged ice block (engine blockDamaged events). */
  fxIceChip(x, y, intensity = 1) {
    const w = cellToWorld(x, y);
    this.particles.burst(w.x, w.z, 0xbfe8ff, Math.round(7 + 5 * intensity), 0.7);
  }

  /** Wide particle scatter for special-block shockwaves. */
  fxShockwave(x, y, hex = 0xffd27f, intensity = 1) {
    const w = cellToWorld(x, y);
    this.particles.burst(w.x, w.z, hex, Math.round(22 * intensity), 2.4);
  }

  /** Kick the camera a little (engine comboTriggered events). */
  fxShake(amount = 0.5) {
    this._shake = Math.min(1.2, this._shake + amount);
  }

  // ---------- picking ----------
  raycaster() {
    if (!this._raycaster) this._raycaster = new THREE.Raycaster();
    return this._raycaster;
  }

  /** Raycast a pointer event; returns { trayIndex } or null. */
  pickTrayPiece(event) {
    const rect = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    const rc = this.raycaster();
    rc.setFromCamera(ndc, this.camera);
    const hits = rc.intersectObjects(this.trayGroup.children, true);
    if (!hits.length) return null;
    let obj = hits[0].object;
    while (obj && obj.userData.slotIndex === undefined) obj = obj.parent;
    return obj ? obj.userData.slotIndex : null;
  }

  /** Raycast a pointer event onto the board plane; returns board cell or null. */
  pickBoardCell(event) {
    const rect = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    const rc = this.raycaster();
    rc.setFromCamera(ndc, this.camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hit = new THREE.Vector3();
    if (!rc.ray.intersectPlane(plane, hit)) return null;
    const cell = worldToCell(hit.x, hit.z);
    if (cell.x < 0 || cell.y < 0 || cell.x >= BOARD_SIZE || cell.y >= BOARD_SIZE) return null;
    return cell;
  }

  /** Move a dragged piece to follow the pointer (lifted, offset up-screen
   *  so the finger does not cover the piece). */
  moveDragged(group, event) {
    const rect = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    const rc = this.raycaster();
    rc.setFromCamera(ndc, this.camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.6);
    const hit = new THREE.Vector3();
    if (rc.ray.intersectPlane(plane, hit)) {
      group.position.set(hit.x, 1.6, hit.z - 1.3);
    }
  }

  /** Board cell that the dragged piece's origin (top-left shape cell) is over. */
  draggedTargetCell(group) {
    const { cx, cy } = group.userData.centre;
    return worldToCell(group.position.x - cx, group.position.z - cy);
  }
}
