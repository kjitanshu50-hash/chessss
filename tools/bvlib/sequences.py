"""
BLOCKVERSE Phase 3 — Piece-sequence signatures.

The sequence is the second-strongest difficulty lever and the one that makes
classic block puzzle feel unfair when it is done badly. A level whose sequence
is 40% five-tall bars is not "hard", it is a coin flip.

Each signature is a *distribution over shapes at a given step*, not a fixed list.
The constructive solver samples from it while building a witness, and the sampled
orderings are frozen into the shipped level. So every shipped sequence is
guaranteed playable, and its difficulty profile is an authored decision rather
than an accident of RNG.

Signatures are data, not code branches: `bias` is a single knob that tilts the
distribution toward awkward shapes (positive) or forgiving ones (negative).
"""

from __future__ import annotations

import math
import random
from typing import Callable, Dict, List

from .pieces import PIECES


def _base_weights(piece_set: List[str], bias: float) -> Dict[str, float]:
    w = {}
    for pid in piece_set:
        p = PIECES[pid]
        # Larger and more irregular shapes get scarcer at negative bias and
        # dominant at positive bias.
        w[pid] = math.exp(bias * (p["awkwardness"] * 1.6 + (p["size"] / 5.0 - 0.6) * 0.5))
    return w


def _combine(a: Dict[str, float], b: Dict[str, float], k: float) -> Dict[str, float]:
    return {pid: a.get(pid, 0.0) * (1.0 + k * (b.get(pid, 0.0) - 1.0)) for pid in a}


def gentle(step: int, rng: random.Random, piece_set: List[str]) -> Dict[str, float]:
    return _base_weights(piece_set, -1.45)


def balanced(step: int, rng: random.Random, piece_set: List[str]) -> Dict[str, float]:
    return _base_weights(piece_set, 0.0)


def chunky(step: int, rng: random.Random, piece_set: List[str]) -> Dict[str, float]:
    w = _base_weights(piece_set, 0.35)
    for pid in w:
        if PIECES[pid]["size"] in (4, 6, 9):
            w[pid] *= 2.1
    return w


def spiky(step: int, rng: random.Random, piece_set: List[str]) -> Dict[str, float]:
    w = _base_weights(piece_set, 0.7)
    for pid in w:
        h, wd = PIECES[pid]["height"], PIECES[pid]["width"]
        if max(h, wd) >= 4:
            w[pid] *= 2.4
    return w


def awkward(step: int, rng: random.Random, piece_set: List[str]) -> Dict[str, float]:
    w = _base_weights(piece_set, 1.25)
    for pid in w:
        if PIECES[pid]["family"] in ("T", "S", "plus"):
            w[pid] *= 2.0
    return w


def roller(step: int, rng: random.Random, piece_set: List[str]) -> Dict[str, float]:
    """Waves of easy then hard. The signature that 'feels' most alive."""
    bias = 1.15 * math.sin(step / 2.2)
    return _base_weights(piece_set, bias)


def starvation(step: int, rng: random.Random, piece_set: List[str]) -> Dict[str, float]:
    """No filler at all: 1x1 and 1x2 are removed. Every hole must be earned."""
    w = _base_weights(piece_set, 0.25)
    for pid in ("RECT_1x1", "RECT_1x2"):
        w.pop(pid, None)
    return w


def relief_mix(step: int, rng: random.Random, piece_set: List[str]) -> Dict[str, float]:
    """Mostly hostile, but every fourth draw is a small filler piece."""
    w = _base_weights(piece_set, 0.95)
    if step % 4 == 3:
        w = _base_weights(piece_set, -1.4)
    return w


def ascent(step: int, rng: random.Random, piece_set: List[str]) -> Dict[str, float]:
    """Eases in over the first ~20 draws. Turns a long level into a ramp."""
    return _base_weights(piece_set, -1.0 + min(2.4, step * 0.12))


SIGNATURES: Dict[str, Callable[[int, random.Random, List[str]], Dict[str, float]]] = {
    "gentle": gentle,
    "balanced": balanced,
    "chunky": chunky,
    "spiky": spiky,
    "awkward": awkward,
    "roller": roller,
    "starvation": starvation,
    "reliefMix": relief_mix,
    "ascent": ascent,
}

SIGNATURE_NOTES: Dict[str, str] = {
    "gentle": "Small, forgiving shapes. Tutorial and recovery level signature.",
    "balanced": "Neutral mix across the whole library.",
    "chunky": "Weighted toward 2x2 / 2x3 / 3x3 blocks. Board fills fast.",
    "spiky": "Over-represented 4- and 5-long bars. Punishes careless gaps.",
    "awkward": "T, S and plus shapes dominate. Every placement is a decision.",
    "roller": "Sine-wave difficulty inside a single level.",
    "starvation": "1x1 and 1x2 removed; no relief valve for mistakes.",
    "reliefMix": "Hostile sequence with a filler piece every fourth draw.",
    "ascent": "Starts gentle, hardens steadily with each draw.",
}


def weights_for(signature: str, step: int, rng: random.Random, piece_set: List[str]) -> Dict[str, float]:
    w = SIGNATURES[signature](step, rng, piece_set)
    return {pid: v for pid, v in w.items() if v > 0 and pid in piece_set}


def sample(signature: str, step: int, rng: random.Random, piece_set: List[str]) -> str:
    w = weights_for(signature, step, rng, piece_set)
    if not w:
        raise ValueError(f"signature {signature!r} produced no usable pieces for set {piece_set}")
    ids = list(w)
    total = sum(w.values())
    x = rng.random() * total
    for pid in ids:
        x -= w[pid]
        if x <= 0:
            return pid
    return ids[-1]


def mean_awkwardness(signature: str, n: int, piece_set: List[str], seed: int = 0) -> float:
    """Expected awkwardness of a sequence of length n — a difficulty input."""
    rng = random.Random(seed)
    vals = [PIECES[sample(signature, i, rng, piece_set)]["awkwardness"] for i in range(n)]
    return sum(vals) / len(vals) if vals else 0.0


def payload() -> dict:
    return {
        "schemaVersion": "1.0.0",
        "note": "Piece-sequence signatures used by the Phase 3 generator. 'bias' tilts the draw toward awkward shapes.",
        "signatures": {name: {"note": SIGNATURE_NOTES[name]} for name in SIGNATURES},
    }
