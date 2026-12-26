// BLOCKVERSE — Adventure Mode level data.
// The level engine is fully data-driven: adding a level means adding one
// config object here. No gameplay code changes are needed to scale to
// hundreds of levels.
//
// Level config fields:
//   id             unique level number (drives unlock order)
//   chapter        chapter id (see CHAPTERS)
//   name           display name
//   objectives     array of { type, target } — ALL must be completed to win.
//                  types: 'score' | 'rows' | 'cols' | 'frozen'
//   moveLimit      max placements allowed (null = unlimited)
//   starThresholds [1-star, 2-star, 3-star] score thresholds
//   blockers       pre-filled normal cells [[x,y], ...]
//   frozen         pre-filled frozen cells [[x,y], ...] (2 layers each)
//   shapePool      optional array of shape ids to deal (null = default pool)
//   reward         coins awarded on completion

export const CHAPTERS = [
  { id: 1, name: 'First Steps', subtitle: 'Learn the ropes', hue: 210 },
  { id: 2, name: 'Frostbite', subtitle: 'Frozen blocks appear', hue: 190 },
];

export const LEVELS = [
  {
    id: 1, chapter: 1, name: 'Warm-Up',
    objectives: [{ type: 'score', target: 800 }],
    moveLimit: null,
    starThresholds: [800, 1500, 2500],
    blockers: [], frozen: [], shapePool: null,
    reward: 50,
  },
  {
    id: 2, chapter: 1, name: 'Row Runner',
    objectives: [{ type: 'rows', target: 2 }],
    moveLimit: null,
    starThresholds: [500, 1000, 1800],
    blockers: [], frozen: [], shapePool: null,
    reward: 60,
  },
  {
    id: 3, chapter: 1, name: 'Column Crusher',
    objectives: [{ type: 'cols', target: 2 }],
    moveLimit: null,
    starThresholds: [500, 1000, 1800],
    blockers: [], frozen: [], shapePool: null,
    reward: 60,
  },
  {
    id: 4, chapter: 1, name: 'Quick Score',
    objectives: [{ type: 'score', target: 1200 }],
    moveLimit: 15,
    starThresholds: [1200, 1800, 2600],
    blockers: [], frozen: [], shapePool: null,
    reward: 80,
  },
  {
    id: 5, chapter: 1, name: 'Line Master',
    objectives: [{ type: 'rows', target: 4 }],
    moveLimit: 20,
    starThresholds: [800, 1400, 2200],
    blockers: [], frozen: [], shapePool: null,
    reward: 100,
  },
  {
    id: 6, chapter: 2, name: 'Cold Snap',
    objectives: [{ type: 'cols', target: 3 }],
    moveLimit: 18,
    starThresholds: [700, 1200, 2000],
    blockers: [[0, 0], [7, 0], [0, 7], [7, 7]],
    frozen: [[3, 3], [4, 3], [3, 4], [4, 4]],
    shapePool: null,
    reward: 120,
  },
  {
    id: 7, chapter: 2, name: 'Thaw Out',
    objectives: [{ type: 'frozen', target: 4 }],
    moveLimit: null,
    starThresholds: [900, 1500, 2400],
    blockers: [],
    frozen: [[1, 1], [6, 1], [1, 6], [6, 6], [3, 3], [4, 4]],
    shapePool: null,
    reward: 140,
  },
  {
    id: 8, chapter: 2, name: 'Blizzard Rush',
    objectives: [{ type: 'score', target: 1800 }],
    moveLimit: 14,
    starThresholds: [1800, 2400, 3400],
    blockers: [[3, 0], [4, 0], [3, 7], [4, 7]],
    frozen: [[0, 3], [7, 3], [0, 4], [7, 4]],
    shapePool: null,
    reward: 160,
  },
  {
    id: 9, chapter: 2, name: 'Ice Breaker',
    objectives: [
      { type: 'rows', target: 5 },
      { type: 'frozen', target: 3 },
    ],
    moveLimit: 18,
    starThresholds: [1000, 1700, 2600],
    blockers: [[0, 0], [7, 7]],
    frozen: [[2, 2], [5, 2], [2, 5], [5, 5], [3, 3], [4, 4]],
    shapePool: null,
    reward: 200,
  },
  {
    id: 10, chapter: 2, name: 'Frozen Summit',
    objectives: [
      { type: 'score', target: 2200 },
      { type: 'cols', target: 3 },
    ],
    moveLimit: 16,
    starThresholds: [2200, 3000, 4200],
    blockers: [[0, 7], [7, 7], [3, 0], [4, 0]],
    frozen: [[1, 2], [6, 2], [1, 5], [6, 5], [3, 3], [4, 4]],
    shapePool: null,
    reward: 300,
  },
];

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id) || null;
}

export function getChapter(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}

/** Human-readable objective text for HUD / level intro. */
export function objectiveText(obj) {
  switch (obj.type) {
    case 'score': return `Score ${obj.target.toLocaleString()}`;
    case 'rows': return `Clear ${obj.target} row${obj.target > 1 ? 's' : ''}`;
    case 'cols': return `Clear ${obj.target} column${obj.target > 1 ? 's' : ''}`;
    case 'frozen': return `Break ${obj.target} frozen block${obj.target > 1 ? 's' : ''}`;
    default: return '';
  }
}
