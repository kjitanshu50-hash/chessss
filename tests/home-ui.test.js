/**
 * Home + map render sanity — the premium redesign ships without a real
 * browser in the sandbox, so this test verifies the DOM contract instead:
 * home shows the two primary modes (no legacy/daily placeholders) with
 * SVG icons (no emoji), Adventure map builds chapter-lazy nodes.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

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

const screens = await import('../src/ui/screens.js');
const storage = await import('../src/services/storage.js');

test('Home screen renders premium layout with both primary modes', async () => {
  const save = storage.loadSave();
  screens.renderHome(save, {
    onPlayClassic: () => {},
    onPlayAdventure: () => {},
    onOpenSettings: () => {},
    onOpenLeaderboard: () => {},
  });
  const el = document.querySelector('.home-screen');
  assert.ok(el, 'home screen root');
  assert.ok(document.querySelector('#btn-classic'), 'PLAY CLASSIC primary button');
  assert.ok(document.querySelector('#btn-adventure'), 'ADVENTURE primary button');
  // exactly two primary buttons — no legacy adventure / daily placeholders
  assert.equal(el.querySelectorAll('.btn-primary, .btn-adventure').length, 2, 'two primary actions');
  // no emoji icons in the primary flow
  const text = el.textContent;
  assert.ok(!/[▶🗺️🎵🔊📳🏆⚙️⚙️]/.test(text), 'no emoji in home primary flow');
  assert.ok(document.querySelectorAll('.ico').length >= 7, 'inline SVG icons present');
  // compact settings + leaderboard in the top bar
  assert.ok(document.querySelector('#btn-settings'), 'settings button');
  assert.ok(document.querySelector('#btn-leaderboard'), 'leaderboard button');
});

test('Home button handlers are attached and fire (device-reported bug regression)', async () => {
  const calls = [];
  const save = storage.loadSave();
  screens.renderHome(save, {
    onPlayClassic: () => calls.push('classic'),
    onPlayAdventure: () => calls.push('adventure'),
    onOpenSettings: () => calls.push('settings'),
    onOpenLeaderboard: () => calls.push('leaderboard'),
  });
  for (const [id, name] of [['btn-classic', 'classic'], ['btn-adventure', 'adventure'],
                          ['btn-settings', 'settings'], ['btn-leaderboard', 'leaderboard']]) {
    const el = document.querySelector('#' + id);
    assert.ok(el, `#${id} present`);
    assert.ok(typeof el.onclick === 'function', `#${id} has an onclick handler attached`);
    el.click();
    assert.ok(calls.includes(name), `clicking #${id} fires the callback`);
  }
});

test('Pointer-events layering rules hold (regression for the dead-home bug)', async () => {
  const fs = await import('node:fs/promises');
  const css = await fs.readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  // The rule that killed the home screen used id-level specificity for #ui > *.
  assert.ok(!/#ui\s*>\s*\*\s*\{[^}]*pointer-events\s*:\s*none/.test(css),
    'no id-level pointer-events:none on #ui children');
  // …and the interactive screen must opt in to pointer events.
  assert.match(css, /\.screen\s*\{[^}]*pointer-events\s*:\s*auto/, '.screen opt-in');
  assert.match(css, /\.hud\s*\{[^}]*pointer-events\s*:\s*none/, '.hud non-interactive');
  assert.match(css, /\.modal-backdrop\s*\{[^}]*pointer-events\s*:\s*auto/, '.modal-backdrop opt-in');
  // The 3D canvas is the game input surface — never null.
  assert.match(css, /#game-canvas[^}]*touch-action\s*:\s*none/, 'canvas owns the drag surface');
});

test('Adventure map lazy-renders current chapter — node DOM is present, locks show locks', async () => {
  const save = storage.loadSave();
  screens.showCampaignMap(save, { onBack: () => {}, onSelectLevel: () => {} });
  const track = document.querySelector('#map-track');
  assert.ok(track, 'track present');
  const banners = track.querySelectorAll('.chapter-banner');
  const nodes = track.querySelectorAll('.level-node');
  assert.ok(banners.length >= 2, 'neighbouring chapters rendered');
  assert.ok(nodes.length >= 20, 'current chapter nodes rendered (lazy)');
  assert.ok(nodes.length < 200, 'other chapters stay lazy (not fully materialized)');
  const locked = [...nodes].filter((n) => n.classList.contains('locked'));
  assert.ok(locked.length > 0, 'locked nodes rendered with lock state');
  const unlocked = [...nodes].filter((n) => !n.classList.contains('locked'));
  assert.ok(unlocked.length > 0, 'at least one unlocked node');
  // every rendered node is a button
  assert.ok([...nodes].every((n) => n.tagName === 'BUTTON'), 'all nodes are buttons');
});

test('Adventure map lazy-render: nodes appear when chapters scroll into view', async () => {
  const save = storage.loadSave();
  screens.showCampaignMap(save, { onBack: () => {}, onSelectLevel: () => {} });
  const track = document.querySelector('#map-track');
  const scrollEl = document.querySelector('#map-scroll');
  assert.ok(track, 'track present');
  assert.ok(scrollEl, 'scroller present');

  // Scroll toward the bottom (chapter 1) — lazy render must keep nodes present.
  scrollEl.scrollTop = 14500;
  scrollEl.dispatchEvent(new window.Event('scroll', { bubbles: true }));
  await new Promise((r) => setTimeout(r, 30));
  assert.ok(track.querySelectorAll('.level-node').length >= 20, 'chapter 1 nodes render on scroll');

  // Scroll toward the top (chapter 10) — nodes must render, not drift away.
  scrollEl.scrollTop = 50;
  scrollEl.dispatchEvent(new window.Event('scroll', { bubbles: true }));
  await new Promise((r) => setTimeout(r, 30));
  assert.ok(track.querySelectorAll('.level-node').length >= 20, 'chapter 10 nodes render on scroll');
  assert.ok(track.querySelectorAll('.chapter-banner').length >= 1, 'chapter banner present');

  // Scroll to the middle — nodes render for the visible chapter band.
  scrollEl.scrollTop = 8000;
  scrollEl.dispatchEvent(new window.Event('scroll', { bubbles: true }));
  await new Promise((r) => setTimeout(r, 30));
  assert.ok(track.querySelectorAll('.level-node').length >= 20, 'middle chapter nodes render on scroll');
});

test('Settings reset requires explicit confirmation — no native confirm()', async () => {
  const resetCalls = [];
  const save = storage.loadSave();
  const origConfirm = globalThis.confirm;
  globalThis.confirm = () => { throw new Error('native confirm() must never be used'); };
  try {
    screens.showSettings(save, (reset) => { if (reset) resetCalls.push('reset'); });
    const resetBtn = document.querySelector('#m-reset');
    assert.ok(resetBtn, 'reset button present');
    resetBtn.click();
    // Confirm modal appears — no native dialog, onChange must NOT fire yet
    const confirmModal = document.querySelector('.modal-backdrop');
    assert.ok(confirmModal && document.querySelector('#m-confirm-ok'), 'confirm modal stacked');
    assert.equal(resetCalls.length, 0, 'onChange not fired until confirmed');
    document.querySelector('#m-confirm-ok').click();
    assert.deepEqual(resetCalls, ['reset'], 'reset fired after explicit confirmation');
  } finally {
    if (origConfirm === undefined) delete globalThis.confirm;
    else globalThis.confirm = origConfirm;
    screens.closeModal();
  }
});
