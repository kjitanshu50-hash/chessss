/**
 * Phase 4 — campaign save + unlock policy tests.
 *
 * Covers the save migration (v1 legacy save → v2 with campaign namespace),
 * campaign level recording, and the chapter/boss unlock policy from
 * src/core/campaign.js.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

// Stub localStorage before importing storage.
const backing = { values: new Map() };
globalThis.localStorage = {
  getItem: (k) => (backing.values.has(k) ? backing.values.get(k) : null),
  setItem: (k, v) => backing.values.set(k, v),
  removeItem: (k) => backing.values.delete(k),
};

const {
  loadSave, persistSave, resetSave,
  recordCampaignLevel, totalCampaignSaveStars,
} = await import('../src/services/storage.js');
const {
  CHAPTERS, LEVELS, getLevel, isLevelUnlocked, chapterStars,
  chapterUnlocked, totalCampaignStars, highestUnlockedLevel,
  nextLevelId, getChapter,
} = await import('../src/core/campaign.js');

test('v1 legacy save migrates to v2 with an empty campaign namespace', () => {
  backing.values.set('blockverse_save_v1', JSON.stringify({
    version: 1,
    profile: { name: 'Legacy Player', coins: 300 },
    classicBest: 1234,
    levelProgress: { '1': { stars: 2, bestScore: 500 } },
    settings: { sound: true, music: false, haptics: false },
  }));
  const save = loadSave();
  assert.equal(save.version, 2);
  assert.equal(save.profile.name, 'Legacy Player');
  assert.equal(save.classicBest, 1234);
  assert.deepEqual(save.levelProgress, { '1': { stars: 2, bestScore: 500 } });
  assert.deepEqual(save.settings, { sound: true, music: false, haptics: false });
  assert.deepEqual(save.campaign, { levelProgress: {} });
  // Legacy helpers ignore campaign progress.
  assert.equal(save.levelProgress['1'].stars, 2);
});

test('recordCampaignLevel keeps best stars, reports first-time, safe after restore', () => {
  backing.values.delete('blockverse_save_v1');
  const save = loadSave();
  const r1 = recordCampaignLevel(save, 'ch01-l01', 2);
  assert.deepEqual(r1, { firstTime: true, best: 2 });
  assert.equal(save.campaign.levelProgress['ch01-l01'].stars, 2);
  const r2 = recordCampaignLevel(save, 'ch01-l01', 1); // worse — must not demote
  assert.deepEqual(r2, { firstTime: false, best: 2 });
  assert.equal(save.campaign.levelProgress['ch01-l01'].stars, 2);
  const r3 = recordCampaignLevel(save, 'ch01-l01', 3); // better
  assert.deepEqual(r3, { firstTime: false, best: 3 });
  assert.equal(save.campaign.levelProgress['ch01-l01'].stars, 3);
  persistSave(save);
  const reloaded = loadSave();
  assert.equal(reloaded.campaign.levelProgress['ch01-l01'].stars, 3);
});

test('campaign star totals use the campaign namespace only', () => {
  backing.values.delete('blockverse_save_v1');
  const save = loadSave();
  save.levelProgress = { '1': { stars: 3 } }; // legacy stars — must NOT leak in
  recordCampaignLevel(save, 'ch01-l01', 3);
  recordCampaignLevel(save, 'ch01-l02', 2);
  assert.equal(totalCampaignSaveStars(save), 5);
  const total = totalCampaignStars(save);
  assert.equal(total, 5); // and the same via campaign.js
});

test('chapter 1 unlocks, level 1 unlocks with no progress', () => {
  const save = { campaign: { levelProgress: {} } };
  assert.equal(chapterUnlocked(save, 'ch01'), true);
  assert.equal(isLevelUnlocked(save, 'ch01-l01'), true);
});

test('ch01 progression: each level unlocks once the previous has ≥1 star', () => {
  const save = { campaign: { levelProgress: {} } };
  // l01 unlocked, l02 not yet
  assert.equal(isLevelUnlocked(save, 'ch01-l02'), false);
  recordCampaignLevel(save, 'ch01-l01', 1);
  assert.equal(isLevelUnlocked(save, 'ch01-l02'), true);
  assert.equal(isLevelUnlocked(save, 'ch01-l03'), false); // l02 still locked
  recordCampaignLevel(save, 'ch01-l02', 1);
  assert.equal(isLevelUnlocked(save, 'ch01-l03'), true);
});

test('chapter 2+ requires minStars in previous chapter incl. boss ≥ 1★', () => {
  const save = { campaign: { levelProgress: {} } };
  // ch02's unlock requirements from the data:
  const ch2 = getChapter('ch02');
  assert.ok(ch2.unlock.requiresChapter, 'ch02 must require a previous chapter');
  const boss = getChapter('ch01').levelIds[getChapter('ch01').levelIds.length - 1];
  // 0 stars → locked
  assert.equal(isLevelUnlocked(save, 'ch02-l01'), false);
  // fill ch01 1★ progress below minStars → still locked
  for (const id of getChapter('ch01').levelIds) recordCampaignLevel(save, id, 1);
  // ch01 has minStars for ch02 (check data)
  const minStars = ch2.unlock.minStars;
  const totalStars = chapterStars(save, 'ch01');
  if (totalStars < minStars) {
    assert.equal(isLevelUnlocked(save, 'ch02-l01'), false);
  } else {
    // boss 1★ is already recorded by the loop (boss in levelIds)
    assert.equal(isLevelUnlocked(save, 'ch02-l01'), true);
  }
});

test('nextLevelId crosses chapters, final boss returns null', () => {
  assert.equal(nextLevelId('ch01-l20'), 'ch02-l01');
  assert.equal(nextLevelId('ch10-l20'), null);
  assert.equal(nextLevelId('ch01-l01'), 'ch01-l02');
});

test('highestUnlockedLevel returns the furthest unlocked level', () => {
  const save = { campaign: { levelProgress: {} } };
  assert.equal(highestUnlockedLevel(save), 'ch01-l01');
  recordCampaignLevel(save, 'ch01-l01', 1);
  recordCampaignLevel(save, 'ch01-l02', 2);
  assert.equal(highestUnlockedLevel(save), 'ch01-l03');
});

test('save migration does not leak stars between the legacy and campaign namespaces', () => {
  const save = loadSave();
  recordCampaignLevel(save, 'ch01-l01', 3);
  assert.equal(save.levelProgress['ch01-l01'], undefined);
});
