// BLOCKVERSE — app entry point.
// Screen router + boot sequence. The 3D scene runs continuously behind
// the screens; HTML overlays provide navigation, HUD and modals.

import './style.css';
import { Scene3D } from './core/scene.js';
import { loadSave, persistSave, resetSave } from './services/storage.js';
import {
  renderHome, renderLevelSelect, showCampaignMap, showSettings, showLeaderboard, clearUI, toast,
} from './ui/screens.js';
import { startClassic } from './modes/classic.js';
import { startAdventureLevel } from './modes/adventure.js';
import { startCampaignLevel } from './modes/campaign.js';
import { pullProgress, fetchLeaderboard, supabaseConfigured } from './services/supabase.js';
import { audio } from './core/audio.js';

const canvas = document.getElementById('game-canvas');
const scene = new Scene3D(canvas);
scene.start();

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
  scene.resetScene();
}

function renderHomeScreen() {
  screen = 'home';
  leaveGame();
  clearUI();
  renderHome(save, {
    onPlayClassic: () => { screen = 'game'; currentGame = startClassic(scene, save, nav); },
    onPlayAdventure: () => renderMapScreen(),
    onPlayCampaign: () => renderCampaignMapScreen(),
    onOpenSettings: () => openSettings(),
    onOpenLeaderboard: () => openLeaderboard(),
  });
}

function renderMapScreen() {
  screen = 'map';
  leaveGame();
  clearUI();
  renderLevelSelect(save, {
    onBack: () => renderHomeScreen(),
    onSelectLevel: (id) => {
      screen = 'game';
      currentGame = startAdventureLevel(scene, save, nav, id);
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
  const rows = await fetchLeaderboard();
  showLeaderboard(rows);
}

function renderCampaignMapScreen() {
  screen = 'map';
  leaveGame();
  clearUI();
  showCampaignMap(save, {
    onBack: () => renderHomeScreen(),
    onSelectLevel: (id) => {
      screen = 'game';
      currentGame = startCampaignLevel(scene, save, nav, id);
    },
  });
}

const nav = {
  home: () => renderHomeScreen(),
  map: () => renderMapScreen(),
  mapCampaign: () => renderCampaignMapScreen(),
};

// Boot: show home. Start music on first user gesture (autoplay policy).
renderHomeScreen();
const startAudioOnce = () => {
  audio.startMusic();
  window.removeEventListener('pointerdown', startAudioOnce);
};
window.addEventListener('pointerdown', startAudioOnce);
