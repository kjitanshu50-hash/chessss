// BLOCKVERSE — Classic Mode (endless 8×8 block puzzle).

import { PuzzleGame } from '../core/game.js';
import { renderHUD, showGameOver, showPause } from '../ui/screens.js';
import { persistSave } from '../services/storage.js';
import { pushClassicScore } from '../services/supabase.js';
import { audio } from '../core/audio.js';

export function startClassic(scene, save, nav) {
  const hud = renderHUD({ mode: 'classic', best: save.classicBest });
  hud.setMoves(null);

  const game = new PuzzleGame(scene, {
    haptics: save.settings.haptics,
    onMove(state, result) {
      hud.setScore(state.score);
      hud.showFloat(result.points);
      if (result.clear.lines > 0) hud.showCombo(state.combo, result.clear.lines);
      hud.setSub(`Best ${Math.max(save.classicBest, state.score).toLocaleString()}`);
    },
    evaluate() { return null; }, // endless — no win condition
    onGameOver(state) {
      const isNewBest = state.score > save.classicBest;
      if (isNewBest) save.classicBest = state.score;
      save.classicGames++;
      persistSave(save);
      pushClassicScore(state.score, state.totalLines, state.maxCombo);
      audio.lose();
      setTimeout(() => {
        showGameOver({
          score: state.score,
          best: save.classicBest,
          isNewBest,
          onRetry: () => startClassic(scene, save, nav),
          onHome: () => nav.home(),
        });
      }, 600);
    },
  });

  hud.onPause = () => {
    game.end();
    showPause({
      onResume: () => { game.over = false; },
      onRestart: () => { game.destroy(); startClassic(scene, save, nav); },
      onQuit: () => { game.destroy(); nav.home(); },
    });
  };

  game.newGame({});
  return game;
}
