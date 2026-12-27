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
