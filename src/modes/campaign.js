// BLOCKVERSE — Campaign Mode (Phase 3: 200 levels / 10 chapters).
// Strict sequence: the tray shows a 3-piece lookahead window, only the next
// piece is playable, the sequence is consumed in order, and the level ends
// when the objective completes, the budget is exceeded, or the current piece
// cannot be placed anywhere. No Phase 2 mechanics here (Stage F).

import { PuzzleGame } from '../core/game.js';
import {
  renderCampaignHUD, showCampaignIntro, showCampaignComplete,
  showCampaignFailed, showPause,
} from '../ui/screens.js';
import {
  materializeLevel, getLevel, nextLevelId, isLevelUnlocked,
} from '../core/campaign.js';
import { persistSave, recordCampaignLevel } from '../services/storage.js';
import { audio } from '../core/audio.js';

export function startCampaignLevel(scene, save, nav, levelId) {
  const raw = getLevel(levelId);
  if (!raw) { nav.mapCampaign(); return; }
  // Materialize once — every screen and the game controller receive the
  // normalized record (maxPieces, chapter, sequence, grid, ...).
  const level = materializeLevel(raw);

  showCampaignIntro(level, () => runLevel(scene, save, nav, level), () => nav.mapCampaign());
}

function runLevel(scene, save, nav, level) {
  scene.setHomeMode(false);
  const hud = renderCampaignHUD({ level });
  const objectiveProgress = (state) => {
    const c = state.campaign;
    if (!c) return;
    hud.setPieces(c.piecesUsed, c.maxPieces);
    hud.setLines(c.linesCleared);
    hud.setCombo(c.curCombo);
  };
  const refresh = () => objectiveProgress(game.state);

  const game = new PuzzleGame(scene, {
    haptics: save.settings.haptics,
    onMove(state, result) {
      refresh();
      if (result.clear.lines > 0) hud.showCombo(state.combo, result.clear.lines);
    },
    onEnd(verdict, state) {
      const c = state.campaign;
      const outcome = c?.outcome;
      if (verdict === 'win' && outcome?.verdict === 'win') {
        const { firstTime } = recordCampaignLevel(save, level.id, c.stars);
        const reward = 15 + c.stars * 10;
        save.profile.coins += reward;
        persistSave(save);
        audio.win();
        const nextId = nextLevelId(level.id);
        const hasNext = !!nextId && isLevelUnlocked(save, nextId);
        setTimeout(() => {
          showCampaignComplete({
            level, stars: c.stars, reward,
            isReplay: !firstTime,
            onNext: () => {
              if (nextId && isLevelUnlocked(save, nextId)) {
                startCampaignLevel(scene, save, nav, nextId);
              } else {
                nav.mapCampaign();
              }
            },
            onReplay: () => startCampaignLevel(scene, save, nav, level.id),
            onMap: () => nav.mapCampaign(),
            hasNext,
          });
        }, 700);
      } else {
        audio.lose();
        setTimeout(() => {
          showCampaignFailed({
            level, reason: outcome?.reason,
            onRetry: () => startCampaignLevel(scene, save, nav, level.id),
            onMap: () => nav.mapCampaign(),
          });
        }, 600);
      }
    },
    onGameOver() {
      // Shouldn't happen (win/fail is handled synchronously by the campaign
      // path), but keep a safe retry path for robustness.
      audio.lose();
      setTimeout(() => {
        showCampaignFailed({
          level, reason: game._campaign?.outcome?.reason ?? 'top-out',
          onRetry: () => startCampaignLevel(scene, save, nav, level.id),
          onMap: () => nav.mapCampaign(),
        });
      }, 600);
    },
  });

  hud.onPause = () => {
    game.end();
    showPause({
      onResume: () => { game.over = false; },
      onRestart: () => { game.destroy(); startCampaignLevel(scene, save, nav, level.id); },
      onQuit: () => { game.destroy(); nav.mapCampaign(); },
    });
  };

  game.newGame({ campaign: level });
  refresh();
  return game;
}
