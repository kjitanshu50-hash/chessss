// BLOCKVERSE — Adventure Mode (data-driven level engine).
// All level rules come from src/data/levels.js configs; this module only
// interprets them. Adding levels never requires touching this file.

import { PuzzleGame } from '../core/game.js';
import {
  renderHUD, showLevelIntro, showLevelComplete, showLevelFailed, showPause,
} from '../ui/screens.js';
import { getLevel, LEVELS, objectiveText } from '../data/levels.js';
import { persistSave } from '../services/storage.js';
import { pushLevelProgress } from '../services/supabase.js';
import { audio } from '../core/audio.js';

const ICONS = { score: '⭐', rows: '↔️', cols: '↕️', frozen: '🧊' };

function objectiveProgress(state, obj) {
  switch (obj.type) {
    case 'score': return state.score;
    case 'rows': return state.rowsCleared;
    case 'cols': return state.colsCleared;
    case 'frozen': return state.frozenBroken;
    default: return 0;
  }
}

function objectivesMet(state, level) {
  return level.objectives.every((o) => objectiveProgress(state, o) >= o.target);
}

export function starsFor(score, level) {
  const [s1, s2, s3] = level.starThresholds;
  // Completion always grants 1 star; score thresholds award the other stars.
  if (score >= s3) return 3;
  if (score >= s2) return 2;
  return 1;
}

export function startAdventureLevel(scene, save, nav, levelId) {
  const level = getLevel(levelId);
  if (!level) { nav.map(); return; }

  showLevelIntro(level, () => runLevel(scene, save, nav, level));
}

function runLevel(scene, save, nav, level) {
  const hud = renderHUD({ mode: 'adventure', level });
  const refreshObjectives = (state) => {
    hud.setObjectives(level.objectives.map((o) => ({
      icon: ICONS[o.type] || '🎯',
      label: objectiveText(o),
      progress: `${Math.min(objectiveProgress(state, o), o.target)}/${o.target}`,
      done: objectiveProgress(state, o) >= o.target,
    })));
  };

  const game = new PuzzleGame(scene, {
    haptics: save.settings.haptics,
    onMove(state, result) {
      hud.setScore(state.score);
      hud.showFloat(result.points);
      if (result.clear.lines > 0) hud.showCombo(state.combo, result.clear.lines);
      hud.setMoves(state.movesLeft);
      refreshObjectives(state);
    },
    evaluate(state) {
      if (objectivesMet(state, level)) return 'win';
      if (state.movesLeft !== null && state.movesLeft <= 0) return 'fail';
      return null;
    },
    onEnd(verdict, state) {
      if (verdict === 'win') {
        const stars = starsFor(state.score, level);
        const prev = save.levelProgress[level.id];
        const firstTime = !prev;
        const reward = firstTime ? level.reward : 15;
        save.levelProgress[level.id] = {
          stars: Math.max(prev?.stars || 0, stars),
          bestScore: Math.max(prev?.bestScore || 0, state.score),
        };
        save.profile.coins += reward;
        persistSave(save);
        pushLevelProgress(level.id, stars, state.score);
        audio.win();
        setTimeout(() => {
          showLevelComplete({
            level, stars, score: state.score, reward,
            isReplay: !firstTime,
            onNext: () => {
              const next = LEVELS.find((l) => l.id === level.id + 1);
              if (next) startAdventureLevel(scene, save, nav, next.id);
              else nav.map();
            },
            onReplay: () => startAdventureLevel(scene, save, nav, level.id),
            onMap: () => nav.map(),
            onHome: () => nav.home(),
          });
        }, 700);
      } else {
        audio.lose();
        setTimeout(() => {
          showLevelFailed({
            level,
            onRetry: () => startAdventureLevel(scene, save, nav, level.id),
            onMap: () => nav.map(),
          });
        }, 600);
      }
    },
    onGameOver() {
      // Board locked before objectives were met.
      audio.lose();
      setTimeout(() => {
        showLevelFailed({
          level,
          onRetry: () => startAdventureLevel(scene, save, nav, level.id),
          onMap: () => nav.map(),
        });
      }, 600);
    },
  });

  hud.onPause = () => {
    game.end();
    showPause({
      onResume: () => { game.over = false; },
      onRestart: () => { game.destroy(); startAdventureLevel(scene, save, nav, level.id); },
      onQuit: () => { game.destroy(); nav.map(); },
    });
  };

  game.newGame({
    blockers: level.blockers,
    frozen: level.frozen,
    shapePool: level.shapePool,
    moveLimit: level.moveLimit,
    // Phase 2 mechanics opt in per level (default: off — original Phase 1 rules).
    mechanics: level.mechanics === true,
    seed: level.seed,
    bombs: level.bombs || null,
    crystals: level.crystals || null,
    specials: level.specials || null,
  });
  hud.setMoves(game.state.movesLeft);
  refreshObjectives(game.state);
  return game;
}
