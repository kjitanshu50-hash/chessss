// BLOCKVERSE — app entry point.
// Screen router + boot sequence. The 3D scene runs continuously behind
// the screens; HTML overlays provide navigation, HUD and modals.

import './style.css';
import './sakura.css';
import { initDiagnostics, isDiagnosticEnabled } from './ui/diagnostic.js';
import { Scene3D } from './core/scene.js';
import { loadSave, persistSave, resetSave } from './services/storage.js';
import {
  renderHome, showCampaignMap, showSettings, showLeaderboard, clearUI, toast,
} from './ui/screens.js';
import { startClassic } from './modes/classic.js';
import { startCampaignLevel } from './modes/campaign.js';
import { pullProgress, fetchLeaderboard, supabaseConfigured } from './services/supabase.js';
import { audio } from './core/audio.js';

const canvas = document.getElementById('game-canvas');
// Dev-only diagnostic overlay (hidden by default): opt in via ?diag=1 or
// localStorage['blockverse:diag'] = '1'. Never intercepts touches; shows the
// last pointer/click target, last button handler, current screen, and the
// last JavaScript error.
const diag = import.meta.env.DEV && isDiagnosticEnabled() ? initDiagnostics() : null;
let scene = null;
try {
  scene = new Scene3D(canvas);
  scene.start();
} catch (err) {
  // Without WebGL the home screen must still render and be clickable.
  diag?.noteError('3D init: ' + (err?.message || err));
  console.error('BLOCKVERSE 3D init failed:', err);
}

// Dev-only preview handle (excluded from production builds). Lets preview
// harnesses compute exact pointer positions for real drag-and-drop
// automation — the harness uses the game's own camera, geometry and math.
if (import.meta.env.DEV && scene) {
  const projectToScreen = (v, rect) => {
    const p = v.project(scene.camera);
    return {
      x: rect.left + (p.x * 0.5 + 0.5) * rect.width,
      y: rect.top + (-p.y * 0.5 + 0.5) * rect.height,
    };
  };
  const shapeCentre = (piece) => {
    const xs = piece.shape.cells.map((c) => c[0]);
    const ys = piece.shape.cells.map((c) => c[1]);
    return { cx: (Math.max(...xs) + Math.min(...xs)) / 2, cy: (Math.max(...ys) + Math.min(...ys)) / 2 };
  };
  window.__bv = {
    scene,
    getCurrentGame: () => currentGame,
    // Pointer coords that drop slot 0's piece anchored at (ax, ay).
    cellScreenPos(ax, ay) {
      const tray = scene.traySlots[0];
      if (!tray) return null;
      const piece = tray.userData.piece;
      const { cx, cy } = shapeCentre(piece);
      // Mirror the game's drag math: position.y is pinned on the plane, and
      // group.position.z = hit.z - 1.3 inside the sheet-lift helper.
      const targetZ = ay - 4 + cy + 0.5;
      const targetX = ax - 4 + cx + 0.5;
      const v = scene.traySlots[0].position.clone();
      v.set(targetX, 1.6, targetZ + 1.3);
      const rect = scene.canvas.getBoundingClientRect();
      return projectToScreen(v, rect);
    },
    // Pointer coords on the tray slot 0 piece.
    trayScreenPos() {
      const tray = scene.traySlots[0];
      if (!tray) return null;
      const rect = scene.canvas.getBoundingClientRect();
      return projectToScreen(tray.position.clone(), rect);
    },
    gameState() {
      const g = currentGame;
      if (!g) return null;
      return {
        over: g.over,
        outcome: g._campaign?.outcome ?? null,
        piecesUsed: g.state.campaign
          ? g.state.campaign.piecesUsed
          : g.state.movesUsed,
        lines: g.state.campaign?.linesCleared ?? g.totalLines,
        curCombo: g.state.combo,
        traySlots: g.tray.filter(Boolean).map((p) => p.pieceId),
        movesUsed: g.state.movesUsed,
      };
    },
  };
}

let save = loadSave();
let currentGame = null;
let screen = 'home';

// Apply saved settings to the audio engine.
function applySettings() {
  audio.setEnabled(save.settings.sound);
  audio.setMusic(save.settings.music);
}
applySettings();

// Sync cloud progress in the background (the game is playable without it).
if (supabaseConfigured) {
  pullProgress(save).then((merged) => {
    save = merged;
    persistSave(save);
    if (screen === 'home') renderHomeScreen();
  }).catch(() => { /* offline — local save stands */ });
}

function leaveGame() {
  currentGame?.destroy();
  currentGame = null;
  if (!scene) return;
  scene.resetScene();
  scene.setHomeMode(true);
}

function renderHomeScreen() {
  screen = 'home';
  diag?.setScreen('home');
  leaveGame();
  clearUI();
  scene?.setHomeMode(true);
  renderHome(save, {
    onPlayClassic: () => {
      if (!scene) {
        diag?.noteError('classic: 3D scene unavailable');
        toast('3D board unavailable on this device');
        return;
      }
      screen = 'game';
      boardActive();
      diag?.setScreen('classic');
      currentGame = startClassic(scene, save, nav);
    },
    onPlayAdventure: () => renderMapScreen(),
    onOpenSettings: () => openSettings(),
    onOpenLeaderboard: () => openLeaderboard(),
  });
}

function renderMapScreen() {
  screen = 'map';
  diag?.setScreen('map');
  leaveGame();
  clearUI();
  scene?.setHomeMode(true);
  showCampaignMap(save, {
    onBack: () => renderHomeScreen(),
    onSelectLevel: (id) => {
      if (!scene) {
        diag?.noteError('adventure: 3D scene unavailable on this device');
        toast('3D board unavailable — showing the map');
        return;
      }
      screen = 'game';
      diag?.setScreen('level-intro');
      currentGame = startCampaignLevel(scene, save, nav, id);
    },
  });
}

function openSettings() {
  showSettings(save, (reset) => {
    if (reset) {
      resetSave();
      save = loadSave();
      applySettings();
      toast('Progress reset');
      renderHomeScreen();
      return;
    }
    persistSave(save);
    applySettings();
  });
}

async function openLeaderboard() {
  try {
    const rows = await fetchLeaderboard();
    showLeaderboard(rows || []);
  } catch {
    showLeaderboard([]); // offline / unauthenticated — show the empty state
  }
}

const nav = {
  home: () => renderHomeScreen(),
  map: () => renderMapScreen(),
  mapCampaign: () => renderMapScreen(),
};

// When a game starts (classic or campaign), the 3D scene hides the home
// scenery and shows the board.
function boardActive() {
  if (!scene) return;
  scene.setHomeMode(false);
}

// Boot: show home. Music is OFF by default and never starts automatically —
// the Music toggle in Settings enables the generative loop on demand.
// Any failure here must never leave the app blank: the diagnostic panel
// records the error and the home screen shows a plain fallback.
try {
  renderHomeScreen();
} catch (err) {
  diag?.noteError('boot: ' + (err?.message || err));
  console.error('BLOCKVERSE boot failed:', err);
  diag?.setScreen('boot-error');
}

