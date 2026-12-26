/**
 * BLOCKVERSE Phase 2 — Seedable RNG.
 *
 * Mechanics that involve randomness (power-up targeting, shuffle, crystal
 * drop chance) should pull from this so runs are reproducible for tests and
 * for replay/debug tooling in Phase 1.
 */

export interface Rng {
  /** Float in [0, 1). */
  next(): number;
  /** Integer in [min, max] inclusive. */
  int(min: number, max: number): number;
  /** Returns a randomly chosen element. */
  pick<T>(items: readonly T[]): T;
}

/** mulberry32 — tiny, fast, deterministic. */
export function createRng(seed: number): Rng {
  let s = seed >>> 0;
  const next = (): number => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (min, max) => min + Math.floor(next() * (max - min + 1)),
    pick: <T>(items: readonly T[]): T =>
      items[Math.floor(next() * items.length)],
  };
}
