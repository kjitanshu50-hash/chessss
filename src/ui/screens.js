// BLOCKVERSE — UI screens (home, level map, HUD, modals).
// All screens are rendered as HTML/CSS overlays on top of the 3D canvas.

import { LEVELS, CHAPTERS, getChapter, objectiveText } from '../data/levels.js';
import { isLevelUnlocked, totalStars } from '../services/storage.js';
import { totalCampaignStars } from '../core/campaign.js';
import { audio } from '../core/audio.js';

const ui = () => document.getElementById('ui');

// ---------- inline SVG icons (premium, no emoji) ----------
const ICONS = {
  play: '<path d="M7 4.5v15l13-7.5z" fill="currentColor"/>',
  pause: '<path d="M7 4h3.4v16H7zM13.6 4H17v16h-3.4z" fill="currentColor"/>',
  restart: '<path d="M12 5V2L7 6.5 12 11V7.6a5 5 0 1 1-5 5.4H4.5A7.5 7.5 0 1 0 12 5z" fill="currentColor"/>',
  home: '<path d="M12 3 2.5 11h2.7v9.5h6.1V14h2.4v6.5h6.1V11h2.7z" fill="currentColor"/>',
  map: '<path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3-6-3zm0 2.2 6 3-1.2 11.4L9 14.5V5.2zm6 0v9.3l3 1.5V6.2l-3-2.2z" fill="currentColor"/>',
  star: '<path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" fill="currentColor"/>',
  lock: '<path d="M12 2a4.5 4.5 0 0 0-4.5 4.5V10H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1.5V6.5A4.5 4.5 0 0 0 12 2zm0 2a2.5 2.5 0 0 1 2.5 2.5V10H9.5V6.5A2.5 2.5 0 0 1 12 4z" fill="currentColor"/>',
  back: '<path d="M20 11H7.6l5.4-5.4-1.4-1.4L3 11l8.6 8.6 1.4-1.4L7.6 11H20z" fill="currentColor"/>',
  close: '<path d="M6.4 5.6 12 11.2l5.6-5.6 1.4 1.4-5.6 5.6 5.6 5.6-1.4 1.4-5.6-5.6-5.6 5.6-1.4-1.4 5.6-5.6L5 7z" fill="currentColor"/>',
  sound: '<path d="M3 9v6h4l5 4.5v-15L7 9H3zm13.5.4 2.8-2.8 1.4 1.4-2.8 2.8 2.8 2.8-1.4 1.4-2.8-2.8-2.8 2.8-1.4-1.4 2.8-2.8zM11 3.6 17.2 8H5.5V7.4a12 12 0 0 1-1.5-3.6z" fill="currentColor"/>',
  music: '<path d="M9 3 20 1.5V14a3.5 3.5 0 1 1-2.5-3.4V6.6l-7 1.3v6.6a4.5 4.5 0 1 1-3-4.3V3z" fill="currentColor"/>',
  haptics: '<path d="M10 2h4l1 3H9z" fill="currentColor"/><rect x="8" y="6" width="8" height="17" rx="2.5" fill="currentColor"/>',
  trophy: '<path d="M6 2h12v3h3.5v3.6A4.9 4.9 0 0 1 17 13.3a4.3 4.3 0 0 1-2 3.5v2.2h3.5v2.3h-11V18.5h3.5v-2.2a4.3 4.3 0 0 1-2-3.5 4.9 4.9 0 0 1-4.5-4.7V5H6V2zm11 5.2h1.9a2.9 2.9 0 0 1-2.5 2.9V7.2zm-11 0H6.1a2.9 2.9 0 0 0-2.5-2.9h2.5z" fill="currentColor"/><path d="M10.5 2h3v2h-3z" fill="currentColor"/>',
  coin: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 2a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 3.1 1.7 3.2 3.5.5-2.5 2.4.6 3.5-3.3-1.7-3.3 1.7.6-3.5-2.5-2.4 3.5-.5z" fill="currentColor"/>',
  settings: '<path d="M19.4 13a7.4 7.4 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L15 3h-4l-.3 2.9a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 1.7 1L10 21h4l.3-2.9a7.6 7.6 0 0 0 1.7-1l2.4 1 2-3.4zM12 15.7A3.7 3.7 0 1 1 12 7.3a3.7 3.7 0 0 1 0 8.4z" fill="currentColor"/>',
  crown: '<path d="M3 7l4.5 4L12 5l4.5 6L21 7l-1.8 11.5H4.8z" fill="currentColor"/>',
  flag: '<path d="M5 3v18h2v-7h10l-3-4 3-4H7V3z" fill="currentColor"/>',
  dice: '<rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="8.4" cy="8.4" r="1.9" fill="currentColor"/><circle cx="15.6" cy="8.4" r="1.9" fill="currentColor"/><circle cx="12" cy="12" r="1.9" fill="currentColor"/><circle cx="8.4" cy="15.6" r="1.9" fill="currentColor"/><circle cx="15.6" cy="15.6" r="1.9" fill="currentColor"/>',
  puzzle: '<rect x="3" y="3" width="7.5" height="7.5" rx="2" fill="currentColor"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="17.2" r="3.7" fill="currentColor"/>',
  check: '<path d="M4.5 12.5 9.7 17.7 19.5 6.5l-1.8-1.8L9.7 14.1 6.3 11.7z" fill="currentColor"/>',
  target: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>',
  send: '<path d="M2.5 12.5 21 4l-6 17-4.5-6.5z" fill="currentColor"/>',
};

function icon(name, size = 20) {
  return `<svg class="ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

export function clearUI() {
  ui().innerHTML = '';
}

export function toast(msg, ms = 2200) {
  let el = ui().querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    ui().appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), ms);
}

// ---------------- HOME ----------------
export function renderHome(save, cb) {
  clearUI();
  const el = document.createElement('div');
  el.className = 'screen home-screen';
  const totalStars = totalCampaignStars(save);
  el.innerHTML = `
    
    <div class="falls" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="petals" aria-hidden="true"><i style="left:0%;animation-duration:9s;animation-delay:-0s"></i><i style="left:37%;animation-duration:10s;animation-delay:-2.73s"></i><i style="left:74%;animation-duration:11s;animation-delay:-5.46s"></i><i style="left:12%;animation-duration:12s;animation-delay:-8.19s"></i><i style="left:49%;animation-duration:13s;animation-delay:-10.92s"></i><i style="left:86%;animation-duration:14s;animation-delay:-13.65s"></i><i style="left:24%;animation-duration:9s;animation-delay:-16.38s"></i><i style="left:61%;animation-duration:10s;animation-delay:-19.11s"></i><i style="left:98%;animation-duration:11s;animation-delay:-21.84s"></i><i style="left:36%;animation-duration:12s;animation-delay:-24.57s"></i><i style="left:73%;animation-duration:13s;animation-delay:-27.3s"></i><i style="left:11%;animation-duration:14s;animation-delay:-30.03s"></i><i style="left:48%;animation-duration:9s;animation-delay:-32.76s"></i><i style="left:85%;animation-duration:10s;animation-delay:-35.49s"></i></div>
    <header class="home-top">
      <div class="brand">
        <div class="brand-mark">${icon('puzzle', 30)}</div>
        <div class="brand-copy">
          <h1 class="logo">BLOCK<span>VERSE</span></h1>
          <p class="logo-sub">Sakura Trails</p>
        </div>
      </div>
      <div class="home-top-actions">
        <button class="icon-btn" id="btn-leaderboard" title="Leaderboard" aria-label="Leaderboard">${icon('trophy', 19)}</button>
        <button class="icon-btn" id="btn-settings" title="Settings" aria-label="Settings">${icon('settings', 19)}</button>
      </div>
    </header>

    <div class="home-middle">
      <div class="home-hero">
        <div class="profile-row">
          <div class="avatar">${icon('puzzle', 18)}</div>
          <div class="profile-name">${escapeHtml(save.profile.name)}</div>
          <div class="coin-chip" title="Coins">${icon('coin', 15)}<span>${save.profile.coins}</span></div>
        </div>

        <div class="home-actions">
          <button class="btn btn-primary" id="btn-classic">${icon('dice', 22)}<span class="btn-label">Play Classic<small>Endless 8×8</small></span></button>
          <button class="btn btn-adventure" id="btn-adventure">${icon('flag', 22)}<span class="btn-label">Adventure<small>200 levels · ${totalStars}★ earned</small></span></button>
        </div>

        <div class="home-footer">
          <div class="best-chip">${icon('crown', 14)}<span>Best</span><b>${save.classicBest.toLocaleString()}</b></div>
        </div>
      </div>
    </div>
  `;
  ui().appendChild(el);

  el.querySelector('#btn-classic').onclick = () => { audio.click(); cb.onPlayClassic?.(); };
  el.querySelector('#btn-adventure').onclick = () => { audio.click(); cb.onPlayAdventure?.(); };
  el.querySelector('#btn-settings').onclick = () => { audio.click(); cb.onOpenSettings?.(); };
  el.querySelector('#btn-leaderboard').onclick = () => { audio.click(); cb.onOpenLeaderboard?.(); };
}

// ---------------- LEVEL SELECT ----------------
export function renderLevelSelect(save, cb) {
  clearUI();
  const el = document.createElement('div');
  el.className = 'screen';
  el.innerHTML = `
    <div class="map-header">
      <button class="icon-btn" id="btn-back">←</button>
      <h1>Adventure</h1>
      <div class="star-total">${icon('star', 15)}<b>${totalStars(save)}</b></div>
    </div>
    <div class="map-scroll" id="map-scroll">
      <div class="map-track" id="map-track"></div>
    </div>
  `;
  ui().appendChild(el);

  el.querySelector('#btn-back').onclick = () => { audio.click(); cb.onBack(); };

  const track = el.querySelector('#map-track');
  const NODE_GAP = 96;
  const trackHeight = LEVELS.length * NODE_GAP + 60;
  track.style.height = trackHeight + 'px';

  // Node positions: winding path (bottom = level 1).
  const positions = LEVELS.map((lvl, i) => {
    const fromBottom = LEVELS.length - 1 - i;
    const x = 50 + Math.sin(i * 0.85) * 28;
    const y = trackHeight - 50 - fromBottom * NODE_GAP;
    return { lvl, x, y };
  });

  // SVG path connecting the nodes.
  const pts = positions.map((p) => `${(p.x / 100) * 100},${p.y}`);
  let d = `M ${pts[0]}`;
  for (let i = 1; i < positions.length; i++) {
    const prev = positions[i - 1];
    const cur = positions[i];
    const midY = (prev.y + cur.y) / 2;
    d += ` C ${(prev.x / 100) * 100},${midY} ${(cur.x / 100) * 100},${midY} ${(cur.x / 100) * 100},${cur.y}`;
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'map-path');
  svg.setAttribute('viewBox', `0 0 100 ${trackHeight}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'rgba(255,255,255,0.22)');
  path.setAttribute('stroke-width', '3');
  path.setAttribute('stroke-dasharray', '1 9');
  path.setAttribute('stroke-linecap', 'round');
  svg.appendChild(path);
  track.appendChild(svg);

  // Chapter banners between chapters.
  for (const ch of CHAPTERS) {
    const first = positions.find((p) => p.lvl.chapter === ch.id);
    if (!first) continue;
    const banner = document.createElement('div');
    banner.className = 'chapter-banner';
    banner.style.position = 'absolute';
    banner.style.left = '50%';
    banner.style.transform = 'translateX(-50%)';
    banner.style.top = (first.y - NODE_GAP * 0.85) + 'px';
    banner.innerHTML = `<h2>Chapter ${ch.id}: ${ch.name}</h2><p>${ch.subtitle}</p>`;
    track.appendChild(banner);
  }

  // Level nodes.
  const unlockedMax = Math.max(...LEVELS.filter((l) => isLevelUnlocked(save, l.id)).map((l) => l.id), 0);
  for (const { lvl, x, y } of positions) {
    const progress = save.levelProgress[lvl.id];
    const unlocked = isLevelUnlocked(save, lvl.id);
    const node = document.createElement('button');
    node.className = 'level-node' + (progress ? ' completed' : '') + (!unlocked ? ' locked' : '') + (lvl.id === unlockedMax && !progress ? ' current' : '');
    node.style.left = x + '%';
    node.style.top = y + 'px';
    node.innerHTML = unlocked
      ? `${lvl.id}${progress ? `<span class="node-stars">${'★'.repeat(progress.stars)}${'☆'.repeat(3 - progress.stars)}</span>` : ''}`
      : icon('lock', 18);
    node.title = lvl.name;
    if (unlocked) {
      node.onclick = () => { audio.click(); cb.onSelectLevel(lvl.id); };
    }
    track.appendChild(node);
  }

  // Scroll to the current level.
  requestAnimationFrame(() => {
    const current = track.querySelector('.level-node.current') || track.querySelector('.level-node.completed:last-of-type');
    const scroll = el.querySelector('#map-scroll');
    if (current) {
      scroll.scrollTop = Math.max(0, current.offsetTop - scroll.clientHeight / 2);
    } else {
      scroll.scrollTop = scroll.scrollHeight;
    }
  });
}

// ---------------- HUD ----------------
export function renderHUD({ mode, level, best }) {
  clearUI();
  const el = document.createElement('div');
  el.className = 'hud';
  const isAdventure = mode === 'adventure';
  el.innerHTML = `
    <div class="hud-top">
      <button class="icon-btn" id="hud-pause" title="Pause" aria-label="Pause">${icon('pause', 19)}</button>
      <div class="score-box">
        <div class="label">${isAdventure ? 'Score' : 'Score'}</div>
        <div class="value" id="hud-score">0</div>
        <div class="sub" id="hud-sub">${isAdventure ? '' : 'Best ' + (best || 0).toLocaleString()}</div>
      </div>
      <div class="score-box" id="hud-moves-box" style="display:none">
        <div class="label">Moves</div>
        <div class="value" id="hud-moves">–</div>
      </div>
    </div>
    <div class="objective-row" id="hud-objectives"></div>
    <div class="combo-pop" id="hud-combo"></div>
    <div class="score-float" id="hud-float"></div>
  `;
  ui().appendChild(el);

  const hud = {
    el,
    onPause: null,
    setScore(n) { el.querySelector('#hud-score').textContent = n.toLocaleString(); },
    setSub(t) { el.querySelector('#hud-sub').textContent = t; },
    setMoves(left) {
      const box = el.querySelector('#hud-moves-box');
      if (left === null || left === undefined) { box.style.display = 'none'; return; }
      box.style.display = '';
      const v = el.querySelector('#hud-moves');
      v.textContent = left;
      v.style.color = left <= 3 ? '#ff5b6a' : '';
    },
    setObjectives(list) {
      const row = el.querySelector('#hud-objectives');
      row.innerHTML = list.map((o) =>
        `<div class="objective-chip ${o.done ? 'done' : ''}">${o.icon} ${o.label} <span class="prog">${o.done ? '✓' : o.progress}</span></div>`
      ).join('');
    },
    showCombo(combo, lines) {
      const c = el.querySelector('#hud-combo');
      c.textContent = combo > 1 ? `COMBO ×${combo}!` : (lines > 1 ? `${lines} LINES!` : '');
      if (!c.textContent) return;
      c.classList.remove('show');
      void c.offsetWidth;
      c.classList.add('show');
    },
    showFloat(points) {
      const f = el.querySelector('#hud-float');
      f.textContent = `+${points.toLocaleString()}`;
      f.classList.remove('show');
      void f.offsetWidth;
      f.classList.add('show');
    },
  };
  el.querySelector('#hud-pause').onclick = () => { audio.click(); hud.onPause?.(); };
  return hud;
}

// ---------------- MODALS ----------------
export function showModal(html, { preserve = false } = {}) {
  if (!preserve) closeModal();
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `<div class="modal">${html}</div>`;
  ui().appendChild(backdrop);
  return backdrop;
}

export function closeModal(selector) {
  if (selector) {
    ui().querySelectorAll(selector).forEach((m) => m.remove());
    return;
  }
  ui().querySelectorAll('.modal-backdrop').forEach((m) => m.remove());
}

/**
 * Explicit confirmation modal (never native confirm()). Stacks on top of the
 * parent screen modal; Cancel dismisses only the confirm backdrop.
 */
export function showConfirm({ title, body, confirmLabel = 'Confirm', danger = false, onConfirm, onCancel }) {
  const backdrop = showModal(`
    <h2>${title}</h2>
    <div class="subtitle">${body}</div>
    <div class="modal-actions">
      <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="m-confirm-ok">${confirmLabel}</button>
      <button class="btn btn-ghost" id="m-confirm-cancel">Cancel</button>
    </div>
  `, { preserve: true });
  backdrop.querySelector('#m-confirm-ok').onclick = () => { audio.click(); backdrop.remove(); onConfirm?.(); };
  backdrop.querySelector('#m-confirm-cancel').onclick = () => { audio.click(); backdrop.remove(); onCancel?.(); };
  return backdrop;
}

export function showLevelIntro(level, onStart) {
  const objs = level.objectives.map((o) => `<div>${icon('target', 15)} ${objectiveText(o)}</div>`).join('');
  const moves = level.moveLimit ? `<div>👆 ${level.moveLimit} moves</div>` : '';
  const stars = level.starThresholds.map((t) => `<div>${icon('star', 13)} ${t.toLocaleString()}</div>`).join('');
  const m = showModal(`
    <h2>Level ${level.id}</h2>
    <div class="subtitle">${level.name} · Chapter ${level.chapter}: ${getChapter(level.chapter).name}</div>
    <div style="display:flex;flex-direction:column;gap:8px;font-weight:800;font-size:15px;margin:10px 0">
      ${objs}${moves}
    </div>
    <div style="display:flex;justify-content:center;gap:14px;color:var(--text-dim);font-size:12.5px;font-weight:800">
      ${stars}
    </div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-start">${icon('play', 19)}Start</button>
      <button class="btn btn-ghost" id="m-cancel">Back</button>
    </div>
  `);
  m.querySelector('#m-start').onclick = () => { audio.click(); closeModal(); onStart(); };
  m.querySelector('#m-cancel').onclick = () => { audio.click(); closeModal(); };
}

export function showPause({ onResume, onRestart, onQuit }) {
  const m = showModal(`
    <h2>Paused</h2>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-resume">${icon('play', 19)}Resume</button>
      <button class="btn btn-ghost" id="m-restart">${icon('restart', 18)}Restart</button>
      <button class="btn btn-ghost" id="m-quit">${icon('home', 18)}Quit to Home</button>
    </div>
  `);
  m.querySelector('#m-resume').onclick = () => { audio.click(); closeModal(); onResume(); };
  m.querySelector('#m-restart').onclick = () => { audio.click(); closeModal(); onRestart(); };
  m.querySelector('#m-quit').onclick = () => { audio.click(); closeModal(); onQuit(); };
}

export function showGameOver({ score, best, isNewBest, onRetry, onHome }) {
  const m = showModal(`
    <h2>Game Over</h2>
    <div class="subtitle">${isNewBest ? 'New best score!' : 'No moves left'}</div>
    <div class="stat-grid">
      <div class="stat-cell"><div class="label">Score</div><div class="value">${score.toLocaleString()}</div></div>
      <div class="stat-cell"><div class="label">Best</div><div class="value">${best.toLocaleString()}</div></div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-retry">${icon('restart', 19)}Play Again</button>
      <button class="btn btn-ghost" id="m-home">${icon('home', 18)}Home</button>
    </div>
  `);
  m.querySelector('#m-retry').onclick = () => { audio.click(); closeModal(); onRetry(); };
  m.querySelector('#m-home').onclick = () => { audio.click(); closeModal(); onHome(); };
}

export function showLevelComplete({ level, stars, score, reward, isReplay, onNext, onReplay, onMap }) {
  const starHtml = [1, 2, 3].map((i) =>
    `<span class="star ${i <= stars ? 'earned' : ''}" style="animation-delay:${0.15 + i * 0.18}s">${icon('star', 40)}</span>`).join('');
  const m = showModal(`
    <h2>Level Complete!</h2>
    <div class="big-stars">${starHtml}</div>
    <div class="stat-grid">
      <div class="stat-cell"><div class="label">Score</div><div class="value">${score.toLocaleString()}</div></div>
      <div class="stat-cell"><div class="label">Reward</div><div class="value">${icon('coin', 14)} ${reward}</div></div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-next">${isReplay ? `${icon('restart', 18)}Replay` : `${icon('play', 19)}Next Level`}</button>
      <div class="row">
        <button class="btn btn-ghost btn-small" id="m-map">${icon('map', 16)}Map</button>
        <button class="btn btn-ghost btn-small" id="m-home">${icon('home', 16)}Home</button>
      </div>
    </div>
  `);
  m.querySelector('#m-next').onclick = () => { audio.click(); closeModal(); onNext(); };
  m.querySelector('#m-map').onclick = () => { audio.click(); closeModal(); onMap(); };
  m.querySelector('#m-home').onclick = () => { audio.click(); closeModal(); onHome(); };
}

export function showLevelFailed({ level, onRetry, onMap }) {
  const m = showModal(`
    <h2>Out of Moves</h2>
    <div class="subtitle">Level ${level.id} — ${level.name}</div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-retry">${icon('restart', 19)}Try Again</button>
      <button class="btn btn-ghost" id="m-map">${icon('map', 18)}Level Map</button>
    </div>
  `);
  m.querySelector('#m-retry').onclick = () => { audio.click(); closeModal(); onRetry(); };
  m.querySelector('#m-map').onclick = () => { audio.click(); closeModal(); onMap(); };
}

export function showSettings(save, onChange) {
  const s = save.settings;
  const m = showModal(`
    <h2>Settings</h2>
    <div style="text-align:left">
      <div class="setting-row"><span class="setting-label">${icon('sound', 18)}Sound FX</span><button class="toggle ${s.sound ? 'on' : ''}" data-k="sound" aria-label="Sound effects"></button></div>
      <div class="setting-row"><span class="setting-label">${icon('music', 18)}Music</span><button class="toggle ${s.music ? 'on' : ''}" data-k="music" aria-label="Music"></button></div>
      <div class="setting-row"><span class="setting-label">${icon('haptics', 18)}Haptics</span><button class="toggle ${s.haptics ? 'on' : ''}" data-k="haptics" aria-label="Haptics"></button></div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" id="m-reset">${icon('restart', 17)}Reset Progress</button>
      <button class="btn btn-primary" id="m-close">${icon('check', 18)}Done</button>
    </div>
  `);
  m.querySelectorAll('.toggle').forEach((t) => {
    t.onclick = () => {
      const k = t.dataset.k;
      save.settings[k] = !save.settings[k];
      t.classList.toggle('on', save.settings[k]);
      audio.click();
      onChange();
    };
  });
  m.querySelector('#m-reset').onclick = () => {
    showConfirm({
      title: 'Reset Progress?',
      body: 'All progress, coins, best scores and campaign levels will be permanently erased. This cannot be undone.',
      confirmLabel: 'Reset Everything',
      danger: true,
      onConfirm: () => { onChange(true); closeModal(); },
    });
  };
  m.querySelector('#m-close').onclick = () => { audio.click(); closeModal(); };
}

export function showLeaderboard(rows, onClose) {
  const body = rows.length
    ? rows.slice(0, 10).map((r, i) => `
        <div class="lb-row">
          <div class="rank">${i < 3 ? icon('crown', 16) : i + 1}</div>
          <div class="name">${escapeHtml(r.display_name || 'Player')}</div>
          <div class="score">${Number(r.best_score).toLocaleString()}</div>
        </div>`).join('')
    : '<div class="lb-empty">No scores yet — be the first on the board!</div>';
  const m = showModal(`
    <h2>${icon('trophy', 24)} Leaderboard</h2>
    <div class="subtitle">Classic Mode · Top Players</div>
    <div class="leaderboard-list">${body}</div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-close">Close</button>
    </div>
  `);
  m.querySelector('#m-close').onclick = () => { audio.click(); closeModal(); onClose?.(); };
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------------- CAMPAIGN (Phase 3: 200 levels / 10 chapters) ----------------
import {
  CHAPTERS as CAMPAIGN_CHAPTERS, LEVELS as CAMPAIGN_LEVELS,
} from '../data/campaign.js';
import {
  isLevelUnlocked as campaignLevelUnlocked,
  chapterStars, totalCampaignStars as calcCampaignStars, starMetricLabel,
} from '../core/campaign.js';

const CAMPAIGN_CHAPTER_ORDER = CAMPAIGN_CHAPTERS.map((c) => c.id);

export function showCampaignMap(save, cb) {
  clearUI();
  const el = document.createElement('div');
  el.className = 'screen map-screen';
  const total = calcCampaignStars(save);
  el.innerHTML = `
    <header class="map-header">
      <button class="icon-btn" id="btn-back" aria-label="Back">${icon('back', 19)}</button>
      <div class="map-title">
        <h1>Adventure</h1>
        <div class="map-subtitle">10 Chapters · 200 Levels</div>
      </div>
      <div class="star-total">${icon('star', 15)}<b>${total}</b></div>
    </header>
    <div class="map-scroll" id="map-scroll">
      <div class="map-track" id="map-track"></div>
    </div>
  `;
  ui().appendChild(el);

  el.querySelector('#btn-back').onclick = () => { audio.click(); cb.onBack(); };

  const track = el.querySelector('#map-track');
  const scrollEl = el.querySelector('#map-scroll');

  // ---- layout ----
  // Level 1 sits at the bottom of the track; level 200 at the top. Each
  // chapter reserves its own vertical band: a banner strip (BANNER_H) above
  // a strip of 20 nodes (NODE_GAP apart). Banner and nodes can never overlap
  // because the banner strip is skipped by the node ladder.
  const NODE_GAP = 132;
  const BANNER_H = 104;
  const LEVELS_PER_CHAPTER = 20;
  const CHAPTER_BAND = LEVELS_PER_CHAPTER * NODE_GAP + BANNER_H; 
  const chapterCount = CAMPAIGN_CHAPTERS.length;
  const trackHeight = chapterCount * CHAPTER_BAND + 80;
  track.style.height = trackHeight + 'px';

  const SAKURA_STONES = [[52,.88],[19,.66],[53,.45],[79,.26],[49,.12]];
  const nodePos = (i) => {
    const k = Math.floor(i / LEVELS_PER_CHAPTER); // chapter index, 0 = chapter 1
    const slot = i % LEVELS_PER_CHAPTER;
    const bandBottom = trackHeight - k * CHAPTER_BAND; // larger y = lower
    // Each five-level run follows the stones in map.webp, from the bottom up.
    const stride = NODE_GAP * 5;
    const [x, fromTop] = SAKURA_STONES[slot % 5];
    const y = bandBottom - (Math.floor(slot / 5) + 1 - fromTop) * stride;
    return { y, x, chapter: k, slot };
  };
  const bannerTop = (chapterIndex) => trackHeight - (chapterIndex + 1) * CHAPTER_BAND + 10;

  const chapterOfLevel = {};
  CAMPAIGN_LEVELS.forEach((lvl, i) => { chapterOfLevel[lvl.id] = nodePos(i); });

  // SVG path — runs through every node (bottom = level 1, top = level 200).
  const pts = CAMPAIGN_LEVELS.map((lvl) => {
    const p = chapterOfLevel[lvl.id];
    return `${p.x},${p.y}`;
  });
  let d = `M ${pts[0]}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1].split(',').map(Number);
    const cur = pts[i].split(',').map(Number);
    const midY = (prev[1] + cur[1]) / 2;
    d += ` C ${prev[0]},${midY} ${cur[0]},${midY} ${cur[0]},${cur[1]}`;
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'map-path');
  svg.setAttribute('viewBox', `0 0 100 ${trackHeight}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'rgba(255,255,255,0.28)');
  path.setAttribute('stroke-width', '4');
  path.setAttribute('stroke-dasharray', '0.5 10');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('class', 'map-path-line');
  svg.appendChild(path);
  track.appendChild(svg);

  // A dimmer base path for depth.
  const svgUnder = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgUnder.setAttribute('class', 'map-path map-path-under');
  svgUnder.setAttribute('viewBox', `0 0 100 ${trackHeight}`);
  svgUnder.setAttribute('preserveAspectRatio', 'none');
  const under = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  under.setAttribute('d', d);
  under.setAttribute('fill', 'none');
  under.setAttribute('stroke', 'rgba(0,0,0,0.35)');
  under.setAttribute('stroke-width', '9');
  under.setAttribute('stroke-linecap', 'round');
  svgUnder.appendChild(under);
  track.insertBefore(svgUnder, svg);

  // ---- chapter-lazy rendering (200 nodes split across 10 chapters) ----
  // Node / banner DOM is built only for chapters near the viewport and is
  // reclaimed for chapters far away. The intersection test is correct against
  // the band layout: a chapter spans [bandTop, bandBottom] in track space,
  // and the viewport is [scrollTop, scrollTop + clientHeight].
  const unlockedMax = [...CAMPAIGN_LEVELS].reverse().find((l) => campaignLevelUnlocked(save, l.id));
  const rendered = new Set(); // node or banner keys

  const chapterViewRange = (ch) => {
    const k = CAMPAIGN_CHAPTERS.findIndex((c) => c.id === ch.id);
    return { top: trackHeight - (k + 1) * CHAPTER_BAND, bottom: trackHeight - k * CHAPTER_BAND };
  };

  function buildBanner(ch) {
    const k = CAMPAIGN_CHAPTERS.findIndex((c) => c.id === ch.id);
    if (k < 0) return null;
    const bossId = ch.unlock?.requiresBoss;
    const bossDone = bossId ? Boolean(save?.campaign?.levelProgress?.[bossId]) : true;
    const banner = document.createElement('div');
    banner.className = 'chapter-banner';
    banner.style.top = bannerTop(k) + 'px';
    const locked = (ch.unlock && ch.unlock.requiresChapter && !bossDone);
    banner.innerHTML = `
      <div class="chapter-banner-tag">Chapter ${ch.number}</div>
      <h2>${ch.name}</h2>
      <p>${locked ? icon('lock', 11) + ' ' : ''}${ch.focus} · ${chapterStars(save, ch.id)}★</p>
    `;
    return banner;
  }

  function buildNode(lvl) {
    const unlocked = campaignLevelUnlocked(save, lvl.id);
    const prog = save?.campaign?.levelProgress?.[lvl.id];
    const pos = chapterOfLevel[lvl.id];
    const node = document.createElement('button');
    node.className = 'level-node'
      + (prog ? ' completed' : '')
      + (!unlocked ? ' locked' : '')
      + (lvl.id === unlockedMax?.id && !prog ? ' current' : '');
    node.dataset.key = `node:${lvl.id}`;
    node.style.left = pos.x + '%';
    node.style.top = pos.y + 'px';
    if (!unlocked) {
      node.innerHTML = `<span class="node-lock">${icon('lock', 18)}</span>`;
    } else {
      const stars = prog
        ? `<span class="node-stars">${[1, 2, 3].map((i) => `<span class="star-pip ${i <= prog.stars ? 'on' : 'off'}">${icon('star', 9)}</span>`).join('')}</span>`
        : '';
      node.innerHTML = `<span class="node-index">${lvl.slotInChapter}</span>${stars}`;
    }
    node.title = lvl.title;
    if (unlocked) node.onclick = () => { audio.click(); cb.onSelectLevel(lvl.id); };
    return node;
  }

  function chapterKey(chId) { return `ch:${chId}`; }

  function renderChapter(ch) {
    if (rendered.has(chapterKey(ch.id)) && rendered.has(`node:${ch.levelIds[0]}`)) return;
    let anyAdded = false;
    const banner = buildBanner(ch);
    if (banner && !track.querySelector(`[data-key="${chapterKey(ch.id)}"]`)) {
      banner.dataset.key = chapterKey(ch.id);
      const scenery = document.createElement('div');
      scenery.className = 'sakura-trail';
      scenery.dataset.trail = ch.id;
      scenery.style.top = (chapterViewRange(ch).top + BANNER_H) + 'px';
      scenery.style.height = (CHAPTER_BAND - BANNER_H) + 'px';
      scenery.style.backgroundSize = '100% ' + (NODE_GAP * 5) + 'px';
      scenery.style.maskSize = scenery.style.backgroundSize;
      track.appendChild(scenery);
      track.appendChild(banner);
      anyAdded = true;
    }
    for (const id of ch.levelIds) {
      if (rendered.has(`node:${id}`)) continue;
      const lvl = CAMPAIGN_LEVELS.find((l) => l.id === id);
      if (!lvl) continue;
      const node = buildNode(lvl);
      track.appendChild(node);
      rendered.add(`node:${id}`);
      anyAdded = true;
    }
    if (anyAdded) rendered.add(chapterKey(ch.id));
  }

  function unrenderChapter(ch) {
    for (const node of track.querySelectorAll(`[data-key^="node:${ch.id}"]`)) node.remove();
    const banner = track.querySelector(`[data-key="${chapterKey(ch.id)}"]`);
    if (banner) banner.remove();
    for (const id of ch.levelIds) rendered.delete(`node:${id}`);
    track.querySelector('[data-trail="' + ch.id + '"]')?.remove();
    rendered.delete(chapterKey(ch.id));
  }

  function updateVisibility() {
    const scrollTop = scrollEl.scrollTop;
    const buffer = Math.max(scrollEl.clientHeight, 660);
    const viewTop = scrollTop - buffer;
    const viewBottom = scrollTop + scrollEl.clientHeight + buffer;
    for (const ch of CAMPAIGN_CHAPTERS) {
      const { top, bottom } = chapterViewRange(ch);
      const intersects = top < viewBottom && bottom > viewTop;
      if (intersects) {
        renderChapter(ch);
      } else if (rendered.has(chapterKey(ch.id))) {
        unrenderChapter(ch);
      }
    }
  }

  // Initial render: current chapter + its neighbours.
  const currentIdx = unlockedMax ? CAMPAIGN_LEVELS.findIndex((l) => l.id === unlockedMax.id) : 0;
  const currentChapter = currentIdx >= 0 ? CAMPAIGN_LEVELS[currentIdx].chapterId : CAMPAIGN_CHAPTERS[0].id;
  const currentChapterIdx = CAMPAIGN_CHAPTERS.findIndex((c) => c.id === currentChapter);
  for (let i = Math.max(0, currentChapterIdx - 1); i <= Math.min(CAMPAIGN_CHAPTERS.length - 1, currentChapterIdx + 1); i++) {
    renderChapter(CAMPAIGN_CHAPTERS[i]);
  }

  let pending = false;
  scrollEl.addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; updateVisibility(); });
  }, { passive: true });

  // Scroll to the current level.
  requestAnimationFrame(() => {
    const current = track.querySelector('.level-node.current') || track.querySelector('.level-node.completed');
    if (current) scrollEl.scrollTop = Math.max(0, current.offsetTop - scrollEl.clientHeight / 2);
    else scrollEl.scrollTop = scrollEl.scrollHeight;
    updateVisibility();
  });
}

export function showCampaignIntro(level, onStart, onBack) {
  const ch = level.chapter;
  const direction = level.stars.direction === 'lowerIsBetter' ? '≤' : '≥';
  const stars = level.stars.tiers.slice().sort((a, b) => a.stars - b.stars)
    .map((t) => `${t.stars === 3 ? '★★★' : t.stars === 2 ? '★★' : '★'}: ${direction} ${t.threshold}`)
    .join(' · ');
  const m = showModal(`
    <h2>Ch ${ch.number} · ${level.title}</h2>
    <div class="subtitle">Level ${level.slotInChapter} of ${ch.levelIds.length} · ${ch.name}</div>
    <div class="campaign-objective">${icon('target', 17)} ${escapeHtml(level.ux.objectiveText || '')}</div>
    <div class="campaign-thresholds">${stars} (${starMetricLabel(level.stars)})</div>
    <div class="campaign-budget">${icon('puzzle', 16)} Limited to ${level.maxPieces} pieces</div>
    ${level.ux.tipText ? `<div class="campaign-tip">${icon('flag', 13)} ${escapeHtml(level.ux.tipText)}</div>` : ''}
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-start">${icon('play', 19)}Start</button>
      <button class="btn btn-ghost" id="m-cancel">Back</button>
    </div>
  `);
  m.querySelector('#m-start').onclick = () => { audio.click(); closeModal(); onStart(); };
  m.querySelector('#m-cancel').onclick = () => { audio.click(); closeModal(); onBack(); };
}

export function showCampaignComplete({ level, stars, reward, isReplay, onNext, onReplay, hasNext, onMap }) {
  const starHtml = [1, 2, 3].map((i) =>
    `<span class="star ${i <= stars ? 'earned' : ''}" style="animation-delay:${0.15 + i * 0.18}s">${icon('star', 40)}</span>`).join('');
  const m = showModal(`
    <h2>Complete!</h2>
    <div class="big-stars">${starHtml}</div>
    <div class="stat-grid">
      <div class="stat-cell"><div class="label">Level</div><div class="value">Ch ${level.chapter.number} · ${escapeHtml(level.title)}</div></div>
      <div class="stat-cell"><div class="label">Reward</div><div class="value">${icon('coin', 15)} ${reward}</div></div>
    </div>
    <div class="modal-actions">
      ${hasNext ? `<button class="btn btn-primary" id="m-next">${icon('play', 18)}Next Level</button>` : `<button class="btn btn-primary" id="m-next">${icon('flag', 18)}Finish Campaign</button>`}
      <div class="row">
        <button class="btn btn-ghost btn-small" id="m-map">${icon('map', 16)}Map</button>
        <button class="btn btn-ghost btn-small" id="m-replay">${icon('restart', 16)}Replay</button>
      </div>
    </div>
  `);
  m.querySelector('#m-next').onclick = () => { audio.click(); closeModal(); onNext(); };
  m.querySelector('#m-map').onclick = () => { audio.click(); closeModal(); onMap(); };
  m.querySelector('#m-replay').onclick = () => { audio.click(); closeModal(); onReplay(); };
}

export function showCampaignFailed({ level, reason, onRetry, onMap }) {
  const titles = {
    'zone-intrusion': 'Zone violated',
    'over-cleared': 'Over-cleared',
    'budget-exhausted': 'Out of pieces',
    'top-out': 'Topped out',
    'objective-failed': 'Failed',
  };
  const m = showModal(`
    <h2>${titles[reason] || 'Failed'}</h2>
    <div class="subtitle">Ch ${level.chapter.number} · ${level.title}</div>
    <div class="modal-actions">
      <button class="btn btn-primary" id="m-retry">${icon('restart', 19)}Try Again</button>
      <button class="btn btn-ghost" id="m-map">${icon('map', 18)}Map</button>
    </div>
  `);
  m.querySelector('#m-retry').onclick = () => { audio.click(); closeModal(); onRetry(); };
  m.querySelector('#m-map').onclick = () => { audio.click(); closeModal(); onMap(); };
}

export function renderCampaignHUD({ level }) {
  clearUI();
  const el = document.createElement('div');
  el.className = 'hud campaign-hud';
  const metric = starMetricLabel(level.stars);
  const three = level.stars.tiers.find((t) => t.stars === 3);
  const direction = level.stars.direction === 'lowerIsBetter' ? '≤' : '≥';
  el.innerHTML = `
    <div class="hud-top">
      <button class="icon-btn" id="hud-pause" title="Pause" aria-label="Pause">${icon('pause', 19)}</button>
      <div class="score-box">
        <div class="label">Pieces</div>
        <div class="value" id="hud-pieces">0/${level.maxPieces}</div>
        <div class="sub">left <b id="hud-pieces-left">${level.maxPieces}</b></div>
      </div>
      <div class="score-box" id="hud-lines-box">
        <div class="label">Lines</div>
        <div class="value" id="hud-lines">0</div>
        <div class="sub">combo <b id="hud-combo-v">0</b></div>
      </div>
    </div>
    <div class="objective-row" id="hud-objectives">
      <div class="objective-chip">${icon('target', 14)} ${escapeHtml(level.ux.objectiveText || 'Complete the level')}</div>
      <div class="objective-chip">${icon('star', 13)} 3★ ${direction} ${three?.threshold ?? '—'} ${metric}</div>
    </div>
    <div class="combo-pop" id="hud-combo"></div>
  `;
  ui().appendChild(el);

  const hud = {
    el,
    onPause: null,
    setPieces(used, total) {
      el.querySelector('#hud-pieces').textContent = `${used}/${total}`;
      const left = Math.max(0, total - used);
      el.querySelector('#hud-pieces-left').textContent = left;
      el.querySelector('#hud-pieces-left').style.color = left <= 3 ? '#ff5b6a' : '';
    },
    setLines(n) { el.querySelector('#hud-lines').textContent = n; },
    setCombo(c) { el.querySelector('#hud-combo-v').textContent = c; },
    showCombo(combo, lines) {
      const c = el.querySelector('#hud-combo');
      c.textContent = combo > 1 ? `COMBO ×${combo}!` : (lines > 1 ? `${lines} LINES!` : '');
      if (!c.textContent) return;
      c.classList.remove('show'); void c.offsetWidth; c.classList.add('show');
    },
  };
  el.querySelector('#hud-pause').onclick = () => { audio.click(); hud.onPause?.(); };
  return hud;
}

