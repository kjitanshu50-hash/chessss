// BLOCKVERSE — piece (shape) catalog.
// Shapes are defined as arrays of [dx, dy] cell offsets, origin at top-left.
// `weight` controls how often the shape is dealt. Levels may override the
// pool with their own shape list (see data/levels.js).

function cells(rows) {
  // rows: array of strings like "XX." / ".X." -> [[x,y], ...]
  const out = [];
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => { if (ch === 'X') out.push([x, y]); });
  });
  return out;
}

export const SHAPES = [
  { id: 'single',  weight: 3,  cells: cells(['X']) },
  { id: 'dominoH', weight: 5,  cells: cells(['XX']) },
  { id: 'dominoV', weight: 5,  cells: cells(['X', 'X']) },
  { id: 'line3H',  weight: 6,  cells: cells(['XXX']) },
  { id: 'line3V',  weight: 6,  cells: cells(['X', 'X', 'X']) },
  { id: 'line4H',  weight: 5,  cells: cells(['XXXX']) },
  { id: 'line4V',  weight: 5,  cells: cells(['X', 'X', 'X', 'X']) },
  { id: 'line5H',  weight: 3,  cells: cells(['XXXXX']) },
  { id: 'line5V',  weight: 3,  cells: cells(['X', 'X', 'X', 'X', 'X']) },
  { id: 'square2', weight: 6,  cells: cells(['XX', 'XX']) },
  { id: 'square3', weight: 1,  cells: cells(['XXX', 'XXX', 'XXX']) },
  { id: 'corner3a', weight: 4, cells: cells(['XX', 'X.']) },
  { id: 'corner3b', weight: 4, cells: cells(['XX', '.X']) },
  { id: 'corner3c', weight: 4, cells: cells(['X.', 'XX']) },
  { id: 'corner3d', weight: 4, cells: cells(['.X', 'XX']) },
  { id: 'L1', weight: 4, cells: cells(['X.', 'X.', 'XX']) },
  { id: 'L2', weight: 4, cells: cells(['.X', '.X', 'XX']) },
  { id: 'L3', weight: 4, cells: cells(['XX', 'X.', 'X.']) },
  { id: 'L4', weight: 4, cells: cells(['XX', '.X', '.X']) },
  { id: 'T1', weight: 4, cells: cells(['XXX', '.X.']) },
  { id: 'T2', weight: 4, cells: cells(['.X.', 'XXX']) },
  { id: 'T3', weight: 4, cells: cells(['X.', 'XX', 'X.']) },
  { id: 'T4', weight: 4, cells: cells(['.X', 'XX', '.X']) },
  { id: 'plus', weight: 2, cells: cells(['.X.', 'XXX', '.X.']) },
  { id: 'step', weight: 3, cells: cells(['XX.', '.XX']) },
  { id: 'stepV', weight: 3, cells: cells(['X.', 'XX', '.X']) },
];

export const PALETTE = [
  0xe94560, // ruby
  0xf5a623, // amber
  0x2ecc71, // emerald
  0x3498db, // sapphire
  0x9b59b6, // amethyst
  0x1abc9c, // teal
  0xe67e22, // tangerine
  0xec87bf, // pink
];

const TOTAL_WEIGHT = SHAPES.reduce((s, sh) => s + sh.weight, 0);

/** Pick a random shape from the default weighted pool. */
export function randomShape(rng = Math.random) {
  let r = rng() * TOTAL_WEIGHT;
  for (const sh of SHAPES) {
    r -= sh.weight;
    if (r <= 0) return sh;
  }
  return SHAPES[0];
}

/** Pick a random shape from a custom pool (array of shape ids). */
export function randomShapeFromPool(pool, rng = Math.random) {
  const byId = new Map(SHAPES.map((s) => [s.id, s]));
  const valid = pool.filter((id) => byId.has(id));
  if (valid.length === 0) return randomShape(rng);
  return byId.get(valid[Math.floor(rng() * valid.length)]);
}

/** Deal a fresh tray of 3 pieces (with colours). */
export function dealTray(pool = null, rng = Math.random) {
  const tray = [];
  for (let i = 0; i < 3; i++) {
    const shape = pool ? randomShapeFromPool(pool, rng) : randomShape(rng);
    tray.push({ shape, colour: Math.floor(rng() * PALETTE.length) });
  }
  return tray;
}
