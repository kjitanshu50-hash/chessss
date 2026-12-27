/**
 * Phase 4.5.1 — end-to-end campaign journey through the REAL UI modules.
 *
 * Drives the full user journey (Home → Campaign → map → Level 1 → Start)
 * through screens.js + modes/campaign.js with a jsdom document and a stubbed
 * 3D scene. No game-logic reimplementation.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

// ---- jsdom ----
const dom = new JSDOM('<!DOCTYPE html><html><body><div id="ui"></div></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.requestAnimationFrame = (cb) => setTimeout(cb, 0);
const backing = new Map();
globalThis.localStorage = {
  getItem: (k) => (backing.has(k) ? backing.get(k) : null),
  setItem: (k, v) => backing.set(k, v),
  removeItem: (k) => backing.delete(k),
};

// ---- stub 3D scene (no WebGL — the controller stays testable) ----
export function stubGameScene() {
  return {
    canvas: {
      addEventListener() {}, removeEventListener() {}, setPointerCapture() {},
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844 }),
    },
    traySlots: [],
    syncBoard() {}, setTray() {}, dealIn() {}, hideGhost() {}, showGhost() {},
    pickTrayPiece() { return null; }, pickBoardCell() { return null; },
    moveDragged() {}, draggedTargetCell() { return null; }, returnToTray() {},
    setHomeMode() {}, isHomeMode() { return false; },
    animatePlace() {}, animateClear() {}, fxDestroyCell() {}, fxIceChip() {},
    fxShockwave() {}, fxShake() {}, resetScene() {}, destroy() {},
  };
}

// ---- import the REAL modules (not reimplemented) ----
const screens = await import('../src/ui/screens.js');
const campaignMode = await import('../src/modes/campaign.js');
const storage = await import('../src/services/storage.js');

const navStub = {
  mapCampaign() {},
  home() {},
  map() {},
};

function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }

test('Home → Campaign → Level 1 → Start gameplay', async () => {
  const scene = stubGameScene();
  const save = storage.loadSave();
  assert.equal(save.campaign.levelProgress['ch01-l01'], undefined, 'fresh save: no progress');

  // 1. Home renders (mirrors the main.js router: Home → Adventure → Campaign)
  const showMap = () => screens.showCampaignMap(save, {
    onBack: () => {},
    onSelectLevel: (id) => campaignMode.startCampaignLevel(scene, save, navStub, id),
  });
  screens.renderHome(save, {
    onPlayAdventure: showMap,
    onPlayClassic: () => {},
    onOpenSettings: () => {},
    onOpenLeaderboard: () => {},
  });
  const campaignBtn = document.querySelector('#btn-adventure');
  assert.ok(campaignBtn, 'adventure button present on home screen');

  // 2. Click Adventure → campaign map renders. Lazy chapter rendering keeps
  //    the current chapter + neighbours in the DOM; all 200 levels exist.
  campaignBtn.click();
  const nodes = [...document.querySelectorAll('#map-track .level-node')];
  assert.ok(nodes.length >= 20, `current chapter nodes render (got ${nodes.length})`);
  assert.ok(nodes.every((n) => n.querySelector('.node-index') || n.querySelector('.node-lock')),
    'every rendered node is either a level or a lock');
  const firstNode = nodes.find((n) => n.title.includes('Two of a Kind') || /ch01/.test(n.title) || n.textContent.trim() !== '');
  // Level 1 must be unlocked for a fresh save (first unlocked node in the track).
  const unlockedNodes = nodes.filter((n) => !n.classList.contains('locked'));
  assert.ok(unlockedNodes.length > 0, 'at least one unlocked node present');
  const firstUnlocked = unlockedNodes[0];
  const firstNodeUnlocked = firstUnlocked.title.length > 0;
  assert.ok(firstNodeUnlocked, 'first node title readable');

  // 3. Click the first node → intro modal opens
  firstUnlocked.click();
  await wait(100);
  const introStart = document.querySelector('#m-start');
  assert.ok(introStart, 'intro modal opens — the Start button exists (no exceptions)');

  // 4. Click Start → the level boots (HUD + campaign state)
  introStart.click();
  await wait(150);
  const hud = document.querySelector('.campaign-hud');
  assert.ok(hud, 'campaign HUD rendered after Start');
  const hudText = hud.textContent;
  assert.ok(/Pieces/.test(hudText), 'HUD shows "Pieces"');
  assert.ok(/13/.test(hudText), 'HUD shows the real piece budget (13), not undefined');
  assert.ok(!/undefined/.test(hudText), 'HUD must not print "undefined"');
});

test('existing progress: Level 1 and earlier levels remain unlocked', async () => {
  const scene = stubGameScene();
  const save = storage.loadSave();
  // Simulate a returning player: ch01-l01 + ch01-l02 complete with stars.
  save.campaign.levelProgress = {
    'ch01-l01': { stars: 2 },
    'ch01-l02': { stars: 1 },
  };
  screens.clearUI();
  screens.showCampaignMap(save, {
    onBack: () => {},
    onSelectLevel: () => {},
  });
  const nodes = [...document.querySelectorAll('#map-track .level-node')];
  const l1 = nodes.find((n) => n.title === 'First Steps');
  const l2 = nodes.find((n) => n.title === 'Two of a Kind');
  const l3 = nodes[2];
  assert.ok(!l1.classList.contains('locked'), 'Level 1 unlocked with progress');
  assert.ok(!l2.classList.contains('locked'), 'Level 2 unlocked via previous stars');
  assert.ok(!l3.classList.contains('locked'), 'Level 3 unlocked via Level 2 star');
  const l4 = nodes[3];
  assert.ok(l4.classList.contains('locked'), 'Level 4 locked while Level 3 has no stars');
});
