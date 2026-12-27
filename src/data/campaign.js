// GENERATED FILE — do not edit by hand.
// Source of truth: phase3/data/ + phase3/registry/ (vendored Phase 3 branch).
// Regenerate:  node tools/generate-campaign-bundle.mjs
// Fidelity:    tests/campaign-loader.test.js asserts this file matches the source.

export const CAMPAIGN = {
  "id": "blockverse-adventure-200",
  "title": "BLOCKVERSE — The 200",
  "starsAvailable": 600,
  "boardSize": {
    "rows": 8,
    "cols": 8
  },
  "pieceSetId": "premium",
  "levelCount": 200,
  "chapterCount": 10
};

export const CHAPTERS = [
  {
    "id": "ch01",
    "number": 1,
    "name": "First Light",
    "accent": "#7FD1AE",
    "focus": "CLEAR_LINES",
    "blurb": "The opening chapter teaches the only grammar the game needs: fill a line, watch it vanish. Boards start open so the player can feel the physics of placement before anything pushes back.",
    "levelIds": [
      "ch01-l01",
      "ch01-l02",
      "ch01-l03",
      "ch01-l04",
      "ch01-l05",
      "ch01-l06",
      "ch01-l07",
      "ch01-l08",
      "ch01-l09",
      "ch01-l10",
      "ch01-l11",
      "ch01-l12",
      "ch01-l13",
      "ch01-l14",
      "ch01-l15",
      "ch01-l16",
      "ch01-l17",
      "ch01-l18",
      "ch01-l19",
      "ch01-l20"
    ],
    "unlock": {
      "requiresChapter": null,
      "requiresBoss": null,
      "minStars": 0
    }
  },
  {
    "id": "ch02",
    "number": 2,
    "name": "Axis Discipline",
    "accent": "#F2C14E",
    "focus": "CLEAR_ROWS/CLEAR_COLS",
    "blurb": "Rows and columns are not the same problem. This chapter forbids the lazy answer: clear only one axis at a time and the board teaches you which shapes you truly control.",
    "levelIds": [
      "ch02-l01",
      "ch02-l02",
      "ch02-l03",
      "ch02-l04",
      "ch02-l05",
      "ch02-l06",
      "ch02-l07",
      "ch02-l08",
      "ch02-l09",
      "ch02-l10",
      "ch02-l11",
      "ch02-l12",
      "ch02-l13",
      "ch02-l14",
      "ch02-l15",
      "ch02-l16",
      "ch02-l17",
      "ch02-l18",
      "ch02-l19",
      "ch02-l20"
    ],
    "unlock": {
      "requiresChapter": "ch01",
      "requiresBoss": "ch01-l20",
      "minStars": 36
    }
  },
  {
    "id": "ch03",
    "number": 3,
    "name": "Measured Hand",
    "accent": "#E4572E",
    "focus": "EXACT_LINES",
    "blurb": "Now the game asks for restraint. Over-clearing fails the level, so the player has to stop, count, and leave a line standing on purpose.",
    "levelIds": [
      "ch03-l01",
      "ch03-l02",
      "ch03-l03",
      "ch03-l04",
      "ch03-l05",
      "ch03-l06",
      "ch03-l07",
      "ch03-l08",
      "ch03-l09",
      "ch03-l10",
      "ch03-l11",
      "ch03-l12",
      "ch03-l13",
      "ch03-l14",
      "ch03-l15",
      "ch03-l16",
      "ch03-l17",
      "ch03-l18",
      "ch03-l19",
      "ch03-l20"
    ],
    "unlock": {
      "requiresChapter": "ch02",
      "requiresBoss": "ch02-l20",
      "minStars": 36
    }
  },
  {
    "id": "ch04",
    "number": 4,
    "name": "Clean Sweep",
    "accent": "#5B8DEF",
    "focus": "PERFECT_CLEAR",
    "blurb": "The board must end empty. A perfect clear can only happen when the last placement completes whole lines at once, so the level becomes a structural puzzle rather than a survival test.",
    "levelIds": [
      "ch04-l01",
      "ch04-l02",
      "ch04-l03",
      "ch04-l04",
      "ch04-l05",
      "ch04-l06",
      "ch04-l07",
      "ch04-l08",
      "ch04-l09",
      "ch04-l10",
      "ch04-l11",
      "ch04-l12",
      "ch04-l13",
      "ch04-l14",
      "ch04-l15",
      "ch04-l16",
      "ch04-l17",
      "ch04-l18",
      "ch04-l19",
      "ch04-l20"
    ],
    "unlock": {
      "requiresChapter": "ch03",
      "requiresBoss": "ch03-l20",
      "minStars": 36
    }
  },
  {
    "id": "ch05",
    "number": 5,
    "name": "Momentum",
    "accent": "#C77DFF",
    "focus": "COMBO_DEPTH",
    "blurb": "A combo is a clear on every placement, with no wasted turns in between. This chapter is about tempo: setting up three or four lines at once and then spending them in rhythm. Combo depth is the one thing here that the level BUDGET gates rather than the board: a five-deep streak needs a long runway of attempts, so it appears once, on a hostile checkerboard, and the rest of the chapter tops out at four.",
    "levelIds": [
      "ch05-l01",
      "ch05-l02",
      "ch05-l03",
      "ch05-l04",
      "ch05-l05",
      "ch05-l06",
      "ch05-l07",
      "ch05-l08",
      "ch05-l09",
      "ch05-l10",
      "ch05-l11",
      "ch05-l12",
      "ch05-l13",
      "ch05-l14",
      "ch05-l15",
      "ch05-l16",
      "ch05-l17",
      "ch05-l18",
      "ch05-l19",
      "ch05-l20"
    ],
    "unlock": {
      "requiresChapter": "ch04",
      "requiresBoss": "ch04-l20",
      "minStars": 36
    }
  },
  {
    "id": "ch06",
    "number": 6,
    "name": "Precision Strikes",
    "accent": "#FF9F1C",
    "focus": "MULTI_LINE_SINGLE_MOVE",
    "blurb": "One placement, two or three lines gone. Multi-line clears are the highest-value move in the game and the only way to make progress on a board that is already almost full.",
    "levelIds": [
      "ch06-l01",
      "ch06-l02",
      "ch06-l03",
      "ch06-l04",
      "ch06-l05",
      "ch06-l06",
      "ch06-l07",
      "ch06-l08",
      "ch06-l09",
      "ch06-l10",
      "ch06-l11",
      "ch06-l12",
      "ch06-l13",
      "ch06-l14",
      "ch06-l15",
      "ch06-l16",
      "ch06-l17",
      "ch06-l18",
      "ch06-l19",
      "ch06-l20"
    ],
    "unlock": {
      "requiresChapter": "ch05",
      "requiresBoss": "ch05-l20",
      "minStars": 36
    }
  },
  {
    "id": "ch07",
    "number": 7,
    "name": "Territory",
    "accent": "#06D6A0",
    "focus": "ZONE_CLEAR",
    "blurb": "Marked cells must be cleared, not merely touched. Zones turn the board into a set of objectives inside an objective: the player is no longer clearing lines, they are liberating a specific patch of ground.",
    "levelIds": [
      "ch07-l01",
      "ch07-l02",
      "ch07-l03",
      "ch07-l04",
      "ch07-l05",
      "ch07-l06",
      "ch07-l07",
      "ch07-l08",
      "ch07-l09",
      "ch07-l10",
      "ch07-l11",
      "ch07-l12",
      "ch07-l13",
      "ch07-l14",
      "ch07-l15",
      "ch07-l16",
      "ch07-l17",
      "ch07-l18",
      "ch07-l19",
      "ch07-l20"
    ],
    "unlock": {
      "requiresChapter": "ch06",
      "requiresBoss": "ch06-l20",
      "minStars": 36
    }
  },
  {
    "id": "ch08",
    "number": 8,
    "name": "The Fortress",
    "accent": "#EF476F",
    "focus": "KEEP_ZONE_EMPTY",
    "blurb": "The objective inverts. A marked region must stay untouched, so the skill is refusal: every tempting big shape has to be placed somewhere worse. Two things make this chapter unusual. First, the piece counts are capped by geometry, not by authoring nerve - a protected cell poisons its whole row and column, so the board has strictly less room than it appears and every target here was measured before it was written down. Second, the boards get CLEANER as the chapter gets harder: once a zone is in play, debris is not extra difficulty, it is arithmetic.",
    "levelIds": [
      "ch08-l01",
      "ch08-l02",
      "ch08-l03",
      "ch08-l04",
      "ch08-l05",
      "ch08-l06",
      "ch08-l07",
      "ch08-l08",
      "ch08-l09",
      "ch08-l10",
      "ch08-l11",
      "ch08-l12",
      "ch08-l13",
      "ch08-l14",
      "ch08-l15",
      "ch08-l16",
      "ch08-l17",
      "ch08-l18",
      "ch08-l19",
      "ch08-l20"
    ],
    "unlock": {
      "requiresChapter": "ch07",
      "requiresBoss": "ch07-l20",
      "minStars": 36
    }
  },
  {
    "id": "ch09",
    "number": 9,
    "name": "Endurance",
    "accent": "#8AC926",
    "focus": "SURVIVE_PIECES",
    "blurb": "No target to hit, only a horizon to reach. Endurance levels are where a player's board hygiene shows: the ones who keep a flat floor and a single open region outlast the ones who clear big and leave rubble.",
    "levelIds": [
      "ch09-l01",
      "ch09-l02",
      "ch09-l03",
      "ch09-l04",
      "ch09-l05",
      "ch09-l06",
      "ch09-l07",
      "ch09-l08",
      "ch09-l09",
      "ch09-l10",
      "ch09-l11",
      "ch09-l12",
      "ch09-l13",
      "ch09-l14",
      "ch09-l15",
      "ch09-l16",
      "ch09-l17",
      "ch09-l18",
      "ch09-l19",
      "ch09-l20"
    ],
    "unlock": {
      "requiresChapter": "ch08",
      "requiresBoss": "ch08-l20",
      "minStars": 36
    }
  },
  {
    "id": "ch10",
    "number": 10,
    "name": "Mastery",
    "accent": "#FFD166",
    "focus": "mixed",
    "blurb": "Every idea from the campaign, recycled at full strength in new combinations. Nothing new is taught here: the chapter tests whether the player can switch modes on demand.",
    "levelIds": [
      "ch10-l01",
      "ch10-l02",
      "ch10-l03",
      "ch10-l04",
      "ch10-l05",
      "ch10-l06",
      "ch10-l07",
      "ch10-l08",
      "ch10-l09",
      "ch10-l10",
      "ch10-l11",
      "ch10-l12",
      "ch10-l13",
      "ch10-l14",
      "ch10-l15",
      "ch10-l16",
      "ch10-l17",
      "ch10-l18",
      "ch10-l19",
      "ch10-l20"
    ],
    "unlock": {
      "requiresChapter": "ch09",
      "requiresBoss": "ch09-l20",
      "minStars": 36
    }
  }
];

export const LEVELS = [
  {
    "id": "ch01-l01",
    "levelNumber": 1,
    "chapterId": "ch01",
    "slotInChapter": 1,
    "title": "First Steps",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_LEFT",
        "CORNER_TR",
        "RECT_1x3",
        "RECT_1x5",
        "S4_H",
        "CORNER_TR",
        "RECT_4x1",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_1x1",
        "CORNER_BR",
        "RECT_3x1",
        "S4_V",
        "RECT_1x4",
        "CORNER_BL"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 3
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 3 lines (rows and columns both count).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch01-l02",
    "levelNumber": 2,
    "chapterId": "ch01",
    "slotInChapter": 2,
    "title": "Two of a Kind",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x3",
        "L4_B",
        "S4_V",
        "L4_D",
        "Z4_V",
        "RECT_3x3",
        "RECT_2x3",
        "RECT_5x1",
        "RECT_1x1",
        "RECT_5x1",
        "CORNER_TR",
        "CORNER_BL",
        "T4_LEFT",
        "T4_UP",
        "Z4_V",
        "S4_H",
        "RECT_1x1",
        "CORNER_BR",
        "Z4_H",
        "RECT_2x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 4
    },
    "limits": {
      "maxPieces": 19,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 19
        },
        {
          "stars": 2,
          "threshold": 17
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 4 lines (rows and columns both count).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch01-l03",
    "levelNumber": 3,
    "chapterId": "ch01",
    "slotInChapter": 3,
    "title": "Open Field",
    "role": "introduction",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00100000",
        "00001000",
        "00000110",
        "00000000",
        "00001001",
        "00000001",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x3",
        "CORNER_TL",
        "RECT_3x2",
        "L4_B",
        "CORNER_TL",
        "CORNER_TR",
        "RECT_5x1",
        "RECT_2x1",
        "RECT_2x2",
        "RECT_2x1",
        "Z4_V",
        "RECT_3x1",
        "CORNER_TR",
        "L4_A",
        "RECT_2x2",
        "RECT_3x1",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_2x1",
        "RECT_2x2",
        "T4_DOWN",
        "RECT_1x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 4
    },
    "limits": {
      "maxPieces": 21,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 21
        },
        {
          "stars": 2,
          "threshold": 18
        },
        {
          "stars": 3,
          "threshold": 16
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 4 lines (rows and columns both count).",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch01-l04",
    "levelNumber": 4,
    "chapterId": "ch01",
    "slotInChapter": 4,
    "title": "Straight Lines",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x3",
        "PLUS5",
        "CORNER_BR",
        "RECT_5x1",
        "RECT_1x2",
        "CORNER_TL",
        "RECT_4x1",
        "RECT_1x2",
        "S4_V",
        "L4_C",
        "RECT_2x3",
        "L4_D",
        "L4_C",
        "RECT_2x3",
        "Z4_H",
        "RECT_1x1",
        "CORNER_BL",
        "RECT_1x1",
        "L4_B"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 5
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 17
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 13
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 5 lines (rows and columns both count).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch01-l05",
    "levelNumber": 5,
    "chapterId": "ch01",
    "slotInChapter": 5,
    "title": "Warm Up",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000011",
        "11000011",
        "00000000",
        "00000000",
        "00000000",
        "00001100",
        "00001100",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_H",
        "RECT_3x1",
        "L4_C",
        "RECT_2x1",
        "CORNER_BL",
        "CORNER_TL",
        "RECT_2x3",
        "RECT_4x1",
        "L4_B",
        "RECT_1x2",
        "RECT_3x2",
        "CORNER_BL",
        "CORNER_TR",
        "T4_LEFT",
        "RECT_1x3",
        "RECT_2x1",
        "T4_LEFT",
        "RECT_1x1",
        "RECT_4x1",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 5
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 18
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 14
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 5 lines (rows and columns both count).",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch01-l06",
    "levelNumber": 6,
    "chapterId": "ch01",
    "slotInChapter": 6,
    "title": "Corner Work",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000011",
        "10000001",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "10000001",
        "11000011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x5",
        "RECT_3x1",
        "CORNER_TL",
        "L4_D",
        "S4_V",
        "RECT_2x2",
        "CORNER_BR",
        "RECT_4x1",
        "L4_B",
        "Z4_V",
        "L4_A",
        "L4_D",
        "RECT_1x4",
        "T4_RIGHT",
        "L4_C",
        "RECT_4x1",
        "RECT_1x2",
        "RECT_5x1",
        "RECT_1x1",
        "L4_C",
        "S4_V"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 6
    },
    "limits": {
      "maxPieces": 19,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 19
        },
        {
          "stars": 2,
          "threshold": 17
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 6 lines (rows and columns both count).",
      "tipText": "Corner mass; reduced where big pieces can start."
    }
  },
  {
    "id": "ch01-l07",
    "levelNumber": 7,
    "chapterId": "ch01",
    "slotInChapter": 7,
    "title": "Breathing Room",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "11111101",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x2",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_2x1",
        "RECT_2x1",
        "RECT_1x3",
        "RECT_2x3",
        "RECT_2x3",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_2x2",
        "RECT_2x1",
        "CORNER_BR",
        "L4_C",
        "CORNER_TR"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 4
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 4 lines (rows and columns both count).",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch01-l08",
    "levelNumber": 8,
    "chapterId": "ch01",
    "slotInChapter": 8,
    "title": "Loose Gravel",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000010",
        "01010010",
        "00000001",
        "00000101",
        "00000000",
        "01000000",
        "00100010",
        "00001011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_5x1",
        "T4_RIGHT",
        "L4_C",
        "CORNER_TL",
        "T4_LEFT",
        "L4_C",
        "RECT_1x1",
        "T4_DOWN",
        "L4_C",
        "RECT_3x1",
        "CORNER_BR",
        "RECT_1x4",
        "CORNER_BR",
        "RECT_2x1",
        "T4_UP",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_2x2",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_2x2",
        "RECT_1x2",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 6
    },
    "limits": {
      "maxPieces": 22,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 22
        },
        {
          "stars": 2,
          "threshold": 19
        },
        {
          "stars": 3,
          "threshold": 17
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 6 lines (rows and columns both count).",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch01-l09",
    "levelNumber": 9,
    "chapterId": "ch01",
    "slotInChapter": 9,
    "title": "Edge Cases",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11101111",
        "01110110",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "11110111",
        "11010111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_V",
        "RECT_3x1",
        "RECT_3x2",
        "PLUS5",
        "L4_A",
        "RECT_1x4",
        "RECT_1x1",
        "S4_V",
        "L4_A",
        "L4_C",
        "L4_C",
        "T4_DOWN",
        "T4_LEFT",
        "RECT_2x2",
        "RECT_2x1",
        "T4_RIGHT",
        "RECT_1x1",
        "RECT_1x4",
        "RECT_1x2",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 7
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 18
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 14
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 7 lines (rows and columns both count).",
      "tipText": "Weight on two edges, one open lane."
    }
  },
  {
    "id": "ch01-l10",
    "levelNumber": 10,
    "chapterId": "ch01",
    "slotInChapter": 10,
    "title": "Mosaic",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000011",
        "00000011",
        "00000000",
        "00000110",
        "01100110",
        "11100000",
        "11000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "S4_V",
        "T4_UP",
        "RECT_1x2",
        "T4_LEFT",
        "PLUS5",
        "CORNER_TL",
        "L4_A",
        "L4_B",
        "CORNER_TR",
        "RECT_1x1",
        "T4_DOWN",
        "PLUS5",
        "RECT_5x1",
        "RECT_5x1",
        "RECT_1x1",
        "CORNER_TR",
        "RECT_4x1",
        "RECT_2x2",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_1x3",
        "CORNER_BL",
        "RECT_1x2",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 7
    },
    "limits": {
      "maxPieces": 23,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 23
        },
        {
          "stars": 2,
          "threshold": 20
        },
        {
          "stars": 3,
          "threshold": 18
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 7 lines (rows and columns both count).",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch01-l11",
    "levelNumber": 11,
    "chapterId": "ch01",
    "slotInChapter": 11,
    "title": "Low Ceiling",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "11011111",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "11111101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x2",
        "RECT_3x3",
        "L4_A",
        "RECT_3x2",
        "RECT_2x2",
        "Z4_H",
        "T4_LEFT",
        "RECT_1x4",
        "RECT_4x1",
        "RECT_1x1",
        "T4_RIGHT",
        "L4_C",
        "L4_B",
        "RECT_1x4",
        "S4_V",
        "T4_LEFT",
        "RECT_2x3",
        "RECT_3x2",
        "T4_LEFT",
        "RECT_2x2",
        "RECT_2x1",
        "RECT_1x4",
        "PLUS5",
        "RECT_1x3"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 8
    },
    "limits": {
      "maxPieces": 22,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 22
        },
        {
          "stars": 2,
          "threshold": 19
        },
        {
          "stars": 3,
          "threshold": 17
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 8 lines (rows and columns both count).",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch01-l12",
    "levelNumber": 12,
    "chapterId": "ch01",
    "slotInChapter": 12,
    "title": "Column Pressure",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10000010",
        "10000010",
        "10000010",
        "10000010",
        "10000010",
        "10000000",
        "00000010",
        "10000010"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x1",
        "L4_D",
        "L4_C",
        "RECT_2x3",
        "CORNER_TR",
        "CORNER_TL",
        "RECT_3x3",
        "RECT_1x2",
        "RECT_2x2",
        "T4_LEFT",
        "L4_C",
        "RECT_1x3",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_1x3",
        "CORNER_BL",
        "T4_UP",
        "RECT_3x2",
        "RECT_1x5",
        "RECT_1x2",
        "CORNER_BL",
        "CORNER_TL",
        "RECT_2x3",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 8
    },
    "limits": {
      "maxPieces": 22,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 22
        },
        {
          "stars": 2,
          "threshold": 19
        },
        {
          "stars": 3,
          "threshold": 17
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 8 lines (rows and columns both count).",
      "tipText": "Column pressure, the mirror of bandedRows."
    }
  },
  {
    "id": "ch01-l13",
    "levelNumber": 13,
    "chapterId": "ch01",
    "slotInChapter": 13,
    "title": "Twin Towers",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "11110000",
        "11110000",
        "11110000",
        "11110000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x5",
        "RECT_1x1",
        "RECT_2x2",
        "S4_H",
        "RECT_1x4",
        "RECT_3x2",
        "L4_C",
        "RECT_1x4",
        "RECT_1x5",
        "RECT_2x3",
        "L4_B",
        "RECT_3x2",
        "L4_A",
        "RECT_2x1",
        "RECT_2x1",
        "Z4_H",
        "CORNER_BL",
        "CORNER_TL",
        "Z4_V",
        "Z4_H",
        "RECT_3x1",
        "RECT_2x1",
        "CORNER_BL",
        "RECT_1x2",
        "RECT_1x2",
        "RECT_1x2",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 9
    },
    "limits": {
      "maxPieces": 27,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 27
        },
        {
          "stars": 2,
          "threshold": 23
        },
        {
          "stars": 3,
          "threshold": 21
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 9 lines (rows and columns both count).",
      "tipText": "Two towers from the floor."
    }
  },
  {
    "id": "ch01-l14",
    "levelNumber": 14,
    "chapterId": "ch01",
    "slotInChapter": 14,
    "title": "Second Wind",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000011",
        "10000001",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "10000001",
        "11000011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x1",
        "RECT_2x3",
        "RECT_4x1",
        "T4_UP",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_1x3",
        "CORNER_BL",
        "CORNER_TR",
        "RECT_1x3",
        "CORNER_BL",
        "CORNER_BR",
        "RECT_2x2",
        "RECT_2x3",
        "RECT_1x4",
        "L4_A",
        "RECT_1x3",
        "RECT_2x2",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_3x2",
        "RECT_4x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 6
    },
    "limits": {
      "maxPieces": 22,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 22
        },
        {
          "stars": 2,
          "threshold": 19
        },
        {
          "stars": 3,
          "threshold": 17
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 6 lines (rows and columns both count).",
      "tipText": "Corner mass; reduced where big pieces can start."
    }
  },
  {
    "id": "ch01-l15",
    "levelNumber": 15,
    "chapterId": "ch01",
    "slotInChapter": 15,
    "title": "Islands",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00011000",
        "00011000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00011100",
        "00011100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_RIGHT",
        "L4_D",
        "L4_A",
        "RECT_3x2",
        "L4_D",
        "RECT_3x3",
        "RECT_1x4",
        "PLUS5",
        "CORNER_TR",
        "S4_V",
        "T4_UP",
        "RECT_1x1",
        "T4_RIGHT",
        "RECT_3x3",
        "L4_A",
        "L4_C",
        "L4_B",
        "T4_RIGHT",
        "RECT_4x1",
        "CORNER_BL",
        "RECT_1x2",
        "Z4_V",
        "RECT_1x3",
        "RECT_1x4",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_1x2",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 9
    },
    "limits": {
      "maxPieces": 26,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 26
        },
        {
          "stars": 2,
          "threshold": 22
        },
        {
          "stars": 3,
          "threshold": 20
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 9 lines (rows and columns both count).",
      "tipText": "Separated islands that must be bridged."
    }
  },
  {
    "id": "ch01-l16",
    "levelNumber": 16,
    "chapterId": "ch01",
    "slotInChapter": 16,
    "title": "Blunt Force",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_C",
        "T4_DOWN",
        "CORNER_TR",
        "L4_B",
        "PLUS5",
        "L4_D",
        "RECT_4x1",
        "T4_DOWN",
        "S4_H",
        "L4_D",
        "PLUS5",
        "RECT_1x5",
        "CORNER_BR",
        "RECT_2x3",
        "RECT_5x1",
        "L4_D",
        "S4_V",
        "L4_C",
        "T4_RIGHT",
        "RECT_2x1",
        "RECT_3x2",
        "RECT_3x1",
        "L4_D",
        "L4_A",
        "RECT_5x1",
        "RECT_1x2",
        "RECT_1x3",
        "CORNER_TL",
        "RECT_2x1",
        "Z4_H",
        "RECT_1x3",
        "RECT_2x2",
        "CORNER_TL",
        "S4_H",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 10
    },
    "limits": {
      "maxPieces": 33,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 33
        },
        {
          "stars": 2,
          "threshold": 27
        },
        {
          "stars": 3,
          "threshold": 25
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 10 lines (rows and columns both count).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch01-l17",
    "levelNumber": 17,
    "chapterId": "ch01",
    "slotInChapter": 17,
    "title": "Checkerboard",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10001000",
        "01010101",
        "00001000",
        "01010101",
        "10101000",
        "00000101",
        "00101010",
        "01010001"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x4",
        "PLUS5",
        "T4_RIGHT",
        "CORNER_BR",
        "RECT_2x2",
        "PLUS5",
        "CORNER_BR",
        "RECT_3x1",
        "S4_V",
        "RECT_2x2",
        "L4_B",
        "RECT_2x1",
        "RECT_1x5",
        "CORNER_TL",
        "RECT_4x1",
        "RECT_1x1",
        "Z4_V",
        "L4_C",
        "RECT_4x1",
        "RECT_1x2",
        "RECT_5x1",
        "RECT_1x1",
        "RECT_3x1",
        "L4_A",
        "RECT_1x4",
        "RECT_1x1",
        "CORNER_BR",
        "RECT_1x3",
        "CORNER_TR",
        "CORNER_TR",
        "S4_H",
        "RECT_1x3"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 10
    },
    "limits": {
      "maxPieces": 30,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 30
        },
        {
          "stars": 2,
          "threshold": 25
        },
        {
          "stars": 3,
          "threshold": 23
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 10 lines (rows and columns both count).",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch01-l18",
    "levelNumber": 18,
    "chapterId": "ch01",
    "slotInChapter": 18,
    "title": "Trial by Line",
    "role": "skillCheck",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00001111",
        "00000000",
        "00000000",
        "10111000",
        "11100000",
        "00100000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_C",
        "RECT_3x2",
        "CORNER_BL",
        "RECT_3x3",
        "RECT_1x5",
        "Z4_V",
        "Z4_V",
        "S4_H",
        "RECT_1x5",
        "RECT_3x1",
        "RECT_1x3",
        "L4_B",
        "L4_A",
        "RECT_1x4",
        "RECT_1x2",
        "T4_DOWN",
        "RECT_1x1",
        "Z4_V",
        "RECT_1x5",
        "Z4_H",
        "Z4_V",
        "RECT_2x1",
        "RECT_2x1",
        "T4_RIGHT",
        "CORNER_TR",
        "CORNER_BR",
        "RECT_1x4",
        "RECT_2x1",
        "RECT_5x1",
        "RECT_2x1",
        "RECT_5x1",
        "RECT_1x1",
        "T4_RIGHT",
        "RECT_1x2",
        "RECT_5x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 11
    },
    "limits": {
      "maxPieces": 33,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 33
        },
        {
          "stars": 2,
          "threshold": 27
        },
        {
          "stars": 3,
          "threshold": 25
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 11 lines (rows and columns both count).",
      "tipText": "Organic blobs that create concave holes."
    }
  },
  {
    "id": "ch01-l19",
    "levelNumber": 19,
    "chapterId": "ch01",
    "slotInChapter": 19,
    "title": "The Gauntlet",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10111100",
        "01111100",
        "01100001",
        "11101010",
        "00111011",
        "00011111",
        "11011110",
        "01011010"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_H",
        "L4_B",
        "S4_H",
        "RECT_1x3",
        "RECT_1x2",
        "T4_DOWN",
        "CORNER_TL",
        "CORNER_BL",
        "RECT_2x2",
        "RECT_2x2",
        "RECT_1x3",
        "RECT_2x1",
        "T4_LEFT",
        "Z4_V",
        "T4_LEFT",
        "CORNER_TL",
        "S4_V",
        "RECT_1x4",
        "RECT_3x3",
        "RECT_1x1",
        "RECT_1x4",
        "T4_UP",
        "RECT_1x1",
        "RECT_2x2",
        "RECT_1x2",
        "RECT_4x1",
        "RECT_3x1",
        "RECT_1x5",
        "L4_A",
        "RECT_1x1",
        "CORNER_BL",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 12
    },
    "limits": {
      "maxPieces": 30,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 30
        },
        {
          "stars": 2,
          "threshold": 25
        },
        {
          "stars": 3,
          "threshold": 23
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 12 lines (rows and columns both count).",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch01-l20",
    "levelNumber": 20,
    "chapterId": "ch01",
    "slotInChapter": 20,
    "title": "Dawn Breaker",
    "role": "boss",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11011111",
        "11110101",
        "11000010",
        "11000011",
        "11000011",
        "01000011",
        "11110111",
        "10111011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_5x1",
        "L4_C",
        "CORNER_BL",
        "RECT_1x1",
        "T4_RIGHT",
        "RECT_3x2",
        "RECT_4x1",
        "RECT_1x3",
        "RECT_1x3",
        "RECT_1x3",
        "L4_C",
        "RECT_1x3",
        "RECT_1x5",
        "RECT_1x1",
        "S4_V",
        "S4_H",
        "RECT_2x3",
        "L4_C",
        "L4_C",
        "T4_LEFT",
        "T4_LEFT",
        "CORNER_TL",
        "S4_H",
        "RECT_3x1",
        "CORNER_BL",
        "T4_LEFT",
        "CORNER_BR",
        "T4_LEFT",
        "RECT_1x3",
        "PLUS5",
        "RECT_1x2",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 14
    },
    "limits": {
      "maxPieces": 30,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 30
        },
        {
          "stars": 2,
          "threshold": 25
        },
        {
          "stars": 3,
          "threshold": 23
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 14 lines (rows and columns both count).",
      "tipText": "Border ring with a hard-to-use interior."
    }
  },
  {
    "id": "ch02-l01",
    "levelNumber": 21,
    "chapterId": "ch02",
    "slotInChapter": 1,
    "title": "Horizontal Only",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00010000",
        "00010000",
        "00010000",
        "00010000",
        "00010000",
        "00000000",
        "00010000",
        "00010000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TL",
        "RECT_2x2",
        "RECT_1x3",
        "CORNER_TR",
        "PLUS5",
        "L4_A",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x1",
        "L4_A",
        "RECT_1x1",
        "RECT_1x3",
        "L4_D",
        "RECT_1x5",
        "RECT_2x1",
        "RECT_3x1",
        "RECT_1x1",
        "L4_B",
        "RECT_3x2",
        "RECT_1x2",
        "CORNER_TR",
        "CORNER_BR",
        "CORNER_BR",
        "RECT_1x1",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 2
    },
    "limits": {
      "maxPieces": 23,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 23
        },
        {
          "stars": 2,
          "threshold": 20
        },
        {
          "stars": 3,
          "threshold": 18
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2 full rows. Columns do not count.",
      "tipText": "Column pressure, the mirror of bandedRows."
    }
  },
  {
    "id": "ch02-l02",
    "levelNumber": 22,
    "chapterId": "ch02",
    "slotInChapter": 2,
    "title": "Vertical Only",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111101",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "T4_LEFT",
        "RECT_3x1",
        "RECT_1x1",
        "CORNER_BL",
        "L4_D",
        "RECT_1x1",
        "PLUS5",
        "CORNER_TL",
        "L4_B",
        "RECT_1x2",
        "RECT_1x3",
        "CORNER_BL",
        "CORNER_TL",
        "L4_C",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "CLEAR_COLS",
      "target": 2
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 12
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2 full columns. Rows do not count.",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch02-l03",
    "levelNumber": 23,
    "chapterId": "ch02",
    "slotInChapter": 3,
    "title": "Flat Pack",
    "role": "introduction",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "RECT_4x1",
        "RECT_3x2",
        "T4_DOWN",
        "Z4_V",
        "RECT_2x3",
        "CORNER_TR",
        "S4_V",
        "CORNER_TR",
        "S4_V",
        "RECT_2x1",
        "RECT_1x4",
        "RECT_3x1",
        "CORNER_BL",
        "T4_RIGHT"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 3
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 3 full rows. Columns do not count.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch02-l04",
    "levelNumber": 24,
    "chapterId": "ch02",
    "slotInChapter": 4,
    "title": "Pillars",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01001100",
        "01001100",
        "01001100",
        "01001100",
        "01001100",
        "01001100",
        "00000000",
        "01001100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x3",
        "RECT_3x3",
        "PLUS5",
        "CORNER_TL",
        "RECT_5x1",
        "PLUS5",
        "RECT_3x3",
        "T4_LEFT",
        "RECT_1x2",
        "RECT_3x1",
        "L4_A",
        "T4_LEFT",
        "RECT_1x4",
        "T4_RIGHT",
        "CORNER_TL",
        "L4_C",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_3x1",
        "CORNER_TR",
        "RECT_4x1",
        "RECT_1x2",
        "L4_C",
        "RECT_1x1",
        "CORNER_TR"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 4
    },
    "limits": {
      "maxPieces": 23,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 23
        },
        {
          "stars": 2,
          "threshold": 20
        },
        {
          "stars": 3,
          "threshold": 18
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 4 full rows. Columns do not count.",
      "tipText": "Vertical pillars that reward vertical fillers."
    }
  },
  {
    "id": "ch02-l05",
    "levelNumber": 25,
    "chapterId": "ch02",
    "slotInChapter": 5,
    "title": "Column Lock",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01010001",
        "01010001",
        "01010001",
        "00000000",
        "01010001",
        "01010001",
        "01010001",
        "01010001"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_C",
        "L4_D",
        "PLUS5",
        "S4_H",
        "T4_RIGHT",
        "RECT_3x1",
        "S4_H",
        "T4_RIGHT",
        "T4_LEFT",
        "T4_UP",
        "RECT_1x2",
        "T4_RIGHT",
        "RECT_2x1",
        "L4_B"
      ]
    },
    "objective": {
      "type": "CLEAR_COLS",
      "target": 4
    },
    "limits": {
      "maxPieces": 12,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 12
        },
        {
          "stars": 2,
          "threshold": 10
        },
        {
          "stars": 3,
          "threshold": 9
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 4 full columns. Rows do not count.",
      "tipText": "Vertical pillars that reward vertical fillers."
    }
  },
  {
    "id": "ch02-l06",
    "levelNumber": 26,
    "chapterId": "ch02",
    "slotInChapter": 6,
    "title": "Wide Load",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11110111",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "11111110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "RECT_3x3",
        "PLUS5",
        "RECT_1x4",
        "RECT_1x4",
        "Z4_H",
        "RECT_1x4",
        "RECT_1x5",
        "CORNER_TR",
        "RECT_3x2",
        "T4_DOWN",
        "RECT_5x1",
        "L4_C",
        "RECT_5x1",
        "T4_UP",
        "RECT_1x5",
        "RECT_3x1",
        "RECT_3x3",
        "RECT_1x1",
        "RECT_2x1",
        "S4_H"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 5
    },
    "limits": {
      "maxPieces": 19,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 19
        },
        {
          "stars": 2,
          "threshold": 17
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 5 full rows. Columns do not count.",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch02-l07",
    "levelNumber": 27,
    "chapterId": "ch02",
    "slotInChapter": 7,
    "title": "Recovery Row",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x3",
        "RECT_3x1",
        "RECT_1x4",
        "T4_RIGHT",
        "S4_H",
        "RECT_2x2",
        "RECT_1x4",
        "T4_UP",
        "RECT_1x2",
        "L4_D",
        "L4_D",
        "CORNER_TR",
        "L4_B",
        "RECT_2x2",
        "RECT_2x1",
        "RECT_5x1",
        "CORNER_BL",
        "CORNER_TL",
        "L4_C",
        "RECT_1x5",
        "L4_A",
        "Z4_V",
        "Z4_H",
        "RECT_1x1",
        "T4_LEFT",
        "RECT_1x1",
        "L4_C"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 3
    },
    "limits": {
      "maxPieces": 25,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 25
        },
        {
          "stars": 2,
          "threshold": 21
        },
        {
          "stars": 3,
          "threshold": 19
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 3 full rows. Columns do not count.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch02-l08",
    "levelNumber": 28,
    "chapterId": "ch02",
    "slotInChapter": 8,
    "title": "Shafts",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "11111100",
        "00000000",
        "00000000",
        "11010111",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_H",
        "RECT_3x3",
        "T4_DOWN",
        "L4_A",
        "Z4_V",
        "RECT_1x5",
        "CORNER_BR",
        "T4_DOWN",
        "RECT_1x3",
        "T4_RIGHT",
        "T4_DOWN",
        "L4_A",
        "L4_C",
        "RECT_1x1",
        "L4_D",
        "S4_V",
        "S4_V",
        "L4_D",
        "L4_A",
        "RECT_2x1",
        "S4_H",
        "CORNER_TR",
        "RECT_1x4",
        "L4_D",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_3x2"
      ]
    },
    "objective": {
      "type": "CLEAR_COLS",
      "target": 5
    },
    "limits": {
      "maxPieces": 25,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 25
        },
        {
          "stars": 2,
          "threshold": 21
        },
        {
          "stars": 3,
          "threshold": 19
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 5 full columns. Rows do not count.",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch02-l09",
    "levelNumber": 29,
    "chapterId": "ch02",
    "slotInChapter": 9,
    "title": "Stacked Deck",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "11111100",
        "11111100",
        "11111100",
        "11111100",
        "11111100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_V",
        "T4_UP",
        "T4_DOWN",
        "Z4_V",
        "S4_V",
        "T4_RIGHT",
        "Z4_V",
        "L4_C",
        "S4_V",
        "T4_LEFT",
        "L4_D",
        "RECT_4x1",
        "RECT_1x2",
        "RECT_5x1",
        "RECT_2x3",
        "RECT_2x1",
        "CORNER_BL",
        "T4_DOWN"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 6
    },
    "limits": {
      "maxPieces": 16,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 6 full rows. Columns do not count.",
      "tipText": "Two towers from the floor."
    }
  },
  {
    "id": "ch02-l10",
    "levelNumber": 30,
    "chapterId": "ch02",
    "slotInChapter": 10,
    "title": "Uprights",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "11111000",
        "11111000",
        "11111000",
        "11111000",
        "11111000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_5x1",
        "RECT_1x4",
        "Z4_V",
        "L4_C",
        "T4_RIGHT",
        "T4_LEFT",
        "RECT_3x3",
        "RECT_1x5",
        "PLUS5",
        "T4_DOWN",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_2x3",
        "L4_A",
        "RECT_4x1"
      ]
    },
    "objective": {
      "type": "CLEAR_COLS",
      "target": 6
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 6 full columns. Rows do not count.",
      "tipText": "Two towers from the floor."
    }
  },
  {
    "id": "ch02-l11",
    "levelNumber": 31,
    "chapterId": "ch02",
    "slotInChapter": 11,
    "title": "Grid Lock",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00010101",
        "10001010",
        "01000101",
        "10101000",
        "01010100",
        "00001010",
        "01010100",
        "10001010"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_LEFT",
        "L4_B",
        "RECT_1x2",
        "RECT_3x1",
        "RECT_1x3",
        "RECT_1x1",
        "L4_A",
        "CORNER_TL",
        "CORNER_BL",
        "CORNER_BR",
        "S4_H",
        "T4_RIGHT",
        "RECT_4x1",
        "CORNER_BR",
        "RECT_1x3",
        "CORNER_TR",
        "RECT_3x1",
        "RECT_4x1",
        "T4_DOWN",
        "S4_H",
        "S4_H",
        "RECT_2x1",
        "CORNER_TR",
        "RECT_3x2",
        "S4_V",
        "PLUS5",
        "L4_D",
        "T4_LEFT",
        "T4_LEFT",
        "S4_V",
        "RECT_1x4",
        "RECT_1x3",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_3x2",
        "RECT_2x1",
        "RECT_3x1",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_4x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 7
    },
    "limits": {
      "maxPieces": 39,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 39
        },
        {
          "stars": 2,
          "threshold": 33
        },
        {
          "stars": 3,
          "threshold": 30
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 7 full rows. Columns do not count.",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch02-l12",
    "levelNumber": 32,
    "chapterId": "ch02",
    "slotInChapter": 12,
    "title": "Picket Fence",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10101010",
        "00000001",
        "10001010",
        "01000101",
        "10100010",
        "01010101",
        "10101010",
        "01010101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_D",
        "S4_V",
        "RECT_3x1",
        "CORNER_BR",
        "RECT_1x1",
        "CORNER_TR",
        "CORNER_TR",
        "RECT_1x1",
        "L4_D",
        "PLUS5",
        "T4_LEFT",
        "T4_UP",
        "T4_LEFT",
        "PLUS5",
        "RECT_2x1",
        "RECT_3x2",
        "RECT_1x1",
        "CORNER_TL",
        "CORNER_TR",
        "RECT_1x1",
        "L4_C",
        "CORNER_BL",
        "RECT_5x1",
        "T4_LEFT",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_2x1",
        "T4_LEFT"
      ]
    },
    "objective": {
      "type": "CLEAR_COLS",
      "target": 7
    },
    "limits": {
      "maxPieces": 26,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 26
        },
        {
          "stars": 2,
          "threshold": 22
        },
        {
          "stars": 3,
          "threshold": 20
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 7 full columns. Rows do not count.",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch02-l13",
    "levelNumber": 33,
    "chapterId": "ch02",
    "slotInChapter": 13,
    "title": "Long Bar",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11011111",
        "11011101",
        "01000011",
        "11000011",
        "11000011",
        "11000011",
        "11110111",
        "10111110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_DOWN",
        "RECT_1x4",
        "CORNER_BL",
        "RECT_2x2",
        "S4_H",
        "S4_H",
        "CORNER_TL",
        "PLUS5",
        "T4_DOWN",
        "RECT_1x1",
        "T4_LEFT",
        "T4_DOWN",
        "RECT_5x1",
        "CORNER_TL",
        "T4_RIGHT",
        "RECT_1x2",
        "PLUS5",
        "L4_A",
        "L4_C",
        "S4_V",
        "RECT_2x1",
        "RECT_2x1",
        "RECT_2x1",
        "CORNER_BR",
        "RECT_3x1",
        "RECT_1x4",
        "RECT_5x1",
        "RECT_4x1",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 8
    },
    "limits": {
      "maxPieces": 27,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 27
        },
        {
          "stars": 2,
          "threshold": 23
        },
        {
          "stars": 3,
          "threshold": 21
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 8 full rows. Columns do not count.",
      "tipText": "Border ring with a hard-to-use interior."
    }
  },
  {
    "id": "ch02-l14",
    "levelNumber": 34,
    "chapterId": "ch02",
    "slotInChapter": 14,
    "title": "Breathe",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TR",
        "RECT_1x2",
        "RECT_3x1",
        "RECT_1x2",
        "RECT_5x1",
        "RECT_2x1",
        "RECT_1x3",
        "RECT_2x1",
        "L4_B",
        "RECT_2x3",
        "RECT_3x1",
        "RECT_1x4",
        "Z4_H",
        "RECT_4x1",
        "CORNER_BR",
        "RECT_1x3",
        "RECT_1x2",
        "S4_V",
        "RECT_2x2",
        "T4_DOWN",
        "RECT_2x1",
        "RECT_2x1",
        "RECT_5x1",
        "RECT_3x1",
        "RECT_1x2",
        "RECT_2x1",
        "CORNER_BR",
        "RECT_1x3",
        "RECT_2x2",
        "RECT_1x4",
        "RECT_2x1",
        "RECT_1x1",
        "L4_D",
        "RECT_1x1",
        "CORNER_BR",
        "RECT_2x3",
        "RECT_1x1",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "CLEAR_COLS",
      "target": 5
    },
    "limits": {
      "maxPieces": 36,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 36
        },
        {
          "stars": 2,
          "threshold": 31
        },
        {
          "stars": 3,
          "threshold": 28
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 5 full columns. Rows do not count.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch02-l15",
    "levelNumber": 35,
    "chapterId": "ch02",
    "slotInChapter": 15,
    "title": "Crosshairs",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "01111110",
        "01000010",
        "01000010",
        "01000010",
        "01000010",
        "01111110",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_DOWN",
        "T4_LEFT",
        "T4_RIGHT",
        "L4_B",
        "CORNER_BR",
        "RECT_1x2",
        "L4_A",
        "RECT_1x4",
        "RECT_2x2",
        "CORNER_BL",
        "RECT_3x1",
        "RECT_2x1",
        "RECT_1x3",
        "RECT_1x4",
        "RECT_3x1",
        "CORNER_BL",
        "RECT_2x2",
        "RECT_1x5",
        "RECT_1x5",
        "T4_DOWN",
        "RECT_2x1",
        "RECT_1x1",
        "CORNER_TR",
        "L4_D",
        "T4_DOWN",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_2x1",
        "RECT_1x2",
        "Z4_V",
        "RECT_1x5",
        "CORNER_BL",
        "L4_C",
        "T4_LEFT",
        "RECT_2x1",
        "RECT_2x3",
        "RECT_2x1",
        "RECT_1x5",
        "RECT_3x1",
        "RECT_2x3",
        "CORNER_BL",
        "Z4_V",
        "RECT_1x2",
        "CORNER_BL",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 9
    },
    "limits": {
      "maxPieces": 43,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 43
        },
        {
          "stars": 2,
          "threshold": 36
        },
        {
          "stars": 3,
          "threshold": 33
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 9 full rows. Columns do not count.",
      "tipText": "Inner ring with an inviting but unreachable core."
    }
  },
  {
    "id": "ch02-l16",
    "levelNumber": 36,
    "chapterId": "ch02",
    "slotInChapter": 16,
    "title": "Monolith",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111000",
        "01001101",
        "01111011",
        "01011111",
        "01100011",
        "00100110",
        "00011100",
        "10111110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x1",
        "L4_A",
        "T4_RIGHT",
        "CORNER_TL",
        "PLUS5",
        "S4_H",
        "T4_UP",
        "T4_LEFT",
        "RECT_1x2",
        "RECT_3x3",
        "L4_B",
        "T4_DOWN",
        "L4_D",
        "T4_LEFT",
        "L4_A",
        "RECT_3x1",
        "RECT_1x4",
        "CORNER_BR",
        "RECT_1x3",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "CLEAR_COLS",
      "target": 9
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 18
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 14
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 9 full columns. Rows do not count.",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch02-l17",
    "levelNumber": 37,
    "chapterId": "ch02",
    "slotInChapter": 17,
    "title": "Shear Line",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000110",
        "10001100",
        "00011000",
        "00110001",
        "01100011",
        "11000110",
        "10001100",
        "00011000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_BR",
        "T4_LEFT",
        "RECT_3x1",
        "CORNER_TL",
        "RECT_2x2",
        "L4_B",
        "T4_LEFT",
        "S4_H",
        "CORNER_TR",
        "L4_B",
        "RECT_2x2",
        "RECT_1x4",
        "CORNER_BR",
        "RECT_1x2",
        "T4_LEFT",
        "RECT_1x2",
        "Z4_H",
        "RECT_1x4",
        "RECT_1x1",
        "T4_RIGHT",
        "RECT_4x1",
        "RECT_1x2",
        "RECT_2x1",
        "T4_UP",
        "CORNER_BL",
        "CORNER_TR",
        "RECT_3x1",
        "L4_C",
        "Z4_V",
        "PLUS5",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_2x1",
        "CORNER_BR",
        "CORNER_TR",
        "S4_V",
        "CORNER_BL",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_1x3",
        "RECT_1x1",
        "T4_UP",
        "RECT_4x1",
        "CORNER_BR",
        "RECT_1x1",
        "RECT_2x2",
        "RECT_2x3",
        "RECT_2x2",
        "RECT_2x3",
        "RECT_2x2",
        "CORNER_BL"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 10
    },
    "limits": {
      "maxPieces": 51,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 51
        },
        {
          "stars": 2,
          "threshold": 43
        },
        {
          "stars": 3,
          "threshold": 39
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 10 full rows. Columns do not count.",
      "tipText": "Diagonal mass; the worst fit for axis-aligned pieces."
    }
  },
  {
    "id": "ch02-l18",
    "levelNumber": 38,
    "chapterId": "ch02",
    "slotInChapter": 18,
    "title": "Axis Trial",
    "role": "skillCheck",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00001110",
        "00001110",
        "00001110",
        "00011100",
        "00011100",
        "00011100",
        "00011110",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TL",
        "S4_V",
        "CORNER_TL",
        "RECT_2x2",
        "RECT_1x2",
        "Z4_V",
        "RECT_1x5",
        "RECT_3x1",
        "S4_H",
        "RECT_1x4",
        "T4_DOWN",
        "RECT_1x1",
        "L4_C",
        "T4_RIGHT",
        "T4_UP",
        "RECT_1x2",
        "RECT_5x1",
        "T4_LEFT",
        "Z4_H",
        "RECT_4x1",
        "CORNER_BL",
        "L4_D",
        "RECT_3x3",
        "T4_DOWN",
        "CORNER_BL",
        "T4_DOWN",
        "RECT_2x1",
        "RECT_2x1",
        "CORNER_BR",
        "RECT_1x3",
        "RECT_3x2",
        "L4_C",
        "RECT_3x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "CLEAR_COLS",
      "target": 10
    },
    "limits": {
      "maxPieces": 34,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 34
        },
        {
          "stars": 2,
          "threshold": 29
        },
        {
          "stars": 3,
          "threshold": 26
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 10 full columns. Rows do not count.",
      "tipText": "Symmetrical quadrant blocks, reads as deliberate design."
    }
  },
  {
    "id": "ch02-l19",
    "levelNumber": 39,
    "chapterId": "ch02",
    "slotInChapter": 19,
    "title": "The Press",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11011010",
        "01111111",
        "00010101",
        "01101101",
        "00001010",
        "11111110",
        "10111001",
        "01111100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_BR",
        "T4_RIGHT",
        "RECT_1x1",
        "RECT_4x1",
        "CORNER_BL",
        "RECT_3x1",
        "RECT_1x2",
        "T4_LEFT",
        "T4_RIGHT",
        "L4_A",
        "L4_C",
        "RECT_1x1",
        "RECT_5x1",
        "L4_B",
        "T4_RIGHT",
        "CORNER_BL",
        "Z4_V",
        "S4_H",
        "CORNER_BR",
        "RECT_1x1",
        "PLUS5",
        "T4_LEFT",
        "RECT_4x1",
        "RECT_2x1",
        "RECT_2x3",
        "T4_DOWN",
        "CORNER_BL",
        "CORNER_TR",
        "RECT_3x1",
        "T4_DOWN",
        "RECT_4x1",
        "T4_LEFT",
        "RECT_1x4",
        "RECT_2x2",
        "CORNER_BL",
        "RECT_5x1",
        "RECT_2x3",
        "RECT_3x1",
        "RECT_3x1",
        "CORNER_TR",
        "RECT_1x1",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 11
    },
    "limits": {
      "maxPieces": 40,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 40
        },
        {
          "stars": 2,
          "threshold": 34
        },
        {
          "stars": 3,
          "threshold": 31
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 11 full rows. Columns do not count.",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch02-l20",
    "levelNumber": 40,
    "chapterId": "ch02",
    "slotInChapter": 20,
    "title": "Tectonic",
    "role": "boss",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00101010",
        "00101010",
        "00000010",
        "00001010",
        "00100010",
        "00101010",
        "00101000",
        "00101000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_4x1",
        "RECT_1x2",
        "RECT_3x2",
        "T4_UP",
        "Z4_V",
        "Z4_V",
        "RECT_1x4",
        "CORNER_TL",
        "RECT_1x3",
        "RECT_4x1",
        "RECT_3x1",
        "RECT_1x1",
        "T4_LEFT",
        "CORNER_TR",
        "RECT_3x2",
        "CORNER_BL",
        "Z4_V",
        "CORNER_BR",
        "S4_V",
        "RECT_3x1",
        "T4_UP",
        "CORNER_BR",
        "RECT_1x5",
        "RECT_1x4",
        "RECT_1x1",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_1x2",
        "RECT_1x3",
        "L4_A",
        "PLUS5",
        "Z4_H",
        "RECT_3x3",
        "L4_A",
        "Z4_V",
        "CORNER_TL",
        "CORNER_TL",
        "CORNER_TL",
        "CORNER_TL",
        "RECT_2x2",
        "Z4_H",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_2x2",
        "S4_V",
        "RECT_1x2",
        "RECT_3x1",
        "RECT_1x1",
        "CORNER_TL",
        "RECT_2x2",
        "RECT_1x1",
        "RECT_2x2",
        "CORNER_BR",
        "CORNER_BR",
        "CORNER_BR",
        "RECT_3x1",
        "RECT_3x2",
        "RECT_4x1",
        "RECT_2x1",
        "T4_LEFT",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 13
    },
    "limits": {
      "maxPieces": 60,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 60
        },
        {
          "stars": 2,
          "threshold": 51
        },
        {
          "stars": 3,
          "threshold": 46
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 13 full rows. Columns do not count.",
      "tipText": "Column pressure, the mirror of bandedRows."
    }
  },
  {
    "id": "ch03-l01",
    "levelNumber": 41,
    "chapterId": "ch03",
    "slotInChapter": 1,
    "title": "Count to Three",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_RIGHT",
        "RECT_1x1",
        "L4_C",
        "RECT_1x4",
        "RECT_2x2",
        "L4_C",
        "CORNER_TL",
        "L4_D",
        "RECT_2x2",
        "CORNER_BR",
        "RECT_2x1",
        "RECT_2x3",
        "L4_D",
        "RECT_3x1",
        "RECT_1x3",
        "RECT_2x1",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 3
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 18
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 14
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 3 lines. Over-clearing fails the level.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch03-l02",
    "levelNumber": 42,
    "chapterId": "ch03",
    "slotInChapter": 2,
    "title": "Not One More",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_RIGHT",
        "CORNER_BR",
        "L4_C",
        "PLUS5",
        "L4_C",
        "T4_UP",
        "T4_LEFT",
        "CORNER_TR",
        "RECT_1x2",
        "RECT_1x1",
        "CORNER_BR",
        "S4_V",
        "CORNER_BL",
        "RECT_5x1",
        "RECT_1x1",
        "RECT_3x2",
        "RECT_3x2",
        "RECT_2x2",
        "RECT_2x2",
        "RECT_1x1",
        "T4_UP",
        "CORNER_BR",
        "T4_UP"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 4
    },
    "limits": {
      "maxPieces": 21,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 21
        },
        {
          "stars": 2,
          "threshold": 18
        },
        {
          "stars": 3,
          "threshold": 16
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 4 lines. Over-clearing fails the level.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch03-l03",
    "levelNumber": 43,
    "chapterId": "ch03",
    "slotInChapter": 3,
    "title": "Precision",
    "role": "introduction",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00001000",
        "00110010",
        "10000000",
        "01000000",
        "00000000",
        "00000010",
        "00000100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "RECT_2x3",
        "S4_V",
        "RECT_1x4",
        "RECT_2x3",
        "RECT_2x1",
        "CORNER_BR",
        "RECT_4x1",
        "T4_UP",
        "RECT_1x2",
        "T4_UP",
        "RECT_1x3",
        "CORNER_BL",
        "CORNER_BR",
        "RECT_4x1",
        "RECT_2x2"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 4
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 12
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 4 lines. Over-clearing fails the level.",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch03-l04",
    "levelNumber": 44,
    "chapterId": "ch03",
    "slotInChapter": 4,
    "title": "Hold the Line",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000011",
        "10000001",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "10000001",
        "11000011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x2",
        "CORNER_BL",
        "L4_A",
        "RECT_3x1",
        "T4_RIGHT",
        "RECT_2x1",
        "RECT_1x5",
        "RECT_2x1",
        "CORNER_TR",
        "RECT_1x4",
        "CORNER_TL",
        "T4_UP",
        "L4_A",
        "Z4_H",
        "S4_H",
        "CORNER_TR",
        "CORNER_TL",
        "T4_UP",
        "S4_H",
        "RECT_3x1",
        "CORNER_TL"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 5
    },
    "limits": {
      "maxPieces": 19,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 19
        },
        {
          "stars": 2,
          "threshold": 17
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 5 lines. Over-clearing fails the level.",
      "tipText": "Corner mass; reduced where big pieces can start."
    }
  },
  {
    "id": "ch03-l05",
    "levelNumber": 45,
    "chapterId": "ch03",
    "slotInChapter": 5,
    "title": "Five Exactly",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "11111101",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_BL",
        "RECT_2x1",
        "RECT_1x3",
        "CORNER_BL",
        "RECT_1x2",
        "RECT_2x2",
        "RECT_1x2",
        "CORNER_TL",
        "RECT_5x1",
        "PLUS5",
        "CORNER_TR",
        "CORNER_BR",
        "RECT_3x2",
        "CORNER_BL",
        "RECT_1x4",
        "CORNER_TL",
        "CORNER_TL",
        "RECT_3x2",
        "Z4_H",
        "RECT_2x1",
        "RECT_2x1",
        "S4_H",
        "RECT_2x2"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 5
    },
    "limits": {
      "maxPieces": 21,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 21
        },
        {
          "stars": 2,
          "threshold": 18
        },
        {
          "stars": 3,
          "threshold": 16
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 5 lines. Over-clearing fails the level.",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch03-l06",
    "levelNumber": 46,
    "chapterId": "ch03",
    "slotInChapter": 6,
    "title": "Careful Now",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000110",
        "00000110",
        "00000001",
        "00000001",
        "00001100",
        "00001100",
        "00000000",
        "01100000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "CORNER_BL",
        "S4_H",
        "S4_H",
        "T4_UP",
        "Z4_V",
        "L4_D",
        "CORNER_BL",
        "S4_V",
        "RECT_2x2",
        "RECT_4x1",
        "S4_H",
        "T4_UP",
        "RECT_4x1",
        "T4_UP",
        "RECT_1x2",
        "CORNER_BL",
        "CORNER_BL",
        "RECT_1x3",
        "CORNER_TL",
        "CORNER_BL",
        "S4_H",
        "RECT_2x3",
        "RECT_1x3",
        "RECT_1x5"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 6
    },
    "limits": {
      "maxPieces": 23,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 23
        },
        {
          "stars": 2,
          "threshold": 20
        },
        {
          "stars": 3,
          "threshold": 18
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 6 lines. Over-clearing fails the level.",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch03-l07",
    "levelNumber": 47,
    "chapterId": "ch03",
    "slotInChapter": 7,
    "title": "Unwind",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "10000100",
        "00000000",
        "10000001",
        "00000000",
        "00000000",
        "00001001",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x2",
        "RECT_1x2",
        "CORNER_BR",
        "RECT_1x4",
        "T4_RIGHT",
        "RECT_1x3",
        "L4_B",
        "CORNER_TR",
        "RECT_3x1",
        "CORNER_BL",
        "RECT_1x2",
        "RECT_1x3",
        "RECT_1x5",
        "RECT_1x1",
        "CORNER_TL",
        "S4_H",
        "RECT_5x1",
        "L4_A",
        "RECT_1x1",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_3x2",
        "Z4_V",
        "S4_H"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 4
    },
    "limits": {
      "maxPieces": 22,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 22
        },
        {
          "stars": 2,
          "threshold": 19
        },
        {
          "stars": 3,
          "threshold": 17
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 4 lines. Over-clearing fails the level.",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch03-l08",
    "levelNumber": 48,
    "chapterId": "ch03",
    "slotInChapter": 8,
    "title": "Six and Stop",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "01100000",
        "01110000",
        "00110000",
        "00000110",
        "00000110",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x2",
        "PLUS5",
        "RECT_3x3",
        "T4_UP",
        "RECT_2x1",
        "L4_D",
        "CORNER_TR",
        "RECT_2x1",
        "RECT_1x2",
        "T4_DOWN",
        "T4_LEFT",
        "RECT_1x3",
        "RECT_1x3",
        "CORNER_BR",
        "S4_H",
        "RECT_3x3",
        "RECT_4x1",
        "PLUS5",
        "Z4_H",
        "RECT_2x1",
        "RECT_1x1",
        "S4_H",
        "T4_LEFT"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 6
    },
    "limits": {
      "maxPieces": 21,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 21
        },
        {
          "stars": 2,
          "threshold": 18
        },
        {
          "stars": 3,
          "threshold": 16
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 6 lines. Over-clearing fails the level.",
      "tipText": "Separated islands that must be bridged."
    }
  },
  {
    "id": "ch03-l09",
    "levelNumber": 49,
    "chapterId": "ch03",
    "slotInChapter": 9,
    "title": "Surgical",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10001111",
        "01111111",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "11001010",
        "00111111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "RECT_5x1",
        "RECT_2x3",
        "RECT_1x2",
        "CORNER_TL",
        "T4_LEFT",
        "CORNER_TR",
        "RECT_4x1",
        "Z4_V",
        "RECT_1x1",
        "CORNER_TR",
        "RECT_1x2",
        "RECT_3x3",
        "RECT_1x2",
        "RECT_2x2",
        "L4_D",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_3x2",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 7
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 18
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 14
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 7 lines. Over-clearing fails the level.",
      "tipText": "Weight on two edges, one open lane."
    }
  },
  {
    "id": "ch03-l10",
    "levelNumber": 50,
    "chapterId": "ch03",
    "slotInChapter": 10,
    "title": "Tightrope",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10000100",
        "00001000",
        "00010000",
        "00100001",
        "01000010",
        "10000100",
        "00001000",
        "00010000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_C",
        "L4_C",
        "S4_H",
        "RECT_3x1",
        "PLUS5",
        "RECT_4x1",
        "RECT_2x1",
        "S4_V",
        "RECT_3x1",
        "CORNER_TL",
        "RECT_1x2",
        "CORNER_TR",
        "L4_C",
        "L4_B",
        "RECT_2x3",
        "CORNER_BL",
        "RECT_1x2",
        "L4_A",
        "T4_RIGHT",
        "Z4_H",
        "T4_DOWN",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_3x3",
        "L4_A",
        "RECT_1x2",
        "T4_DOWN",
        "T4_LEFT",
        "RECT_4x1"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 7
    },
    "limits": {
      "maxPieces": 27,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 27
        },
        {
          "stars": 2,
          "threshold": 23
        },
        {
          "stars": 3,
          "threshold": 21
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 7 lines. Over-clearing fails the level.",
      "tipText": "Diagonal mass; the worst fit for axis-aligned pieces."
    }
  },
  {
    "id": "ch03-l11",
    "levelNumber": 51,
    "chapterId": "ch03",
    "slotInChapter": 11,
    "title": "Seven Sharp",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00011001",
        "00010000",
        "00011101",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00011110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_B",
        "RECT_1x4",
        "RECT_2x2",
        "RECT_5x1",
        "RECT_1x4",
        "RECT_3x3",
        "CORNER_TL",
        "RECT_2x2",
        "CORNER_BR",
        "L4_B",
        "RECT_4x1",
        "Z4_V",
        "S4_V",
        "T4_DOWN",
        "T4_LEFT",
        "L4_A",
        "RECT_1x4",
        "RECT_4x1",
        "L4_B",
        "RECT_1x2",
        "RECT_5x1",
        "RECT_3x1",
        "RECT_1x2",
        "S4_H",
        "RECT_1x4",
        "RECT_1x2",
        "S4_V"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 7
    },
    "limits": {
      "maxPieces": 25,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 25
        },
        {
          "stars": 2,
          "threshold": 21
        },
        {
          "stars": 3,
          "threshold": 19
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 7 lines. Over-clearing fails the level.",
      "tipText": "Symmetrical quadrant blocks, reads as deliberate design."
    }
  },
  {
    "id": "ch03-l12",
    "levelNumber": 52,
    "chapterId": "ch03",
    "slotInChapter": 12,
    "title": "Keen Edge",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01111010",
        "10011010",
        "00000111",
        "11000110",
        "11000011",
        "01001011",
        "11010001",
        "10110001"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x1",
        "RECT_1x5",
        "RECT_2x1",
        "RECT_2x3",
        "T4_RIGHT",
        "L4_A",
        "PLUS5",
        "RECT_1x3",
        "RECT_3x1",
        "T4_LEFT",
        "CORNER_BR",
        "RECT_3x2",
        "RECT_4x1",
        "L4_B",
        "RECT_2x1",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_2x1",
        "RECT_1x2",
        "RECT_1x4",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_3x1",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 8
    },
    "limits": {
      "maxPieces": 22,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 22
        },
        {
          "stars": 2,
          "threshold": 19
        },
        {
          "stars": 3,
          "threshold": 17
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 8 lines. Over-clearing fails the level.",
      "tipText": "Dense shell with one comfortable landing zone."
    }
  },
  {
    "id": "ch03-l13",
    "levelNumber": 53,
    "chapterId": "ch03",
    "slotInChapter": 13,
    "title": "Steady Hand",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000011",
        "10000001",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "10000001",
        "11000011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "RECT_3x1",
        "CORNER_BL",
        "RECT_2x2",
        "RECT_3x1",
        "CORNER_BL",
        "CORNER_TR",
        "RECT_3x1",
        "RECT_1x5",
        "RECT_2x1",
        "RECT_1x5",
        "RECT_1x1",
        "Z4_V",
        "RECT_1x1",
        "RECT_2x1",
        "T4_LEFT",
        "RECT_1x1",
        "T4_RIGHT",
        "RECT_2x2",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_1x5",
        "CORNER_BL",
        "RECT_1x1",
        "L4_D",
        "L4_B",
        "RECT_1x1",
        "T4_UP"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 6
    },
    "limits": {
      "maxPieces": 26,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 26
        },
        {
          "stars": 2,
          "threshold": 22
        },
        {
          "stars": 3,
          "threshold": 20
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 6 lines. Over-clearing fails the level.",
      "tipText": "Corner mass; reduced where big pieces can start."
    }
  },
  {
    "id": "ch03-l14",
    "levelNumber": 54,
    "chapterId": "ch03",
    "slotInChapter": 14,
    "title": "Eight Count",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11101111",
        "10111110",
        "11000011",
        "11000011",
        "11000011",
        "11000011",
        "11110101",
        "01111111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_LEFT",
        "RECT_4x1",
        "RECT_1x4",
        "RECT_1x5",
        "RECT_4x1",
        "RECT_2x1",
        "L4_A",
        "RECT_2x1",
        "RECT_2x2",
        "CORNER_BR",
        "CORNER_TR",
        "RECT_1x3",
        "RECT_3x2",
        "PLUS5",
        "RECT_2x1",
        "RECT_2x1",
        "CORNER_BR",
        "RECT_3x2",
        "RECT_3x1",
        "CORNER_BL"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 8
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 18
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 14
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 8 lines. Over-clearing fails the level.",
      "tipText": "Border ring with a hard-to-use interior."
    }
  },
  {
    "id": "ch03-l15",
    "levelNumber": 55,
    "chapterId": "ch03",
    "slotInChapter": 15,
    "title": "Dead Reckoning",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10001100",
        "10001100",
        "10001100",
        "10001100",
        "10001100",
        "00000000",
        "10001100",
        "10001100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_H",
        "L4_B",
        "RECT_5x1",
        "S4_V",
        "CORNER_TR",
        "RECT_1x2",
        "RECT_1x3",
        "RECT_2x3",
        "PLUS5",
        "CORNER_TL",
        "CORNER_BR",
        "RECT_2x2",
        "RECT_1x3",
        "RECT_1x1",
        "L4_C",
        "T4_RIGHT",
        "RECT_1x2",
        "L4_A",
        "S4_V",
        "RECT_1x5",
        "L4_A",
        "CORNER_TR",
        "RECT_1x1",
        "CORNER_BL",
        "RECT_1x4",
        "RECT_1x4",
        "RECT_2x2",
        "RECT_2x3",
        "L4_A"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 9
    },
    "limits": {
      "maxPieces": 27,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 27
        },
        {
          "stars": 2,
          "threshold": 23
        },
        {
          "stars": 3,
          "threshold": 21
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 9 lines. Over-clearing fails the level.",
      "tipText": "Vertical pillars that reward vertical fillers."
    }
  },
  {
    "id": "ch03-l16",
    "levelNumber": 56,
    "chapterId": "ch03",
    "slotInChapter": 16,
    "title": "Nine Lives",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01111101",
        "11000010",
        "11100000",
        "10110110",
        "01011010",
        "11101110",
        "00011010",
        "11010011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_RIGHT",
        "PLUS5",
        "Z4_V",
        "RECT_1x3",
        "T4_DOWN",
        "RECT_1x1",
        "Z4_H",
        "RECT_2x2",
        "PLUS5",
        "T4_DOWN",
        "RECT_3x1",
        "RECT_1x2",
        "CORNER_TL",
        "RECT_1x3",
        "L4_C",
        "RECT_1x1",
        "CORNER_BL",
        "CORNER_BR",
        "RECT_3x1",
        "CORNER_BR",
        "T4_UP",
        "RECT_2x1",
        "RECT_1x2",
        "RECT_3x1",
        "T4_LEFT",
        "S4_H",
        "RECT_1x2",
        "RECT_1x4",
        "CORNER_TR"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 9
    },
    "limits": {
      "maxPieces": 27,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 27
        },
        {
          "stars": 2,
          "threshold": 23
        },
        {
          "stars": 3,
          "threshold": 21
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 9 lines. Over-clearing fails the level.",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch03-l17",
    "levelNumber": 57,
    "chapterId": "ch03",
    "slotInChapter": 17,
    "title": "Cadence",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10111111",
        "00000000",
        "11001100",
        "00000000",
        "00000000",
        "00110011",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_V",
        "L4_A",
        "RECT_5x1",
        "Z4_V",
        "RECT_1x2",
        "L4_C",
        "RECT_1x4",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_5x1",
        "RECT_4x1",
        "L4_A",
        "PLUS5",
        "RECT_1x5",
        "CORNER_BL",
        "Z4_H",
        "T4_DOWN",
        "RECT_3x1",
        "RECT_3x1",
        "RECT_4x1",
        "Z4_V",
        "RECT_2x2",
        "RECT_2x1",
        "PLUS5",
        "L4_C",
        "RECT_1x2",
        "CORNER_TL",
        "T4_UP",
        "RECT_1x1",
        "RECT_2x3",
        "T4_LEFT",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 10
    },
    "limits": {
      "maxPieces": 33,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 33
        },
        {
          "stars": 2,
          "threshold": 27
        },
        {
          "stars": 3,
          "threshold": 25
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 10 lines. Over-clearing fails the level.",
      "tipText": "Serpentine band that punishes straight-line thinking."
    }
  },
  {
    "id": "ch03-l18",
    "levelNumber": 58,
    "chapterId": "ch03",
    "slotInChapter": 18,
    "title": "Clockwork",
    "role": "skillCheck",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "11111100",
        "11111100",
        "11111100",
        "11111100",
        "11111100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x3",
        "RECT_3x2",
        "RECT_1x3",
        "RECT_1x1",
        "PLUS5",
        "RECT_2x3",
        "L4_C",
        "RECT_4x1",
        "RECT_2x1",
        "RECT_2x2",
        "RECT_2x2",
        "RECT_5x1",
        "T4_RIGHT",
        "Z4_V",
        "T4_UP",
        "CORNER_TR",
        "CORNER_BR",
        "RECT_5x1",
        "RECT_3x2",
        "RECT_3x1",
        "RECT_1x1",
        "RECT_2x2",
        "T4_UP",
        "RECT_1x1",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 10
    },
    "limits": {
      "maxPieces": 23,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 23
        },
        {
          "stars": 2,
          "threshold": 20
        },
        {
          "stars": 3,
          "threshold": 18
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 10 lines. Over-clearing fails the level.",
      "tipText": "Two towers from the floor."
    }
  },
  {
    "id": "ch03-l19",
    "levelNumber": 59,
    "chapterId": "ch03",
    "slotInChapter": 19,
    "title": "The Reckoning",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11101101",
        "11110011",
        "11010111",
        "10000110",
        "01011110",
        "10001010",
        "10111011",
        "00101010"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_D",
        "RECT_1x1",
        "L4_B",
        "RECT_3x1",
        "RECT_2x1",
        "CORNER_TR",
        "S4_V",
        "RECT_1x1",
        "S4_H",
        "RECT_1x4",
        "T4_DOWN",
        "RECT_2x2",
        "L4_A",
        "CORNER_TR",
        "RECT_1x1",
        "T4_DOWN",
        "RECT_1x1",
        "RECT_2x3",
        "T4_UP",
        "L4_D",
        "T4_DOWN",
        "RECT_3x1",
        "RECT_5x1",
        "RECT_2x2",
        "S4_H",
        "T4_LEFT",
        "RECT_1x3",
        "PLUS5",
        "RECT_2x2"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 11
    },
    "limits": {
      "maxPieces": 27,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 27
        },
        {
          "stars": 2,
          "threshold": 23
        },
        {
          "stars": 3,
          "threshold": 21
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 11 lines. Over-clearing fails the level.",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch03-l20",
    "levelNumber": 60,
    "chapterId": "ch03",
    "slotInChapter": 20,
    "title": "Zero Margin",
    "role": "boss",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10000000",
        "01000100",
        "00101010",
        "01000100",
        "00100010",
        "01010101",
        "00101010",
        "01010100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_LEFT",
        "RECT_2x3",
        "S4_V",
        "L4_B",
        "RECT_2x1",
        "CORNER_TL",
        "RECT_2x1",
        "RECT_1x1",
        "PLUS5",
        "L4_C",
        "T4_RIGHT",
        "RECT_5x1",
        "L4_A",
        "RECT_1x1",
        "RECT_1x1",
        "CORNER_TR",
        "CORNER_TR",
        "CORNER_TL",
        "T4_DOWN",
        "CORNER_TL",
        "RECT_1x4",
        "RECT_1x4",
        "T4_RIGHT",
        "PLUS5",
        "CORNER_BL",
        "L4_D",
        "CORNER_TR",
        "RECT_1x4",
        "RECT_1x1",
        "S4_H",
        "CORNER_BR",
        "L4_A",
        "L4_C",
        "RECT_2x1",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_2x1",
        "Z4_V",
        "CORNER_TR",
        "T4_DOWN",
        "RECT_2x2",
        "RECT_1x3",
        "T4_LEFT",
        "CORNER_TR"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 12
    },
    "limits": {
      "maxPieces": 42,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 42
        },
        {
          "stars": 2,
          "threshold": 35
        },
        {
          "stars": 3,
          "threshold": 32
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 12 lines. Over-clearing fails the level.",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch04-l01",
    "levelNumber": 61,
    "chapterId": "ch04",
    "slotInChapter": 1,
    "title": "Empty Hands",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x1",
        "CORNER_TR",
        "RECT_1x4",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_2x1",
        "CORNER_BR",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 10,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 9
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l02",
    "levelNumber": 62,
    "chapterId": "ch04",
    "slotInChapter": 2,
    "title": "Tidy Up",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_BL",
        "RECT_1x1",
        "RECT_5x1",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_1x2",
        "RECT_2x3",
        "RECT_1x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 10,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 9
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l03",
    "levelNumber": 63,
    "chapterId": "ch04",
    "slotInChapter": 3,
    "title": "Clean Slate",
    "role": "introduction",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x2",
        "RECT_1x2",
        "Z4_H",
        "RECT_1x1",
        "CORNER_BL",
        "L4_C",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_3x1",
        "CORNER_BR",
        "L4_B",
        "RECT_3x2"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 12
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l04",
    "levelNumber": 64,
    "chapterId": "ch04",
    "slotInChapter": 4,
    "title": "Swept",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_4x1",
        "RECT_3x1",
        "RECT_3x1",
        "L4_A",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_1x3",
        "RECT_5x1",
        "RECT_5x1"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l05",
    "levelNumber": 65,
    "chapterId": "ch04",
    "slotInChapter": 5,
    "title": "Four by Four",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x4",
        "RECT_3x2",
        "RECT_4x1",
        "T4_UP",
        "RECT_3x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_4x1",
        "CORNER_BR",
        "RECT_1x2",
        "T4_UP"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l06",
    "levelNumber": 66,
    "chapterId": "ch04",
    "slotInChapter": 6,
    "title": "Shutter",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_A",
        "RECT_2x2",
        "RECT_3x1",
        "T4_DOWN",
        "RECT_4x1",
        "Z4_H",
        "RECT_1x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x4",
        "RECT_1x2",
        "RECT_1x2",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 12
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l07",
    "levelNumber": 67,
    "chapterId": "ch04",
    "slotInChapter": 7,
    "title": "Reset",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x5",
        "RECT_1x2",
        "RECT_1x3",
        "RECT_1x3",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_3x1",
        "RECT_2x3",
        "RECT_1x3"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 9,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 9
        },
        {
          "stars": 2,
          "threshold": 8
        },
        {
          "stars": 3,
          "threshold": 6
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l08",
    "levelNumber": 68,
    "chapterId": "ch04",
    "slotInChapter": 8,
    "title": "Five Deep",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x3",
        "RECT_2x2",
        "T4_LEFT",
        "RECT_1x1",
        "T4_LEFT",
        "RECT_1x3",
        "RECT_3x1",
        "RECT_1x1",
        "T4_DOWN",
        "RECT_1x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_5x1",
        "CORNER_BL",
        "RECT_1x4",
        "RECT_3x2",
        "CORNER_TR"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 17
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 13
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l09",
    "levelNumber": 69,
    "chapterId": "ch04",
    "slotInChapter": 9,
    "title": "Wide Sweep",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x2",
        "RECT_5x1",
        "CORNER_TR",
        "RECT_5x1",
        "RECT_2x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_2x1",
        "T4_UP",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x5",
        "CORNER_BL",
        "CORNER_TL",
        "CORNER_BR",
        "L4_A"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 18
        },
        {
          "stars": 2,
          "threshold": 16
        },
        {
          "stars": 3,
          "threshold": 14
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l10",
    "levelNumber": 70,
    "chapterId": "ch04",
    "slotInChapter": 10,
    "title": "Sweep and Clear",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_BL",
        "Z4_H",
        "RECT_1x1",
        "RECT_2x2",
        "RECT_2x1",
        "RECT_1x1",
        "T4_DOWN",
        "Z4_H",
        "RECT_1x3",
        "RECT_1x2",
        "RECT_4x1",
        "S4_H",
        "L4_A",
        "CORNER_BL"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l11",
    "levelNumber": 71,
    "chapterId": "ch04",
    "slotInChapter": 11,
    "title": "Double Take",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x2",
        "RECT_1x1",
        "Z4_H",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_1x3",
        "S4_H",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_2x3",
        "L4_A",
        "CORNER_TR",
        "RECT_4x1"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 2
    },
    "limits": {
      "maxPieces": 20,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 20
        },
        {
          "stars": 2,
          "threshold": 18
        },
        {
          "stars": 3,
          "threshold": 16
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 2 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l12",
    "levelNumber": 72,
    "chapterId": "ch04",
    "slotInChapter": 12,
    "title": "Twice Clean",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_V",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_4x1",
        "RECT_2x2",
        "RECT_2x1",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_3x1",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_4x1",
        "RECT_3x1",
        "RECT_2x1",
        "CORNER_BR",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_1x4",
        "RECT_1x4",
        "CORNER_TR",
        "CORNER_BR",
        "CORNER_TL"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 2
    },
    "limits": {
      "maxPieces": 23,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 23
        },
        {
          "stars": 2,
          "threshold": 20
        },
        {
          "stars": 3,
          "threshold": 18
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 2 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l13",
    "levelNumber": 73,
    "chapterId": "ch04",
    "slotInChapter": 13,
    "title": "Fresh Start",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x1",
        "RECT_1x4",
        "CORNER_BR",
        "RECT_3x1",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_3x1",
        "L4_D",
        "RECT_3x2",
        "RECT_2x2"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 12
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l14",
    "levelNumber": 74,
    "chapterId": "ch04",
    "slotInChapter": 14,
    "title": "Ghost Board",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x5",
        "RECT_3x2",
        "L4_D",
        "T4_LEFT",
        "RECT_1x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_4x1",
        "L4_C",
        "RECT_1x4",
        "RECT_1x2",
        "RECT_2x3",
        "RECT_3x1",
        "T4_UP",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_4x1",
        "RECT_1x4",
        "S4_V",
        "L4_A",
        "RECT_2x3",
        "RECT_5x1",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 2
    },
    "limits": {
      "maxPieces": 27,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 27
        },
        {
          "stars": 2,
          "threshold": 24
        },
        {
          "stars": 3,
          "threshold": 21
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 2 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l15",
    "levelNumber": 75,
    "chapterId": "ch04",
    "slotInChapter": 15,
    "title": "Vanishing Act",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x1",
        "RECT_3x2",
        "RECT_5x1",
        "RECT_5x1",
        "CORNER_TR",
        "RECT_2x1",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x4",
        "RECT_2x1",
        "Z4_H",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l16",
    "levelNumber": 76,
    "chapterId": "ch04",
    "slotInChapter": 16,
    "title": "Thin Air",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TL",
        "RECT_1x2",
        "RECT_1x1",
        "L4_C",
        "RECT_4x1",
        "RECT_2x3",
        "RECT_4x1",
        "RECT_2x2",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x5",
        "RECT_2x1",
        "S4_V",
        "L4_C",
        "L4_A",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x4",
        "Z4_V",
        "T4_UP",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x5",
        "RECT_4x1",
        "RECT_1x1",
        "RECT_3x2",
        "T4_LEFT",
        "L4_B",
        "L4_A",
        "CORNER_BR",
        "CORNER_TL"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 2
    },
    "limits": {
      "maxPieces": 38,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 38
        },
        {
          "stars": 2,
          "threshold": 34
        },
        {
          "stars": 3,
          "threshold": 30
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 2 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l17",
    "levelNumber": 77,
    "chapterId": "ch04",
    "slotInChapter": 17,
    "title": "Dissolve",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x2",
        "S4_H",
        "RECT_2x3",
        "S4_V",
        "T4_RIGHT",
        "L4_B",
        "RECT_2x1",
        "CORNER_BL",
        "RECT_2x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_5x1",
        "L4_B",
        "RECT_2x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 15,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 15
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l18",
    "levelNumber": 78,
    "chapterId": "ch04",
    "slotInChapter": 18,
    "title": "Unmake",
    "role": "skillCheck",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x1",
        "T4_DOWN",
        "RECT_1x1",
        "RECT_2x1",
        "L4_D",
        "RECT_4x1",
        "L4_B",
        "RECT_2x1",
        "RECT_1x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x4",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_5x1",
        "Z4_H",
        "RECT_1x1",
        "RECT_3x1",
        "L4_A",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_1x4",
        "RECT_1x4",
        "RECT_1x1",
        "RECT_1x4",
        "T4_UP",
        "CORNER_BL",
        "T4_DOWN",
        "RECT_1x5",
        "RECT_4x1"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 2
    },
    "limits": {
      "maxPieces": 31,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 31
        },
        {
          "stars": 2,
          "threshold": 27
        },
        {
          "stars": 3,
          "threshold": 24
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 2 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l19",
    "levelNumber": 79,
    "chapterId": "ch04",
    "slotInChapter": 19,
    "title": "The Hollow",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_H",
        "RECT_1x2",
        "PLUS5",
        "CORNER_TR",
        "T4_LEFT",
        "Z4_H",
        "CORNER_TR",
        "S4_H",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_5x1",
        "RECT_1x2",
        "RECT_3x1",
        "RECT_4x1",
        "RECT_2x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_3x2",
        "RECT_3x2",
        "RECT_1x1",
        "CORNER_BR",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_5x1",
        "RECT_3x2",
        "RECT_2x2",
        "L4_A",
        "RECT_1x3",
        "CORNER_TL",
        "L4_B",
        "RECT_1x2",
        "T4_UP"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 2
    },
    "limits": {
      "maxPieces": 36,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 36
        },
        {
          "stars": 2,
          "threshold": 31
        },
        {
          "stars": 3,
          "threshold": 28
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 2 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch04-l20",
    "levelNumber": 80,
    "chapterId": "ch04",
    "slotInChapter": 20,
    "title": "Perfect Zero",
    "role": "boss",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x1",
        "RECT_3x1",
        "L4_A",
        "RECT_1x4",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_2x2",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_3x1",
        "L4_D",
        "CORNER_TL",
        "CORNER_TL",
        "RECT_1x2",
        "CORNER_BR",
        "RECT_2x1",
        "RECT_1x3",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_1x1",
        "T4_UP",
        "L4_C",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_2x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_1x1",
        "RECT_2x2",
        "CORNER_BR",
        "RECT_3x1",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 3
    },
    "limits": {
      "maxPieces": 38,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 38
        },
        {
          "stars": 2,
          "threshold": 34
        },
        {
          "stars": 3,
          "threshold": 30
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 3 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch05-l01",
    "levelNumber": 81,
    "chapterId": "ch05",
    "slotInChapter": 1,
    "title": "Two in a Row",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "RECT_2x3",
        "CORNER_BR",
        "RECT_5x1",
        "RECT_1x2",
        "Z4_H",
        "Z4_V",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_2x2",
        "RECT_1x2",
        "CORNER_BL",
        "RECT_2x2",
        "PLUS5",
        "RECT_3x1",
        "L4_C",
        "RECT_2x2",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_1x2",
        "Z4_V"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 2
    },
    "limits": {
      "maxPieces": 19,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 19
        },
        {
          "stars": 2,
          "threshold": 17
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 2 clears in a row (a clear on every placement).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch05-l02",
    "levelNumber": 82,
    "chapterId": "ch05",
    "slotInChapter": 2,
    "title": "Rhythm",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00100000",
        "01000000",
        "01000100",
        "00000000",
        "01100000",
        "00000010",
        "00000100",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TR",
        "L4_B",
        "T4_UP",
        "L4_B",
        "T4_LEFT",
        "RECT_5x1",
        "T4_LEFT",
        "RECT_1x5",
        "CORNER_BL",
        "RECT_5x1",
        "T4_LEFT"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 2
    },
    "limits": {
      "maxPieces": 9,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 9
        },
        {
          "stars": 2,
          "threshold": 7
        },
        {
          "stars": 3,
          "threshold": 6
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 2 clears in a row (a clear on every placement).",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch05-l03",
    "levelNumber": 83,
    "chapterId": "ch05",
    "slotInChapter": 3,
    "title": "Tempo",
    "role": "introduction",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "11111110",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "RECT_2x2",
        "RECT_2x1",
        "S4_H",
        "RECT_2x3",
        "RECT_1x4",
        "RECT_3x2",
        "RECT_2x1",
        "T4_RIGHT",
        "RECT_2x1",
        "CORNER_BL",
        "S4_V",
        "T4_LEFT",
        "RECT_1x4",
        "RECT_2x1",
        "RECT_1x5",
        "CORNER_TR",
        "CORNER_TR",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 17
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 13
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch05-l04",
    "levelNumber": 84,
    "chapterId": "ch05",
    "slotInChapter": 4,
    "title": "Pulse",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00100000",
        "00100000",
        "00000000",
        "00100000",
        "00100000",
        "00100000",
        "00100000",
        "00100000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TL",
        "L4_A",
        "L4_D",
        "RECT_5x1",
        "RECT_2x2",
        "CORNER_BR",
        "L4_B",
        "CORNER_TR",
        "L4_A",
        "RECT_2x1",
        "RECT_1x1",
        "L4_B",
        "T4_LEFT",
        "RECT_2x2",
        "RECT_2x3",
        "L4_C",
        "RECT_1x1",
        "RECT_1x1",
        "L4_A",
        "RECT_1x3",
        "CORNER_BL"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 19,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 19
        },
        {
          "stars": 2,
          "threshold": 17
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Column pressure, the mirror of bandedRows."
    }
  },
  {
    "id": "ch05-l05",
    "levelNumber": 85,
    "chapterId": "ch05",
    "slotInChapter": 5,
    "title": "Staccato",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00001100",
        "01101100",
        "01100000",
        "00111100",
        "00111100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "CORNER_BR",
        "Z4_V",
        "RECT_4x1",
        "L4_C",
        "T4_DOWN",
        "T4_RIGHT",
        "S4_V",
        "RECT_2x3",
        "CORNER_BL",
        "RECT_2x2",
        "RECT_1x1",
        "L4_A",
        "Z4_V",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch05-l06",
    "levelNumber": 86,
    "chapterId": "ch05",
    "slotInChapter": 6,
    "title": "Downbeat",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "11000110",
        "11000110",
        "11000110",
        "11000110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x4",
        "L4_B",
        "PLUS5",
        "S4_V",
        "RECT_1x5",
        "Z4_H",
        "RECT_1x4",
        "S4_H",
        "L4_A",
        "RECT_1x4",
        "RECT_1x2",
        "RECT_3x2",
        "RECT_2x1",
        "RECT_2x2",
        "RECT_3x2"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Two towers from the floor."
    }
  },
  {
    "id": "ch05-l07",
    "levelNumber": 87,
    "chapterId": "ch05",
    "slotInChapter": 7,
    "title": "Rest",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "10100011",
        "00000000",
        "00100100",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TL",
        "RECT_1x1",
        "RECT_2x1",
        "L4_D",
        "RECT_3x2",
        "CORNER_TL",
        "RECT_3x1",
        "RECT_1x5",
        "CORNER_BR",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_1x4",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 2
    },
    "limits": {
      "maxPieces": 11,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 11
        },
        {
          "stars": 2,
          "threshold": 9
        },
        {
          "stars": 3,
          "threshold": 8
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 2 clears in a row (a clear on every placement).",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch05-l08",
    "levelNumber": 88,
    "chapterId": "ch05",
    "slotInChapter": 8,
    "title": "Accelerando",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00001110",
        "00001110",
        "00001010",
        "00011000",
        "00001101",
        "00011101",
        "00000001",
        "00011100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_H",
        "T4_RIGHT",
        "S4_H",
        "RECT_1x2",
        "CORNER_BR",
        "L4_A",
        "L4_C",
        "RECT_1x3",
        "CORNER_TL",
        "CORNER_BL",
        "RECT_3x1",
        "RECT_1x5",
        "Z4_V",
        "L4_B",
        "RECT_2x1",
        "CORNER_BR",
        "CORNER_BL",
        "RECT_3x1",
        "RECT_1x3"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 4
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 17
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 13
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 4 clears in a row (a clear on every placement).",
      "tipText": "Symmetrical quadrant blocks, reads as deliberate design."
    }
  },
  {
    "id": "ch05-l09",
    "levelNumber": 89,
    "chapterId": "ch05",
    "slotInChapter": 9,
    "title": "Crossfire",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00111100",
        "00100100",
        "00100100",
        "00111100",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x1",
        "L4_C",
        "RECT_1x5",
        "RECT_1x2",
        "RECT_2x2",
        "RECT_1x4",
        "S4_V",
        "RECT_4x1",
        "CORNER_BL",
        "T4_UP",
        "L4_C",
        "L4_C",
        "T4_UP",
        "RECT_1x3",
        "RECT_1x3",
        "L4_D",
        "RECT_2x2",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 16,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Inner ring with an inviting but unreachable core."
    }
  },
  {
    "id": "ch05-l10",
    "levelNumber": 90,
    "chapterId": "ch05",
    "slotInChapter": 10,
    "title": "Swing Time",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10111111",
        "00000000",
        "11001100",
        "00000000",
        "00000000",
        "00110011",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x3",
        "L4_C",
        "CORNER_TL",
        "L4_D",
        "T4_RIGHT",
        "T4_LEFT",
        "CORNER_BR",
        "L4_C",
        "CORNER_TR",
        "RECT_1x3",
        "CORNER_BR",
        "L4_C",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 11,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 11
        },
        {
          "stars": 2,
          "threshold": 9
        },
        {
          "stars": 3,
          "threshold": 8
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Serpentine band that punishes straight-line thinking."
    }
  },
  {
    "id": "ch05-l11",
    "levelNumber": 91,
    "chapterId": "ch05",
    "slotInChapter": 11,
    "title": "Offbeat",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01000000",
        "10101010",
        "01000101",
        "10001010",
        "01000101",
        "00001000",
        "01010100",
        "10101010"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_LEFT",
        "Z4_H",
        "RECT_1x1",
        "T4_DOWN",
        "RECT_1x1",
        "T4_RIGHT",
        "RECT_3x1",
        "RECT_2x2",
        "L4_A",
        "RECT_1x1",
        "T4_UP",
        "RECT_1x2",
        "RECT_2x2",
        "L4_C",
        "RECT_3x1",
        "RECT_1x2",
        "RECT_2x1",
        "CORNER_BL",
        "RECT_1x3",
        "L4_D",
        "RECT_3x1",
        "RECT_1x3",
        "RECT_3x2"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 21,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 21
        },
        {
          "stars": 2,
          "threshold": 18
        },
        {
          "stars": 3,
          "threshold": 16
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch05-l12",
    "levelNumber": 92,
    "chapterId": "ch05",
    "slotInChapter": 12,
    "title": "Half Note",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00101100",
        "01101100",
        "00000000",
        "01100000",
        "01100000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "T4_DOWN",
        "PLUS5",
        "RECT_2x3",
        "T4_RIGHT",
        "S4_V",
        "RECT_1x4",
        "RECT_2x2",
        "CORNER_TL",
        "CORNER_TL",
        "CORNER_TR",
        "RECT_5x1",
        "CORNER_TL",
        "T4_LEFT",
        "L4_D",
        "L4_B",
        "CORNER_BR",
        "T4_LEFT",
        "L4_A",
        "CORNER_TR",
        "RECT_1x3",
        "S4_H",
        "CORNER_BR",
        "S4_V"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 4
    },
    "limits": {
      "maxPieces": 22,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 22
        },
        {
          "stars": 2,
          "threshold": 19
        },
        {
          "stars": 3,
          "threshold": 17
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 4 clears in a row (a clear on every placement).",
      "tipText": "Separated islands that must be bridged."
    }
  },
  {
    "id": "ch05-l13",
    "levelNumber": 93,
    "chapterId": "ch05",
    "slotInChapter": 13,
    "title": "Syncopate",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00110111",
        "00110111",
        "00000000",
        "00000000",
        "00110000",
        "00110000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TR",
        "T4_RIGHT",
        "RECT_1x4",
        "L4_B",
        "RECT_5x1",
        "RECT_1x5",
        "RECT_3x2",
        "Z4_V",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_2x1",
        "T4_DOWN",
        "RECT_2x3",
        "CORNER_BR",
        "T4_LEFT",
        "CORNER_TR",
        "CORNER_TR",
        "RECT_1x1",
        "S4_H"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 17
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 13
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch05-l14",
    "levelNumber": 94,
    "chapterId": "ch05",
    "slotInChapter": 14,
    "title": "Overdrive",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000001",
        "01000101",
        "00000111",
        "10000010",
        "11000010",
        "00000000",
        "00100110",
        "01111100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "RECT_2x3",
        "T4_DOWN",
        "T4_UP",
        "RECT_1x3",
        "Z4_H",
        "CORNER_TR",
        "RECT_1x3",
        "T4_LEFT",
        "RECT_1x2",
        "RECT_1x2",
        "RECT_2x2"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 4
    },
    "limits": {
      "maxPieces": 10,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 8
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 4 clears in a row (a clear on every placement).",
      "tipText": "Dense shell with one comfortable landing zone."
    }
  },
  {
    "id": "ch05-l15",
    "levelNumber": 95,
    "chapterId": "ch05",
    "slotInChapter": 15,
    "title": "Cadenza",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000110",
        "10001100",
        "00011000",
        "00110001",
        "01100011",
        "11000110",
        "10001100",
        "00011000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x1",
        "CORNER_BL",
        "RECT_2x2",
        "L4_D",
        "RECT_2x2",
        "PLUS5",
        "CORNER_TR",
        "T4_DOWN",
        "CORNER_BL",
        "CORNER_TR",
        "L4_C",
        "RECT_1x4",
        "RECT_1x5",
        "CORNER_TL",
        "RECT_1x3",
        "Z4_V"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 12
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Diagonal mass; the worst fit for axis-aligned pieces."
    }
  },
  {
    "id": "ch05-l16",
    "levelNumber": 96,
    "chapterId": "ch05",
    "slotInChapter": 16,
    "title": "Five Alive",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10101011",
        "01100011",
        "00011101",
        "01100110",
        "00111001",
        "01001111",
        "01010011",
        "01101110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x1",
        "RECT_2x1",
        "RECT_1x1",
        "CORNER_TL",
        "CORNER_TL",
        "CORNER_TL",
        "RECT_1x5",
        "RECT_1x3",
        "RECT_1x2",
        "RECT_2x2",
        "T4_DOWN",
        "RECT_1x1",
        "RECT_3x1",
        "CORNER_TL",
        "CORNER_BL",
        "CORNER_TL"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 12
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch05-l17",
    "levelNumber": 97,
    "chapterId": "ch05",
    "slotInChapter": 17,
    "title": "Fever Pitch",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01000101",
        "00101000",
        "01010000",
        "00100010",
        "01000101",
        "10101000",
        "00010001",
        "00101010"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_LEFT",
        "S4_V",
        "PLUS5",
        "RECT_1x1",
        "RECT_2x1",
        "L4_D",
        "L4_A",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "L4_B",
        "T4_LEFT",
        "CORNER_BR",
        "RECT_1x1",
        "S4_H",
        "L4_D",
        "RECT_1x1",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 16,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch05-l18",
    "levelNumber": 98,
    "chapterId": "ch05",
    "slotInChapter": 18,
    "title": "Climax",
    "role": "skillCheck",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00110000",
        "00110000",
        "00110000",
        "00100000",
        "00110000",
        "00010000",
        "00100000",
        "00010000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_H",
        "S4_V",
        "PLUS5",
        "RECT_1x1",
        "RECT_2x3",
        "RECT_1x4",
        "RECT_3x1",
        "T4_LEFT",
        "RECT_3x3",
        "T4_RIGHT",
        "T4_RIGHT",
        "T4_LEFT",
        "S4_H",
        "RECT_1x5",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_1x1",
        "RECT_2x1",
        "T4_LEFT",
        "RECT_3x1",
        "RECT_2x1",
        "RECT_5x1",
        "RECT_3x2",
        "RECT_1x3",
        "RECT_2x1",
        "CORNER_TR",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 25,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 25
        },
        {
          "stars": 2,
          "threshold": 21
        },
        {
          "stars": 3,
          "threshold": 19
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Column pressure, the mirror of bandedRows."
    }
  },
  {
    "id": "ch05-l19",
    "levelNumber": 99,
    "chapterId": "ch05",
    "slotInChapter": 19,
    "title": "The Drop",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000111",
        "11101101",
        "00100011",
        "00011011",
        "11101001",
        "11111110",
        "01100101",
        "10100101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x2",
        "CORNER_TR",
        "RECT_1x1",
        "CORNER_BL",
        "CORNER_TL",
        "RECT_1x3",
        "T4_UP",
        "RECT_1x3",
        "RECT_1x4",
        "RECT_1x1",
        "RECT_4x1",
        "CORNER_TL",
        "S4_V",
        "RECT_1x1",
        "PLUS5",
        "T4_UP",
        "S4_V",
        "L4_C",
        "L4_C",
        "L4_A",
        "RECT_1x1",
        "S4_H",
        "L4_A",
        "RECT_2x3",
        "RECT_3x1",
        "L4_A",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_3x1",
        "RECT_1x3",
        "RECT_1x2",
        "RECT_4x1",
        "L4_C"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 4
    },
    "limits": {
      "maxPieces": 31,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 31
        },
        {
          "stars": 2,
          "threshold": 26
        },
        {
          "stars": 3,
          "threshold": 24
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 4 clears in a row (a clear on every placement).",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch05-l20",
    "levelNumber": 100,
    "chapterId": "ch05",
    "slotInChapter": 20,
    "title": "Momentum",
    "role": "boss",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11101110",
        "11101111",
        "11000011",
        "11000011",
        "10000001",
        "11000011",
        "11111011",
        "01111111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "CORNER_TR",
        "T4_DOWN",
        "L4_B",
        "RECT_3x1",
        "L4_A",
        "CORNER_BL",
        "L4_A",
        "T4_UP",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_2x3",
        "T4_LEFT",
        "RECT_1x1",
        "RECT_1x5",
        "CORNER_BL",
        "T4_RIGHT",
        "RECT_2x3",
        "PLUS5",
        "L4_C",
        "L4_B",
        "RECT_1x1",
        "RECT_1x4",
        "T4_RIGHT",
        "RECT_1x2",
        "CORNER_BR",
        "RECT_1x5",
        "L4_B",
        "RECT_1x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 4
    },
    "limits": {
      "maxPieces": 29,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 29
        },
        {
          "stars": 2,
          "threshold": 24
        },
        {
          "stars": 3,
          "threshold": 22
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 4 clears in a row (a clear on every placement).",
      "tipText": "Border ring with a hard-to-use interior."
    }
  },
  {
    "id": "ch06-l01",
    "levelNumber": 101,
    "chapterId": "ch06",
    "slotInChapter": 1,
    "title": "Double Tap",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "11101111",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "RECT_3x2",
        "S4_V",
        "RECT_1x1",
        "RECT_2x1",
        "T4_RIGHT",
        "T4_DOWN",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_4x1",
        "RECT_1x3",
        "RECT_1x2",
        "RECT_5x1",
        "RECT_1x1",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 1,
      "lines": 2,
      "times": 1
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 1 time(s).",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch06-l02",
    "levelNumber": 102,
    "chapterId": "ch06",
    "slotInChapter": 2,
    "title": "Twin Fangs",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00100000",
        "00100000",
        "00100000",
        "00000000",
        "00100000",
        "00100000",
        "00100000",
        "00100000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x3",
        "L4_D",
        "RECT_3x3",
        "RECT_3x2",
        "Z4_V",
        "S4_H",
        "S4_V",
        "CORNER_BR",
        "RECT_1x1",
        "RECT_2x2",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 1,
      "lines": 2,
      "times": 1
    },
    "limits": {
      "maxPieces": 9,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 9
        },
        {
          "stars": 2,
          "threshold": 7
        },
        {
          "stars": 3,
          "threshold": 6
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 1 time(s).",
      "tipText": "Column pressure, the mirror of bandedRows."
    }
  },
  {
    "id": "ch06-l03",
    "levelNumber": 103,
    "chapterId": "ch06",
    "slotInChapter": 3,
    "title": "Cross Cut",
    "role": "introduction",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00111100",
        "00100100",
        "00100100",
        "00111100",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x3",
        "RECT_1x3",
        "CORNER_BR",
        "RECT_4x1",
        "S4_V",
        "T4_LEFT",
        "CORNER_BL",
        "S4_H",
        "T4_DOWN",
        "T4_RIGHT",
        "CORNER_TR",
        "RECT_2x2",
        "L4_A",
        "RECT_2x1",
        "CORNER_TR",
        "RECT_3x1",
        "T4_UP",
        "RECT_3x3",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 2,
      "lines": 2,
      "times": 2
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 17
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 13
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 2 time(s).",
      "tipText": "Inner ring with an inviting but unreachable core."
    }
  },
  {
    "id": "ch06-l04",
    "levelNumber": 104,
    "chapterId": "ch06",
    "slotInChapter": 4,
    "title": "Double Down",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00010100",
        "00010100",
        "00011100",
        "00000001",
        "11000011",
        "10001111",
        "10000010",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x4",
        "T4_RIGHT",
        "RECT_3x2",
        "T4_DOWN",
        "L4_A",
        "T4_UP",
        "L4_D",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x4",
        "S4_V",
        "L4_C",
        "PLUS5",
        "CORNER_TR",
        "RECT_2x3",
        "RECT_1x2",
        "RECT_1x4",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 2,
      "lines": 2,
      "times": 2
    },
    "limits": {
      "maxPieces": 16,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 2 time(s).",
      "tipText": "Symmetrical quadrant blocks, reads as deliberate design."
    }
  },
  {
    "id": "ch06-l05",
    "levelNumber": 105,
    "chapterId": "ch06",
    "slotInChapter": 5,
    "title": "Scissor",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000110",
        "00111110",
        "00111100",
        "00110000",
        "00110001",
        "00000001",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "T4_LEFT",
        "L4_B",
        "T4_DOWN",
        "RECT_2x2",
        "RECT_1x2",
        "S4_H",
        "RECT_1x5",
        "RECT_1x3",
        "T4_UP",
        "RECT_2x3",
        "CORNER_TR",
        "RECT_2x1",
        "RECT_1x3",
        "Z4_V",
        "CORNER_BL",
        "CORNER_BL",
        "CORNER_TR",
        "L4_A",
        "CORNER_TL",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 2,
      "lines": 2,
      "times": 2
    },
    "limits": {
      "maxPieces": 19,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 19
        },
        {
          "stars": 2,
          "threshold": 17
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 2 time(s).",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch06-l06",
    "levelNumber": 106,
    "chapterId": "ch06",
    "slotInChapter": 6,
    "title": "Triple Threat",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "11111011",
        "00000000",
        "11111110",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_H",
        "CORNER_BR",
        "RECT_2x2",
        "RECT_3x2",
        "L4_B",
        "T4_RIGHT",
        "RECT_1x3",
        "RECT_1x1",
        "RECT_2x2",
        "CORNER_TR",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_1x5",
        "RECT_5x1",
        "L4_C"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 1,
      "lines": 3,
      "times": 1
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 3+ lines with a single placement, 1 time(s).",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch06-l07",
    "levelNumber": 107,
    "chapterId": "ch06",
    "slotInChapter": 7,
    "title": "Slack",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x1",
        "RECT_2x1",
        "RECT_2x2",
        "RECT_3x1",
        "RECT_1x3",
        "PLUS5",
        "S4_V",
        "CORNER_BL",
        "L4_B",
        "RECT_1x5",
        "RECT_3x1",
        "RECT_1x4",
        "RECT_1x4",
        "RECT_2x1",
        "RECT_3x1",
        "CORNER_BL",
        "RECT_2x1",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 1,
      "lines": 2,
      "times": 1
    },
    "limits": {
      "maxPieces": 16,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch06-l08",
    "levelNumber": 108,
    "chapterId": "ch06",
    "slotInChapter": 8,
    "title": "Hatchet",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00100110",
        "00100110",
        "00100110",
        "00100110",
        "00100110",
        "00100110",
        "00000000",
        "00100110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_C",
        "RECT_2x2",
        "RECT_5x1",
        "RECT_3x3",
        "CORNER_TR",
        "CORNER_TR",
        "Z4_V",
        "L4_A",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_1x1",
        "RECT_3x3",
        "RECT_1x5",
        "CORNER_TR",
        "T4_LEFT",
        "CORNER_BL",
        "CORNER_TL",
        "RECT_1x3",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 3,
      "lines": 2,
      "times": 3
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 17
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 13
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 3 time(s).",
      "tipText": "Vertical pillars that reward vertical fillers."
    }
  },
  {
    "id": "ch06-l09",
    "levelNumber": 109,
    "chapterId": "ch06",
    "slotInChapter": 9,
    "title": "Guillotine",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11110111",
        "10101101",
        "00000100",
        "10000010",
        "00000101",
        "01011100",
        "00101100",
        "01100010"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "L4_D",
        "T4_UP",
        "L4_D",
        "S4_V",
        "CORNER_TR",
        "T4_DOWN",
        "T4_RIGHT",
        "T4_LEFT",
        "RECT_1x3",
        "S4_V",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x4",
        "RECT_2x2",
        "T4_DOWN",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_3x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 1,
      "lines": 3,
      "times": 1
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 18
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 14
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 3+ lines with a single placement, 1 time(s).",
      "tipText": "Dense shell with one comfortable landing zone."
    }
  },
  {
    "id": "ch06-l10",
    "levelNumber": 110,
    "chapterId": "ch06",
    "slotInChapter": 10,
    "title": "Crosscut",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111101",
        "00000000",
        "11001100",
        "00000000",
        "00000000",
        "00110011",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_BR",
        "RECT_2x2",
        "RECT_1x5",
        "PLUS5",
        "RECT_3x1",
        "RECT_1x5",
        "S4_V",
        "RECT_2x3",
        "RECT_2x1",
        "T4_RIGHT",
        "RECT_2x2",
        "L4_B",
        "RECT_1x2",
        "RECT_4x1",
        "CORNER_BR",
        "RECT_1x3",
        "RECT_1x1",
        "RECT_1x5",
        "RECT_5x1",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "Z4_V",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_4x1",
        "RECT_1x4",
        "Z4_V",
        "CORNER_TL",
        "RECT_3x1",
        "RECT_1x3",
        "S4_H"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 3,
      "lines": 2,
      "times": 3
    },
    "limits": {
      "maxPieces": 33,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 33
        },
        {
          "stars": 2,
          "threshold": 27
        },
        {
          "stars": 3,
          "threshold": 25
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 3 time(s).",
      "tipText": "Serpentine band that punishes straight-line thinking."
    }
  },
  {
    "id": "ch06-l11",
    "levelNumber": 111,
    "chapterId": "ch06",
    "slotInChapter": 11,
    "title": "Fork",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00111110",
        "00111110",
        "00111110",
        "00111110",
        "00111110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x3",
        "S4_V",
        "T4_DOWN",
        "T4_RIGHT",
        "RECT_3x1",
        "CORNER_BR",
        "Z4_V",
        "L4_D",
        "RECT_3x2",
        "CORNER_TR",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_1x5",
        "RECT_1x3",
        "CORNER_BR",
        "L4_B",
        "Z4_V",
        "T4_RIGHT",
        "RECT_4x1",
        "L4_A",
        "L4_A",
        "CORNER_TR",
        "RECT_1x2",
        "CORNER_TL",
        "RECT_1x4",
        "T4_UP",
        "CORNER_TL",
        "RECT_2x2",
        "L4_B",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_4x1",
        "RECT_1x3",
        "S4_V",
        "RECT_4x1",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_3x1",
        "L4_D",
        "RECT_1x3",
        "RECT_2x2",
        "RECT_2x2",
        "T4_LEFT"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 2,
      "lines": 3,
      "times": 2
    },
    "limits": {
      "maxPieces": 42,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 42
        },
        {
          "stars": 2,
          "threshold": 35
        },
        {
          "stars": 3,
          "threshold": 32
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 3+ lines with a single placement, 2 time(s).",
      "tipText": "Two towers from the floor."
    }
  },
  {
    "id": "ch06-l12",
    "levelNumber": 112,
    "chapterId": "ch06",
    "slotInChapter": 12,
    "title": "Cleaver",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000110",
        "10001100",
        "00011000",
        "00110001",
        "01100011",
        "11000110",
        "10001100",
        "00011000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x3",
        "Z4_V",
        "PLUS5",
        "S4_H",
        "T4_RIGHT",
        "T4_RIGHT",
        "Z4_H",
        "RECT_3x3",
        "L4_A",
        "Z4_H",
        "T4_LEFT",
        "L4_B",
        "RECT_4x1",
        "RECT_4x1",
        "RECT_1x1",
        "L4_D",
        "RECT_4x1",
        "CORNER_TL",
        "RECT_1x1",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 3,
      "lines": 2,
      "times": 3
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 18
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 14
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 3 time(s).",
      "tipText": "Diagonal mass; the worst fit for axis-aligned pieces."
    }
  },
  {
    "id": "ch06-l13",
    "levelNumber": 113,
    "chapterId": "ch06",
    "slotInChapter": 13,
    "title": "Sharpener",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x3",
        "L4_D",
        "L4_B",
        "RECT_2x3",
        "RECT_1x3",
        "RECT_3x3",
        "RECT_1x1",
        "RECT_1x3",
        "RECT_2x1",
        "CORNER_TL",
        "RECT_4x1",
        "RECT_1x5",
        "RECT_3x1",
        "RECT_1x4",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_4x1"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 1,
      "lines": 3,
      "times": 1
    },
    "limits": {
      "maxPieces": 16,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 3+ lines with a single placement, 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch06-l14",
    "levelNumber": 114,
    "chapterId": "ch06",
    "slotInChapter": 14,
    "title": "Mow Down",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10000000",
        "00100000",
        "10100000",
        "10000000",
        "10100000",
        "10100000",
        "00100000",
        "10100000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_4x1",
        "T4_RIGHT",
        "RECT_1x2",
        "RECT_1x5",
        "RECT_3x2",
        "RECT_2x1",
        "RECT_1x2",
        "T4_LEFT",
        "CORNER_BL",
        "CORNER_BL",
        "RECT_2x1",
        "RECT_1x5",
        "RECT_2x3",
        "Z4_V",
        "RECT_2x3",
        "CORNER_BR",
        "RECT_2x2",
        "RECT_5x1",
        "CORNER_TR",
        "L4_D",
        "T4_LEFT",
        "T4_DOWN",
        "RECT_4x1",
        "RECT_1x2",
        "CORNER_BR",
        "CORNER_TR",
        "RECT_4x1",
        "RECT_2x2",
        "RECT_3x1",
        "RECT_1x4",
        "RECT_2x3",
        "RECT_1x5"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 4,
      "lines": 2,
      "times": 4
    },
    "limits": {
      "maxPieces": 30,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 30
        },
        {
          "stars": 2,
          "threshold": 25
        },
        {
          "stars": 3,
          "threshold": 23
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 4 time(s).",
      "tipText": "Column pressure, the mirror of bandedRows."
    }
  },
  {
    "id": "ch06-l15",
    "levelNumber": 115,
    "chapterId": "ch06",
    "slotInChapter": 15,
    "title": "Quadrant Kill",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00011110",
        "01111110",
        "11001110",
        "11101100",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x2",
        "CORNER_TR",
        "RECT_1x4",
        "RECT_2x1",
        "RECT_3x3",
        "T4_LEFT",
        "CORNER_BL",
        "RECT_1x1",
        "T4_RIGHT",
        "T4_UP",
        "RECT_3x3",
        "RECT_1x1",
        "RECT_3x2",
        "RECT_5x1",
        "T4_RIGHT",
        "RECT_2x1",
        "T4_LEFT",
        "T4_DOWN",
        "RECT_1x4",
        "RECT_1x2",
        "RECT_1x2",
        "CORNER_TR",
        "RECT_5x1",
        "RECT_2x1",
        "RECT_2x1",
        "RECT_1x4",
        "RECT_2x1",
        "RECT_1x1",
        "T4_RIGHT",
        "RECT_4x1",
        "CORNER_TL",
        "T4_LEFT"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 4,
      "lines": 2,
      "times": 4
    },
    "limits": {
      "maxPieces": 30,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 30
        },
        {
          "stars": 2,
          "threshold": 25
        },
        {
          "stars": 3,
          "threshold": 23
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 4 time(s).",
      "tipText": "Symmetrical quadrant blocks, reads as deliberate design."
    }
  },
  {
    "id": "ch06-l16",
    "levelNumber": 116,
    "chapterId": "ch06",
    "slotInChapter": 16,
    "title": "Iron Press",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10011010",
        "11100001",
        "00101011",
        "11101001",
        "01010100",
        "10101111",
        "01011110",
        "11101100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x4",
        "RECT_2x2",
        "PLUS5",
        "RECT_1x1",
        "CORNER_BR",
        "RECT_1x1",
        "S4_V",
        "S4_H",
        "L4_D",
        "T4_RIGHT",
        "Z4_V",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_3x2",
        "CORNER_BL",
        "RECT_1x3",
        "S4_V",
        "RECT_1x1",
        "RECT_1x4",
        "RECT_3x1",
        "RECT_1x1",
        "RECT_1x3",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_3x2",
        "RECT_2x2",
        "Z4_V",
        "L4_C",
        "RECT_3x1",
        "RECT_1x4",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 3,
      "lines": 2,
      "times": 3
    },
    "limits": {
      "maxPieces": 29,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 29
        },
        {
          "stars": 2,
          "threshold": 24
        },
        {
          "stars": 3,
          "threshold": 22
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 3 time(s).",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch06-l17",
    "levelNumber": 117,
    "chapterId": "ch06",
    "slotInChapter": 17,
    "title": "Cleave",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111100",
        "11110111",
        "01000011",
        "11000011",
        "11000011",
        "11000011",
        "11101111",
        "10111111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_5x1",
        "S4_H",
        "T4_LEFT",
        "RECT_1x3",
        "RECT_1x1",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x2",
        "Z4_V",
        "T4_UP",
        "RECT_1x2",
        "T4_RIGHT",
        "RECT_3x1",
        "T4_RIGHT",
        "T4_LEFT",
        "T4_RIGHT",
        "Z4_H",
        "T4_LEFT",
        "RECT_1x1",
        "T4_RIGHT",
        "RECT_2x1",
        "RECT_1x2",
        "RECT_1x1",
        "RECT_1x1",
        "L4_A",
        "CORNER_TR",
        "CORNER_BR",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 2,
      "lines": 3,
      "times": 2
    },
    "limits": {
      "maxPieces": 27,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 27
        },
        {
          "stars": 2,
          "threshold": 23
        },
        {
          "stars": 3,
          "threshold": 21
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 3+ lines with a single placement, 2 time(s).",
      "tipText": "Border ring with a hard-to-use interior."
    }
  },
  {
    "id": "ch06-l18",
    "levelNumber": 118,
    "chapterId": "ch06",
    "slotInChapter": 18,
    "title": "Executioner",
    "role": "skillCheck",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00100000",
        "11111101",
        "10011000",
        "11111110",
        "00111000",
        "11111101",
        "11001110",
        "01110011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_DOWN",
        "L4_A",
        "L4_B",
        "L4_D",
        "RECT_1x1",
        "Z4_V",
        "PLUS5",
        "RECT_1x2",
        "PLUS5",
        "L4_B",
        "L4_D",
        "L4_C",
        "RECT_2x1",
        "T4_RIGHT",
        "RECT_1x4",
        "RECT_1x1",
        "S4_V",
        "T4_UP",
        "RECT_1x3",
        "CORNER_TL",
        "PLUS5",
        "T4_RIGHT",
        "T4_UP",
        "CORNER_BL",
        "RECT_2x1",
        "L4_C",
        "CORNER_TL",
        "T4_LEFT",
        "RECT_1x2",
        "CORNER_TL",
        "RECT_1x5",
        "RECT_2x1",
        "RECT_3x1",
        "L4_D",
        "RECT_1x2",
        "S4_V",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 2,
      "lines": 3,
      "times": 2
    },
    "limits": {
      "maxPieces": 35,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 35
        },
        {
          "stars": 2,
          "threshold": 30
        },
        {
          "stars": 3,
          "threshold": 27
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 3+ lines with a single placement, 2 time(s).",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch06-l19",
    "levelNumber": 119,
    "chapterId": "ch06",
    "slotInChapter": 19,
    "title": "The Wedge",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10100000",
        "01000101",
        "10101000",
        "01000101",
        "10101010",
        "01010101",
        "10100010",
        "01010101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x2",
        "RECT_1x3",
        "CORNER_BL",
        "T4_UP",
        "RECT_1x1",
        "RECT_1x1",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x4",
        "RECT_2x3",
        "Z4_H",
        "L4_D",
        "L4_B",
        "RECT_1x1",
        "CORNER_BR",
        "T4_LEFT",
        "CORNER_BL",
        "RECT_2x3",
        "T4_UP",
        "CORNER_BR",
        "CORNER_BL",
        "T4_RIGHT",
        "CORNER_TR",
        "L4_D",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_2x3",
        "CORNER_BR",
        "L4_D",
        "RECT_1x1",
        "RECT_2x3",
        "RECT_3x2",
        "RECT_2x3",
        "RECT_1x2",
        "PLUS5",
        "CORNER_BL"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 4,
      "lines": 2,
      "times": 4
    },
    "limits": {
      "maxPieces": 43,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 43
        },
        {
          "stars": 2,
          "threshold": 36
        },
        {
          "stars": 3,
          "threshold": 33
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 4 time(s).",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch06-l20",
    "levelNumber": 120,
    "chapterId": "ch06",
    "slotInChapter": 20,
    "title": "Precision Strike",
    "role": "boss",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "01101111",
        "01011111",
        "00000000",
        "00000000",
        "11101110",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "RECT_1x3",
        "T4_RIGHT",
        "L4_B",
        "S4_H",
        "S4_H",
        "L4_C",
        "L4_A",
        "S4_H",
        "L4_A",
        "RECT_1x3",
        "RECT_1x4",
        "RECT_1x3",
        "RECT_2x1",
        "Z4_H",
        "RECT_1x4",
        "S4_H",
        "L4_D",
        "CORNER_TL",
        "RECT_1x3",
        "S4_H",
        "PLUS5",
        "RECT_1x2",
        "L4_A",
        "RECT_3x1",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_1x4",
        "T4_RIGHT",
        "Z4_V",
        "T4_LEFT",
        "RECT_1x2",
        "RECT_2x1",
        "CORNER_TL",
        "T4_LEFT",
        "RECT_2x1",
        "CORNER_TL",
        "RECT_3x3",
        "CORNER_TL",
        "RECT_1x3",
        "T4_DOWN",
        "CORNER_TR",
        "RECT_3x2",
        "RECT_3x1",
        "RECT_2x1",
        "CORNER_BR",
        "RECT_1x5",
        "CORNER_TR",
        "T4_LEFT"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 5,
      "lines": 2,
      "times": 5
    },
    "limits": {
      "maxPieces": 52,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 52
        },
        {
          "stars": 2,
          "threshold": 44
        },
        {
          "stars": 3,
          "threshold": 40
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 5 time(s).",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch07-l01",
    "levelNumber": 121,
    "chapterId": "ch07",
    "slotInChapter": 1,
    "title": "Flagged",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "01001000",
        "00001000",
        "00110000",
        "00111000",
        "00000000",
        "10000001",
        "00001000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x3",
        "RECT_2x2",
        "RECT_3x3",
        "CORNER_TR",
        "RECT_3x1",
        "Z4_V",
        "RECT_2x1",
        "RECT_1x5",
        "RECT_1x4",
        "S4_V",
        "RECT_1x1",
        "PLUS5"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            4,
            2
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 10,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 8
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch07-l02",
    "levelNumber": 122,
    "chapterId": "ch07",
    "slotInChapter": 2,
    "title": "Beachhead",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000011",
        "10000001",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "10111001",
        "11000011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_V",
        "RECT_2x3",
        "RECT_3x2",
        "T4_UP",
        "CORNER_BL",
        "RECT_3x1",
        "T4_UP",
        "T4_DOWN",
        "RECT_1x4",
        "L4_C",
        "Z4_H",
        "RECT_2x3",
        "RECT_4x1",
        "T4_LEFT",
        "RECT_3x1",
        "T4_UP",
        "RECT_1x4",
        "RECT_3x3",
        "RECT_1x4"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            6,
            2
          ],
          [
            6,
            3
          ],
          [
            6,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 17
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 13
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Corner mass; reduced where big pieces can start."
    }
  },
  {
    "id": "ch07-l03",
    "levelNumber": 123,
    "chapterId": "ch07",
    "slotInChapter": 3,
    "title": "Outpost",
    "role": "introduction",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "10111101",
        "00010000",
        "00010000",
        "00000000",
        "00000000",
        "11111011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x4",
        "CORNER_BL",
        "RECT_2x3",
        "T4_RIGHT",
        "RECT_1x5",
        "RECT_2x3",
        "RECT_3x2",
        "RECT_1x2",
        "CORNER_TR",
        "RECT_3x1",
        "RECT_2x3",
        "RECT_1x4",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            2,
            3
          ],
          [
            3,
            3
          ],
          [
            4,
            3
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 11,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 11
        },
        {
          "stars": 2,
          "threshold": 9
        },
        {
          "stars": 3,
          "threshold": 8
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch07-l04",
    "levelNumber": 124,
    "chapterId": "ch07",
    "slotInChapter": 4,
    "title": "Two Fronts",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00110111",
        "00110111",
        "00110100",
        "00000000",
        "00000000",
        "00011000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_RIGHT",
        "T4_LEFT",
        "RECT_1x5",
        "RECT_1x3",
        "S4_H",
        "RECT_2x2",
        "RECT_2x2",
        "T4_DOWN",
        "RECT_5x1",
        "RECT_1x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            2,
            5
          ],
          [
            3,
            5
          ],
          [
            4,
            5
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 9,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 9
        },
        {
          "stars": 2,
          "threshold": 7
        },
        {
          "stars": 3,
          "threshold": 6
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch07-l05",
    "levelNumber": 125,
    "chapterId": "ch07",
    "slotInChapter": 5,
    "title": "Pocket",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000001",
        "11000001",
        "11100001",
        "00011000",
        "10011000",
        "11100000",
        "11100001",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x2",
        "T4_RIGHT",
        "RECT_5x1",
        "CORNER_TR",
        "S4_H",
        "RECT_4x1",
        "Z4_H",
        "RECT_1x1",
        "CORNER_TL",
        "RECT_3x3",
        "T4_LEFT",
        "T4_UP",
        "RECT_4x1",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 12
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Symmetrical quadrant blocks, reads as deliberate design."
    }
  },
  {
    "id": "ch07-l06",
    "levelNumber": 126,
    "chapterId": "ch07",
    "slotInChapter": 6,
    "title": "Enclave",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00010000",
        "00011000",
        "00111000",
        "00110000",
        "00100000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x1",
        "L4_A",
        "L4_A",
        "T4_LEFT",
        "Z4_V",
        "L4_C",
        "S4_H",
        "L4_A",
        "RECT_3x1",
        "CORNER_BR",
        "RECT_2x1",
        "S4_V"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            4,
            2
          ],
          [
            4,
            3
          ],
          [
            5,
            2
          ],
          [
            5,
            3
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 10,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 8
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Separated islands that must be bridged."
    }
  },
  {
    "id": "ch07-l07",
    "levelNumber": 127,
    "chapterId": "ch07",
    "slotInChapter": 7,
    "title": "Respite",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00011100",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TR",
        "RECT_2x3",
        "RECT_1x1",
        "L4_C",
        "CORNER_TL",
        "CORNER_TR",
        "RECT_1x1",
        "CORNER_BR",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            3,
            5
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 7,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 7
        },
        {
          "stars": 2,
          "threshold": 5
        },
        {
          "stars": 3,
          "threshold": 4
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch07-l08",
    "levelNumber": 128,
    "chapterId": "ch07",
    "slotInChapter": 8,
    "title": "Twin Outposts",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "01110000",
        "11011000",
        "11011000",
        "11011000",
        "11011000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x5",
        "T4_UP",
        "RECT_1x5",
        "RECT_2x3",
        "RECT_5x1",
        "RECT_5x1",
        "CORNER_TR",
        "L4_D",
        "RECT_3x2",
        "L4_B",
        "S4_V",
        "CORNER_TL",
        "CORNER_TL",
        "T4_LEFT",
        "RECT_3x2",
        "RECT_2x1",
        "RECT_1x2",
        "RECT_1x3"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            3,
            1
          ],
          [
            3,
            2
          ],
          [
            3,
            3
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 16,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Two towers from the floor."
    }
  },
  {
    "id": "ch07-l09",
    "levelNumber": 129,
    "chapterId": "ch07",
    "slotInChapter": 9,
    "title": "Contested",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000100",
        "00100000",
        "00100110",
        "00100110",
        "00100100",
        "00100100",
        "00100000",
        "00100100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_LEFT",
        "RECT_1x3",
        "T4_DOWN",
        "RECT_1x2",
        "RECT_4x1",
        "RECT_5x1",
        "S4_H",
        "CORNER_TL",
        "L4_B",
        "S4_H",
        "RECT_5x1",
        "RECT_1x5",
        "Z4_H",
        "RECT_1x2",
        "RECT_1x5",
        "RECT_2x1",
        "RECT_2x3",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            2,
            5
          ],
          [
            2,
            6
          ],
          [
            3,
            5
          ],
          [
            3,
            6
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 16,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Column pressure, the mirror of bandedRows."
    }
  },
  {
    "id": "ch07-l10",
    "levelNumber": 130,
    "chapterId": "ch07",
    "slotInChapter": 10,
    "title": "Salient",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111000",
        "11101000",
        "11110010",
        "11101111",
        "01111011",
        "00011101",
        "00010111",
        "00000111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x3",
        "CORNER_BL",
        "CORNER_BR",
        "CORNER_TL",
        "CORNER_TR",
        "RECT_5x1",
        "L4_B",
        "T4_LEFT",
        "RECT_1x1",
        "RECT_5x1",
        "T4_DOWN",
        "CORNER_TL",
        "RECT_1x2",
        "RECT_3x1",
        "RECT_1x1",
        "RECT_1x3",
        "S4_H",
        "T4_DOWN"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            5,
            3
          ],
          [
            5,
            4
          ],
          [
            5,
            5
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 16,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 13
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Descending stair; rewards shape reading."
    }
  },
  {
    "id": "ch07-l11",
    "levelNumber": 131,
    "chapterId": "ch07",
    "slotInChapter": 11,
    "title": "Deep Pocket",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000010",
        "10001011",
        "00000111",
        "00110000",
        "00110110",
        "00110000",
        "00011001",
        "11001001"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_RIGHT",
        "RECT_3x2",
        "S4_V",
        "L4_B",
        "L4_D",
        "Z4_H",
        "CORNER_BR",
        "RECT_2x1",
        "RECT_1x2",
        "S4_H",
        "CORNER_TR"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            3,
            2
          ],
          [
            3,
            3
          ],
          [
            4,
            2
          ],
          [
            4,
            3
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 9,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 9
        },
        {
          "stars": 2,
          "threshold": 7
        },
        {
          "stars": 3,
          "threshold": 6
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Dense shell with one comfortable landing zone."
    }
  },
  {
    "id": "ch07-l12",
    "levelNumber": 132,
    "chapterId": "ch07",
    "slotInChapter": 12,
    "title": "Rally Point",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00001000",
        "00001000",
        "00001000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x2",
        "L4_C",
        "RECT_2x2",
        "RECT_1x1",
        "CORNER_TR",
        "RECT_1x2",
        "RECT_1x3",
        "RECT_1x4",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            2,
            4
          ],
          [
            3,
            4
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 7,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 7
        },
        {
          "stars": 2,
          "threshold": 5
        },
        {
          "stars": 3,
          "threshold": 4
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch07-l13",
    "levelNumber": 133,
    "chapterId": "ch07",
    "slotInChapter": 13,
    "title": "The Banner",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11011111",
        "10001001",
        "11010001",
        "10100101",
        "01111101",
        "10110001",
        "00110010",
        "00111110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_RIGHT",
        "CORNER_BR",
        "PLUS5",
        "RECT_4x1",
        "CORNER_TL",
        "S4_H",
        "CORNER_TL",
        "RECT_4x1",
        "RECT_3x3",
        "T4_DOWN",
        "RECT_1x1",
        "RECT_2x1",
        "CORNER_BL",
        "CORNER_TR",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            4,
            1
          ],
          [
            4,
            2
          ],
          [
            4,
            3
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch07-l14",
    "levelNumber": 134,
    "chapterId": "ch07",
    "slotInChapter": 14,
    "title": "Stronghold",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01110111",
        "11111110",
        "11000011",
        "11011011",
        "11011011",
        "11000001",
        "10110111",
        "11011111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_D",
        "RECT_2x1",
        "RECT_4x1",
        "RECT_3x1",
        "T4_RIGHT",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_1x3",
        "CORNER_BL",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 9,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 9
        },
        {
          "stars": 2,
          "threshold": 7
        },
        {
          "stars": 3,
          "threshold": 6
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Border ring with a hard-to-use interior."
    }
  },
  {
    "id": "ch07-l15",
    "levelNumber": 135,
    "chapterId": "ch07",
    "slotInChapter": 15,
    "title": "Breach",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01000101",
        "00001000",
        "00010100",
        "10101010",
        "00000001",
        "10101000",
        "01011100",
        "10100000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_RIGHT",
        "RECT_2x3",
        "RECT_1x1",
        "Z4_H",
        "L4_D",
        "RECT_1x1",
        "RECT_1x1",
        "L4_A",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_1x1",
        "S4_H",
        "S4_H",
        "RECT_1x2",
        "RECT_1x3",
        "Z4_H"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            6,
            3
          ],
          [
            6,
            4
          ],
          [
            6,
            5
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 12
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch07-l16",
    "levelNumber": 136,
    "chapterId": "ch07",
    "slotInChapter": 16,
    "title": "Siege",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01011000",
        "00000000",
        "01011000",
        "01111000",
        "01111000",
        "01111000",
        "01011000",
        "01011000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_V",
        "PLUS5",
        "RECT_3x3",
        "RECT_1x4",
        "L4_C",
        "RECT_3x2",
        "Z4_H",
        "CORNER_BR",
        "L4_C",
        "CORNER_TR",
        "CORNER_TR",
        "CORNER_TR"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            3,
            2
          ],
          [
            4,
            2
          ],
          [
            5,
            2
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 10,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 8
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Vertical pillars that reward vertical fillers."
    }
  },
  {
    "id": "ch07-l17",
    "levelNumber": 137,
    "chapterId": "ch07",
    "slotInChapter": 17,
    "title": "Counterattack",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11110111",
        "00000000",
        "11001100",
        "11001100",
        "00000000",
        "00110011",
        "00110011",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_V",
        "RECT_2x1",
        "RECT_2x3",
        "Z4_H",
        "Z4_V",
        "L4_D",
        "L4_A",
        "RECT_3x1",
        "Z4_H",
        "L4_C",
        "L4_A",
        "RECT_3x1",
        "T4_RIGHT",
        "RECT_3x2"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            2,
            4
          ],
          [
            2,
            5
          ],
          [
            3,
            4
          ],
          [
            3,
            5
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 12,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 12
        },
        {
          "stars": 2,
          "threshold": 10
        },
        {
          "stars": 3,
          "threshold": 9
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Serpentine band that punishes straight-line thinking."
    }
  },
  {
    "id": "ch07-l18",
    "levelNumber": 138,
    "chapterId": "ch07",
    "slotInChapter": 18,
    "title": "Beach Landing",
    "role": "skillCheck",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111110",
        "01010111",
        "01000111",
        "11111000",
        "11010010",
        "00111110",
        "11000110",
        "00001111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "L4_C",
        "CORNER_TL",
        "T4_UP",
        "RECT_3x1",
        "RECT_2x1",
        "RECT_1x4",
        "RECT_4x1",
        "RECT_2x3",
        "CORNER_TR",
        "CORNER_BL",
        "L4_C",
        "L4_B",
        "L4_C",
        "CORNER_BR",
        "RECT_1x1",
        "RECT_1x1",
        "L4_A",
        "L4_B"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            5,
            2
          ],
          [
            5,
            3
          ],
          [
            5,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 17
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 13
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch07-l19",
    "levelNumber": 139,
    "chapterId": "ch07",
    "slotInChapter": 19,
    "title": "Last Stand",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00010101",
        "11011001",
        "10011110",
        "10011101",
        "00000010",
        "00101000",
        "10111100",
        "10100011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "PLUS5",
        "L4_D",
        "RECT_2x2",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_1x4",
        "RECT_1x2",
        "RECT_1x4",
        "L4_C",
        "S4_H",
        "L4_C",
        "L4_A",
        "CORNER_BR",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            2,
            3
          ],
          [
            2,
            4
          ],
          [
            3,
            3
          ],
          [
            3,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 10
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Dense shell with one comfortable landing zone."
    }
  },
  {
    "id": "ch07-l20",
    "levelNumber": 140,
    "chapterId": "ch07",
    "slotInChapter": 20,
    "title": "Liberation",
    "role": "boss",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10111111",
        "11111101",
        "11000011",
        "01110010",
        "11110011",
        "11000011",
        "11111011",
        "11011111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_V",
        "RECT_2x2",
        "L4_C",
        "L4_B",
        "L4_A",
        "Z4_V",
        "RECT_1x1",
        "CORNER_BL",
        "Z4_H",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_2x1",
        "CORNER_TL",
        "RECT_1x4",
        "T4_RIGHT",
        "RECT_1x1",
        "RECT_2x2",
        "CORNER_TR",
        "RECT_1x2",
        "S4_H",
        "CORNER_TR",
        "CORNER_BL",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            3,
            2
          ],
          [
            3,
            3
          ],
          [
            4,
            2
          ],
          [
            4,
            3
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 22,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 22
        },
        {
          "stars": 2,
          "threshold": 19
        },
        {
          "stars": 3,
          "threshold": 17
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Border ring with a hard-to-use interior."
    }
  },
  {
    "id": "ch08-l01",
    "levelNumber": 141,
    "chapterId": "ch08",
    "slotInChapter": 1,
    "title": "Sacred Ground",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_BR",
        "RECT_1x1",
        "T4_RIGHT",
        "RECT_3x3",
        "RECT_2x3",
        "RECT_3x2",
        "RECT_1x1",
        "CORNER_BL",
        "L4_D",
        "RECT_1x5",
        "T4_LEFT",
        "RECT_2x3",
        "RECT_4x1",
        "RECT_2x2"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 12,
      "zones": [
        [
          [
            0,
            0
          ],
          [
            0,
            1
          ],
          [
            1,
            0
          ],
          [
            1,
            1
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 12,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 1
        },
        {
          "stars": 2,
          "threshold": 2
        },
        {
          "stars": 3,
          "threshold": 3
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 12 pieces without ever filling a marked cell.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch08-l02",
    "levelNumber": 142,
    "chapterId": "ch08",
    "slotInChapter": 2,
    "title": "Do Not Touch",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000100",
        "01000000",
        "10000000",
        "10000001",
        "00010100",
        "00000000",
        "00010000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_4x1",
        "RECT_1x4",
        "RECT_3x1",
        "RECT_2x1",
        "CORNER_TR",
        "PLUS5",
        "RECT_1x2",
        "CORNER_TR",
        "RECT_2x1",
        "CORNER_BR",
        "CORNER_TL",
        "L4_D",
        "CORNER_TR",
        "T4_LEFT",
        "RECT_2x2",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 14,
      "zones": [
        [
          [
            0,
            6
          ],
          [
            0,
            7
          ],
          [
            1,
            6
          ],
          [
            1,
            7
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 1
        },
        {
          "stars": 2,
          "threshold": 2
        },
        {
          "stars": 3,
          "threshold": 3
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 14 pieces without ever filling a marked cell.",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch08-l03",
    "levelNumber": 143,
    "chapterId": "ch08",
    "slotInChapter": 3,
    "title": "Off Limits",
    "role": "introduction",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000011",
        "10000001",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "10000001",
        "11000011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_V",
        "CORNER_TR",
        "RECT_1x4",
        "Z4_H",
        "L4_B",
        "RECT_1x4",
        "RECT_3x1",
        "T4_DOWN",
        "RECT_4x1",
        "S4_H",
        "CORNER_BR",
        "T4_LEFT",
        "T4_UP",
        "L4_C",
        "T4_UP",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 14,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 3
        },
        {
          "stars": 2,
          "threshold": 4
        },
        {
          "stars": 3,
          "threshold": 5
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 14 pieces without ever filling a marked cell.",
      "tipText": "Corner mass; reduced where big pieces can start."
    }
  },
  {
    "id": "ch08-l04",
    "levelNumber": 144,
    "chapterId": "ch08",
    "slotInChapter": 4,
    "title": "Reserved",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000001",
        "00000001",
        "01100000",
        "01110000",
        "00110000",
        "00000000",
        "11000000",
        "11000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_V",
        "L4_A",
        "L4_A",
        "RECT_1x4",
        "Z4_H",
        "RECT_2x1",
        "RECT_3x1",
        "L4_D",
        "T4_DOWN",
        "T4_DOWN",
        "RECT_1x1",
        "RECT_5x1"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 10,
      "zones": [
        [
          [
            2,
            5
          ],
          [
            2,
            6
          ],
          [
            3,
            5
          ],
          [
            3,
            6
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 10,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 1
        },
        {
          "stars": 2,
          "threshold": 2
        },
        {
          "stars": 3,
          "threshold": 3
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 10 pieces without ever filling a marked cell.",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch08-l05",
    "levelNumber": 145,
    "chapterId": "ch08",
    "slotInChapter": 5,
    "title": "Keep Clear",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "11101111",
        "00000000",
        "00000000",
        "00000000",
        "10111111",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_D",
        "RECT_1x1",
        "T4_UP",
        "RECT_3x3",
        "S4_H",
        "PLUS5",
        "T4_LEFT",
        "L4_B",
        "S4_V",
        "RECT_1x2",
        "Z4_H",
        "S4_V",
        "L4_D",
        "Z4_V",
        "L4_B",
        "RECT_1x1",
        "L4_D",
        "RECT_2x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 17,
      "zones": [
        [
          [
            4,
            2
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ],
          [
            4,
            5
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 5
        },
        {
          "stars": 2,
          "threshold": 6
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 17 pieces without ever filling a marked cell.",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch08-l06",
    "levelNumber": 146,
    "chapterId": "ch08",
    "slotInChapter": 6,
    "title": "Hallowed",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "01100000",
        "01100011",
        "01100011",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x4",
        "T4_LEFT",
        "S4_H",
        "RECT_1x2",
        "RECT_5x1",
        "T4_DOWN",
        "L4_A",
        "L4_D",
        "L4_A",
        "L4_C",
        "T4_UP",
        "PLUS5",
        "L4_A",
        "S4_V",
        "CORNER_BR",
        "L4_A",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 17,
      "zones": [
        [
          [
            5,
            1
          ],
          [
            5,
            2
          ],
          [
            6,
            1
          ],
          [
            6,
            2
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 17,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 5
        },
        {
          "stars": 2,
          "threshold": 6
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 17 pieces without ever filling a marked cell.",
      "tipText": "Separated islands that must be bridged."
    }
  },
  {
    "id": "ch08-l07",
    "levelNumber": 147,
    "chapterId": "ch08",
    "slotInChapter": 7,
    "title": "Truce",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_H",
        "RECT_3x2",
        "RECT_3x1",
        "T4_DOWN",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_2x1",
        "RECT_1x3",
        "RECT_1x3",
        "CORNER_BR",
        "T4_UP",
        "RECT_1x1",
        "T4_DOWN"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 12,
      "zones": [
        [
          [
            7,
            0
          ],
          [
            7,
            1
          ],
          [
            7,
            2
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 12,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 1
        },
        {
          "stars": 2,
          "threshold": 2
        },
        {
          "stars": 3,
          "threshold": 3
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 12 pieces without ever filling a marked cell.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch08-l08",
    "levelNumber": 148,
    "chapterId": "ch08",
    "slotInChapter": 8,
    "title": "Untouchable",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00001110",
        "00001110",
        "00001110",
        "00001110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_H",
        "T4_LEFT",
        "CORNER_BR",
        "RECT_2x1",
        "CORNER_TL",
        "L4_D",
        "Z4_V",
        "RECT_1x3",
        "RECT_3x1",
        "T4_RIGHT",
        "RECT_3x2",
        "RECT_3x2",
        "RECT_3x1",
        "RECT_3x2",
        "Z4_H",
        "RECT_1x2",
        "CORNER_BR",
        "L4_D",
        "T4_UP",
        "RECT_2x2",
        "RECT_4x1",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 20,
      "zones": [
        [
          [
            3,
            2
          ],
          [
            3,
            3
          ],
          [
            4,
            2
          ],
          [
            4,
            3
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 20,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 4
        },
        {
          "stars": 2,
          "threshold": 5
        },
        {
          "stars": 3,
          "threshold": 6
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 20 pieces without ever filling a marked cell.",
      "tipText": "Two towers from the floor."
    }
  },
  {
    "id": "ch08-l09",
    "levelNumber": 149,
    "chapterId": "ch08",
    "slotInChapter": 9,
    "title": "Sanctum",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00011000",
        "00011000",
        "00000000",
        "00000000",
        "00000000",
        "01100000",
        "01100000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x1",
        "L4_A",
        "RECT_1x2",
        "L4_B",
        "CORNER_TL",
        "S4_V",
        "RECT_5x1",
        "T4_LEFT",
        "CORNER_BR",
        "RECT_1x3",
        "RECT_3x2",
        "T4_DOWN",
        "T4_LEFT",
        "Z4_H",
        "RECT_1x3",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 14,
      "zones": [
        [
          [
            3,
            4
          ],
          [
            3,
            5
          ],
          [
            4,
            4
          ],
          [
            4,
            5
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 2
        },
        {
          "stars": 2,
          "threshold": 3
        },
        {
          "stars": 3,
          "threshold": 4
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 14 pieces without ever filling a marked cell.",
      "tipText": "Separated islands that must be bridged."
    }
  },
  {
    "id": "ch08-l10",
    "levelNumber": 150,
    "chapterId": "ch08",
    "slotInChapter": 10,
    "title": "Fenced",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111101",
        "10000000",
        "10000001",
        "00000001",
        "00000001",
        "10000001",
        "10000001",
        "11111101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_5x1",
        "T4_DOWN",
        "RECT_1x1",
        "CORNER_BL",
        "RECT_3x3",
        "CORNER_BR",
        "RECT_5x1",
        "T4_RIGHT",
        "T4_UP",
        "L4_C",
        "RECT_4x1",
        "L4_A",
        "RECT_1x2",
        "RECT_2x1",
        "T4_UP",
        "L4_C"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 14,
      "zones": [
        [
          [
            3,
            0
          ],
          [
            3,
            1
          ],
          [
            4,
            0
          ],
          [
            4,
            1
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 4
        },
        {
          "stars": 2,
          "threshold": 5
        },
        {
          "stars": 3,
          "threshold": 6
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 14 pieces without ever filling a marked cell.",
      "tipText": "Border ring with a hard-to-use interior."
    }
  },
  {
    "id": "ch08-l11",
    "levelNumber": 151,
    "chapterId": "ch08",
    "slotInChapter": 11,
    "title": "Warded",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00011000",
        "00011011",
        "00000011",
        "00000000",
        "00000001",
        "00000001",
        "00011100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_4x1",
        "RECT_2x3",
        "RECT_1x5",
        "RECT_3x2",
        "RECT_2x3",
        "L4_B",
        "RECT_5x1",
        "CORNER_BL",
        "RECT_2x3",
        "T4_RIGHT",
        "RECT_1x4",
        "RECT_3x1",
        "RECT_1x1",
        "RECT_3x2"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 12,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 12,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 3
        },
        {
          "stars": 2,
          "threshold": 4
        },
        {
          "stars": 3,
          "threshold": 5
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 12 pieces without ever filling a marked cell.",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch08-l12",
    "levelNumber": 152,
    "chapterId": "ch08",
    "slotInChapter": 12,
    "title": "Preserve",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "11000111",
        "00000000",
        "00000000",
        "11011111",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x2",
        "PLUS5",
        "L4_B",
        "RECT_1x2",
        "T4_DOWN",
        "T4_LEFT",
        "RECT_1x5",
        "RECT_1x5",
        "Z4_V",
        "T4_UP",
        "T4_RIGHT",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 12,
      "zones": [
        [
          [
            2,
            2
          ],
          [
            2,
            3
          ],
          [
            2,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 12,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 3
        },
        {
          "stars": 2,
          "threshold": 4
        },
        {
          "stars": 3,
          "threshold": 5
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 12 pieces without ever filling a marked cell.",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch08-l13",
    "levelNumber": 153,
    "chapterId": "ch08",
    "slotInChapter": 13,
    "title": "Amnesty",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x3",
        "RECT_1x2",
        "RECT_2x1",
        "CORNER_TL",
        "CORNER_BR",
        "RECT_2x2",
        "Z4_V",
        "RECT_3x1",
        "RECT_2x2",
        "RECT_1x3",
        "RECT_1x1",
        "RECT_3x3",
        "CORNER_TL",
        "CORNER_TL",
        "S4_V",
        "RECT_1x3"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 14,
      "zones": [
        [
          [
            0,
            3
          ],
          [
            0,
            4
          ],
          [
            0,
            5
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 1
        },
        {
          "stars": 2,
          "threshold": 2
        },
        {
          "stars": 3,
          "threshold": 3
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 14 pieces without ever filling a marked cell.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch08-l14",
    "levelNumber": 154,
    "chapterId": "ch08",
    "slotInChapter": 14,
    "title": "Bastion",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00110000",
        "00110000",
        "00000000",
        "00000000",
        "00000001",
        "01100001",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_LEFT",
        "L4_B",
        "T4_DOWN",
        "RECT_1x3",
        "L4_B",
        "L4_C",
        "L4_C",
        "T4_DOWN",
        "RECT_2x3",
        "T4_LEFT",
        "RECT_1x5",
        "RECT_1x3",
        "S4_V",
        "S4_V",
        "L4_C",
        "RECT_1x5",
        "RECT_3x1",
        "L4_B",
        "RECT_1x2",
        "RECT_1x4"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 18,
      "zones": [
        [
          [
            4,
            5
          ],
          [
            4,
            6
          ],
          [
            5,
            5
          ],
          [
            5,
            6
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 4
        },
        {
          "stars": 2,
          "threshold": 5
        },
        {
          "stars": 3,
          "threshold": 6
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 18 pieces without ever filling a marked cell.",
      "tipText": "Separated islands that must be bridged."
    }
  },
  {
    "id": "ch08-l15",
    "levelNumber": 155,
    "chapterId": "ch08",
    "slotInChapter": 15,
    "title": "Guarded",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "11101110",
        "11101110",
        "11101110",
        "11101110",
        "11101110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x2",
        "RECT_3x3",
        "L4_B",
        "RECT_3x3",
        "CORNER_BL",
        "CORNER_BL",
        "RECT_1x4",
        "PLUS5",
        "L4_B",
        "RECT_3x3",
        "RECT_1x2",
        "T4_RIGHT",
        "S4_V",
        "RECT_3x2"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 12,
      "zones": [
        [
          [
            1,
            3
          ],
          [
            1,
            4
          ],
          [
            2,
            3
          ],
          [
            2,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 12,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 5
        },
        {
          "stars": 2,
          "threshold": 6
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 12 pieces without ever filling a marked cell.",
      "tipText": "Two towers from the floor."
    }
  },
  {
    "id": "ch08-l16",
    "levelNumber": 156,
    "chapterId": "ch08",
    "slotInChapter": 16,
    "title": "Inviolate",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00010000",
        "00001000",
        "00000100",
        "00000000",
        "01000000",
        "00101110",
        "00000000",
        "10010000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "RECT_1x5",
        "RECT_2x1",
        "L4_B",
        "RECT_3x1",
        "RECT_3x1",
        "Z4_H",
        "RECT_3x2",
        "Z4_H",
        "CORNER_TL",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 9,
      "zones": [
        [
          [
            3,
            2
          ],
          [
            3,
            3
          ],
          [
            4,
            2
          ],
          [
            4,
            3
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 9,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 0
        },
        {
          "stars": 2,
          "threshold": 1
        },
        {
          "stars": 3,
          "threshold": 2
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 9 pieces without ever filling a marked cell.",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch08-l17",
    "levelNumber": 157,
    "chapterId": "ch08",
    "slotInChapter": 17,
    "title": "Standing Stones",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111110",
        "00000000",
        "11000000",
        "11001100",
        "00000000",
        "00110011",
        "00110011",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x2",
        "RECT_3x2",
        "L4_B",
        "RECT_5x1",
        "Z4_H",
        "RECT_3x3",
        "T4_LEFT",
        "T4_DOWN",
        "RECT_1x2",
        "RECT_2x3",
        "T4_DOWN"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 9,
      "zones": [
        [
          [
            2,
            3
          ],
          [
            2,
            4
          ],
          [
            2,
            5
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 9,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 2
        },
        {
          "stars": 2,
          "threshold": 3
        },
        {
          "stars": 3,
          "threshold": 4
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 9 pieces without ever filling a marked cell.",
      "tipText": "Serpentine band that punishes straight-line thinking."
    }
  },
  {
    "id": "ch08-l18",
    "levelNumber": 158,
    "chapterId": "ch08",
    "slotInChapter": 18,
    "title": "The Vigil",
    "role": "skillCheck",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "11000000",
        "11000000",
        "00001100",
        "01101100",
        "11101111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_BR",
        "RECT_3x2",
        "L4_B",
        "L4_C",
        "CORNER_BL",
        "RECT_5x1",
        "RECT_3x1",
        "RECT_1x1",
        "CORNER_TR",
        "RECT_1x1",
        "CORNER_BR",
        "Z4_H",
        "T4_UP",
        "RECT_1x4",
        "CORNER_BR",
        "Z4_H"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 14,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 14,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 2
        },
        {
          "stars": 2,
          "threshold": 3
        },
        {
          "stars": 3,
          "threshold": 4
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 14 pieces without ever filling a marked cell.",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch08-l19",
    "levelNumber": 159,
    "chapterId": "ch08",
    "slotInChapter": 19,
    "title": "Long Watch",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01000100",
        "00100000",
        "10010000",
        "00000100",
        "00000100",
        "00111001",
        "00000000",
        "00001000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_DOWN",
        "RECT_1x5",
        "Z4_H",
        "RECT_1x3",
        "RECT_3x2",
        "RECT_2x3",
        "S4_V",
        "RECT_5x1",
        "S4_V",
        "S4_H",
        "PLUS5",
        "RECT_2x1",
        "L4_D",
        "RECT_2x2",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 13,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 13,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 2
        },
        {
          "stars": 2,
          "threshold": 3
        },
        {
          "stars": 3,
          "threshold": 4
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 13 pieces without ever filling a marked cell.",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch08-l20",
    "levelNumber": 160,
    "chapterId": "ch08",
    "slotInChapter": 20,
    "title": "The Fortress",
    "role": "boss",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "S4_V",
        "T4_RIGHT",
        "S4_H",
        "RECT_2x3",
        "T4_RIGHT",
        "RECT_3x2",
        "S4_V",
        "L4_B",
        "Z4_V",
        "RECT_1x1",
        "RECT_3x1",
        "PLUS5",
        "T4_RIGHT",
        "RECT_1x4",
        "RECT_1x1",
        "CORNER_TL",
        "L4_A",
        "RECT_2x2",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 18,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 3
        },
        {
          "stars": 2,
          "threshold": 4
        },
        {
          "stars": 3,
          "threshold": 5
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 18 pieces without ever filling a marked cell.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch09-l01",
    "levelNumber": 161,
    "chapterId": "ch09",
    "slotInChapter": 1,
    "title": "Hold Fast",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_H",
        "Z4_V",
        "RECT_3x1",
        "T4_DOWN",
        "CORNER_TL",
        "CORNER_TR",
        "RECT_2x2",
        "Z4_H",
        "RECT_2x3",
        "CORNER_TR",
        "RECT_1x3",
        "CORNER_BL",
        "CORNER_BL",
        "RECT_1x1",
        "L4_D",
        "T4_DOWN",
        "RECT_1x3",
        "RECT_1x1",
        "RECT_1x3",
        "CORNER_TL"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 18
    },
    "limits": {
      "maxPieces": 18,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 3
        },
        {
          "stars": 2,
          "threshold": 4
        },
        {
          "stars": 3,
          "threshold": 5
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 18 pieces without topping out.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch09-l02",
    "levelNumber": 162,
    "chapterId": "ch09",
    "slotInChapter": 2,
    "title": "Standing Room",
    "role": "tutorial",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01000000",
        "00000000",
        "00000001",
        "01001000",
        "01010010",
        "00100000",
        "00100000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_5x1",
        "RECT_3x2",
        "S4_V",
        "L4_B",
        "L4_B",
        "S4_V",
        "RECT_1x4",
        "CORNER_BR",
        "L4_C",
        "CORNER_TL",
        "T4_RIGHT",
        "L4_A",
        "RECT_5x1",
        "RECT_2x2",
        "T4_UP",
        "L4_A",
        "L4_B",
        "CORNER_BL",
        "RECT_3x3",
        "PLUS5",
        "RECT_1x5",
        "RECT_1x3"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 20
    },
    "limits": {
      "maxPieces": 20,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 7
        },
        {
          "stars": 2,
          "threshold": 8
        },
        {
          "stars": 3,
          "threshold": 9
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 20 pieces without topping out.",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch09-l03",
    "levelNumber": 163,
    "chapterId": "ch09",
    "slotInChapter": 3,
    "title": "Endure",
    "role": "introduction",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000011",
        "10000001",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "10000001",
        "11000011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_V",
        "PLUS5",
        "CORNER_BL",
        "RECT_4x1",
        "RECT_3x1",
        "RECT_1x3",
        "RECT_2x3",
        "RECT_2x2",
        "RECT_3x1",
        "RECT_5x1",
        "RECT_1x4",
        "RECT_1x3",
        "Z4_V",
        "RECT_1x3",
        "L4_A",
        "RECT_5x1",
        "CORNER_TL",
        "RECT_1x2",
        "T4_LEFT",
        "L4_C",
        "CORNER_BL",
        "RECT_3x2",
        "L4_D",
        "S4_H"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 22
    },
    "limits": {
      "maxPieces": 22,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 6
        },
        {
          "stars": 2,
          "threshold": 7
        },
        {
          "stars": 3,
          "threshold": 8
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 22 pieces without topping out.",
      "tipText": "Corner mass; reduced where big pieces can start."
    }
  },
  {
    "id": "ch09-l04",
    "levelNumber": 164,
    "chapterId": "ch09",
    "slotInChapter": 4,
    "title": "Long Haul",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "11000001",
        "11000011",
        "00000011",
        "00000111",
        "00000110",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_V",
        "RECT_1x2",
        "RECT_3x3",
        "CORNER_BR",
        "Z4_H",
        "CORNER_BR",
        "T4_UP",
        "RECT_5x1",
        "RECT_1x5",
        "S4_V",
        "Z4_H",
        "RECT_5x1",
        "T4_LEFT",
        "L4_C",
        "RECT_1x2",
        "RECT_1x4",
        "RECT_3x1",
        "RECT_1x4",
        "L4_A",
        "CORNER_TR",
        "RECT_2x1",
        "RECT_1x1",
        "T4_UP",
        "T4_RIGHT",
        "RECT_1x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 24
    },
    "limits": {
      "maxPieces": 24,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 7
        },
        {
          "stars": 2,
          "threshold": 8
        },
        {
          "stars": 3,
          "threshold": 9
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 24 pieces without topping out.",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch09-l05",
    "levelNumber": 165,
    "chapterId": "ch09",
    "slotInChapter": 5,
    "title": "Trench",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "11111110",
        "00000000",
        "00000000",
        "11111101",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_RIGHT",
        "L4_D",
        "L4_D",
        "S4_H",
        "L4_A",
        "Z4_H",
        "Z4_H",
        "RECT_2x3",
        "L4_C",
        "RECT_4x1",
        "RECT_1x4",
        "RECT_3x2",
        "RECT_4x1",
        "RECT_2x1",
        "RECT_4x1",
        "RECT_1x2",
        "T4_DOWN",
        "L4_A",
        "L4_B",
        "T4_LEFT",
        "RECT_1x4",
        "RECT_1x1",
        "T4_UP",
        "S4_H",
        "T4_LEFT",
        "T4_UP",
        "CORNER_BL",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 26
    },
    "limits": {
      "maxPieces": 26,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 9
        },
        {
          "stars": 2,
          "threshold": 10
        },
        {
          "stars": 3,
          "threshold": 11
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 26 pieces without topping out.",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch09-l06",
    "levelNumber": 166,
    "chapterId": "ch09",
    "slotInChapter": 6,
    "title": "Siege Line",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00110010",
        "00110010",
        "00110010",
        "00110010",
        "00110010",
        "00000000",
        "00110010",
        "00110010"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_5x1",
        "T4_LEFT",
        "Z4_V",
        "L4_C",
        "Z4_V",
        "CORNER_BL",
        "RECT_2x1",
        "CORNER_BR",
        "S4_V",
        "RECT_2x3",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_4x1",
        "RECT_1x5",
        "RECT_3x2",
        "RECT_5x1",
        "RECT_1x5",
        "RECT_2x1",
        "L4_D",
        "RECT_3x2",
        "RECT_3x1",
        "RECT_3x2",
        "RECT_2x1",
        "CORNER_TR",
        "RECT_1x4",
        "S4_V",
        "RECT_2x1",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 26
    },
    "limits": {
      "maxPieces": 26,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 26 pieces without topping out.",
      "tipText": "Vertical pillars that reward vertical fillers."
    }
  },
  {
    "id": "ch09-l07",
    "levelNumber": 167,
    "chapterId": "ch09",
    "slotInChapter": 7,
    "title": "Catch Breath",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00010010",
        "00000010",
        "00000000",
        "00000001",
        "01001000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x2",
        "RECT_1x1",
        "RECT_1x1",
        "L4_A",
        "L4_C",
        "RECT_5x1",
        "RECT_3x1",
        "T4_DOWN",
        "RECT_2x1",
        "RECT_1x1",
        "CORNER_BL",
        "T4_DOWN",
        "RECT_1x3",
        "RECT_2x2",
        "CORNER_BR",
        "L4_C",
        "RECT_2x2",
        "RECT_4x1",
        "RECT_1x2",
        "RECT_3x1",
        "RECT_2x2",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 20
    },
    "limits": {
      "maxPieces": 20,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 4
        },
        {
          "stars": 2,
          "threshold": 5
        },
        {
          "stars": 3,
          "threshold": 6
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 20 pieces without topping out.",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch09-l08",
    "levelNumber": 168,
    "chapterId": "ch09",
    "slotInChapter": 8,
    "title": "Attrition",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11100001",
        "11100001",
        "10000001",
        "00000000",
        "00000001",
        "00000001",
        "00000001",
        "11100000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "S4_H",
        "L4_C",
        "RECT_2x3",
        "RECT_3x1",
        "T4_DOWN",
        "RECT_1x2",
        "RECT_3x1",
        "L4_C",
        "T4_DOWN",
        "RECT_1x1",
        "RECT_3x2",
        "S4_V",
        "RECT_1x4",
        "L4_D",
        "RECT_4x1",
        "T4_LEFT",
        "L4_B",
        "RECT_2x3",
        "RECT_2x2",
        "S4_V",
        "Z4_V",
        "RECT_3x1",
        "RECT_3x1",
        "CORNER_BR",
        "CORNER_TL",
        "RECT_4x1",
        "L4_C",
        "T4_UP",
        "RECT_1x2"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 28
    },
    "limits": {
      "maxPieces": 28,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 28 pieces without topping out.",
      "tipText": "Symmetrical quadrant blocks, reads as deliberate design."
    }
  },
  {
    "id": "ch09-l09",
    "levelNumber": 169,
    "chapterId": "ch09",
    "slotInChapter": 9,
    "title": "Mud",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00011000",
        "00111100",
        "01111110",
        "01111110",
        "00110100",
        "00001000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_2x3",
        "RECT_4x1",
        "L4_A",
        "S4_V",
        "Z4_H",
        "T4_LEFT",
        "RECT_5x1",
        "RECT_1x2",
        "Z4_H",
        "L4_C",
        "L4_D",
        "Z4_V",
        "S4_V",
        "Z4_H",
        "RECT_3x2",
        "CORNER_TR",
        "L4_B",
        "S4_V",
        "RECT_2x2",
        "S4_V",
        "S4_H",
        "RECT_1x1",
        "T4_UP",
        "RECT_1x4",
        "CORNER_TL",
        "CORNER_TL",
        "T4_DOWN",
        "S4_H",
        "L4_D",
        "L4_A"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 28
    },
    "limits": {
      "maxPieces": 28,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 11
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 28 pieces without topping out.",
      "tipText": "Central lump that splits the board."
    }
  },
  {
    "id": "ch09-l10",
    "levelNumber": 170,
    "chapterId": "ch09",
    "slotInChapter": 10,
    "title": "Rubble",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10001000",
        "00010001",
        "10000010",
        "01010101",
        "10101010",
        "00000101",
        "10101000",
        "00010101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_UP",
        "RECT_2x2",
        "Z4_H",
        "T4_UP",
        "T4_DOWN",
        "L4_C",
        "T4_DOWN",
        "RECT_2x2",
        "RECT_1x3",
        "RECT_1x5",
        "CORNER_TR",
        "RECT_1x5",
        "CORNER_TL",
        "CORNER_BL",
        "S4_H",
        "T4_LEFT",
        "RECT_2x3",
        "RECT_1x1",
        "RECT_2x1",
        "S4_H",
        "CORNER_BR",
        "RECT_1x3",
        "PLUS5",
        "T4_UP",
        "T4_DOWN",
        "T4_LEFT",
        "PLUS5",
        "RECT_1x5",
        "L4_C",
        "PLUS5",
        "RECT_1x3",
        "L4_C"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 30
    },
    "limits": {
      "maxPieces": 30,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 11
        },
        {
          "stars": 2,
          "threshold": 12
        },
        {
          "stars": 3,
          "threshold": 13
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 30 pieces without topping out.",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch09-l11",
    "levelNumber": 171,
    "chapterId": "ch09",
    "slotInChapter": 11,
    "title": "Grit",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000110",
        "10001100",
        "00011000",
        "00110001",
        "01100011",
        "11000110",
        "10001100",
        "00011000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_B",
        "T4_UP",
        "L4_D",
        "RECT_3x2",
        "T4_UP",
        "CORNER_BL",
        "T4_LEFT",
        "Z4_V",
        "RECT_1x1",
        "PLUS5",
        "Z4_H",
        "RECT_1x5",
        "RECT_1x5",
        "S4_V",
        "S4_H",
        "PLUS5",
        "T4_LEFT",
        "RECT_1x1",
        "S4_V",
        "RECT_3x1",
        "RECT_1x4",
        "S4_H",
        "Z4_H",
        "T4_UP",
        "L4_C",
        "RECT_2x2",
        "RECT_1x2",
        "RECT_1x4",
        "L4_A",
        "CORNER_BL",
        "CORNER_TL",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 30
    },
    "limits": {
      "maxPieces": 30,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 30 pieces without topping out.",
      "tipText": "Diagonal mass; the worst fit for axis-aligned pieces."
    }
  },
  {
    "id": "ch09-l12",
    "levelNumber": 172,
    "chapterId": "ch09",
    "slotInChapter": 12,
    "title": "Hard March",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11110001",
        "00110010",
        "11101011",
        "11110101",
        "01000101",
        "11101010",
        "01000110",
        "10010101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_V",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_1x1",
        "RECT_5x1",
        "L4_B",
        "CORNER_BR",
        "RECT_1x1",
        "RECT_1x2",
        "T4_UP",
        "RECT_1x3",
        "RECT_2x1",
        "S4_H",
        "Z4_V",
        "RECT_4x1",
        "CORNER_TL",
        "Z4_V",
        "RECT_1x5",
        "RECT_5x1",
        "CORNER_BL",
        "L4_D",
        "RECT_5x1",
        "RECT_2x3",
        "RECT_2x1",
        "RECT_4x1",
        "PLUS5",
        "L4_A",
        "RECT_1x1",
        "RECT_4x1",
        "S4_V",
        "T4_RIGHT",
        "CORNER_TL",
        "RECT_5x1",
        "RECT_3x2"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 32
    },
    "limits": {
      "maxPieces": 32,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 32 pieces without topping out.",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch09-l13",
    "levelNumber": 173,
    "chapterId": "ch09",
    "slotInChapter": 13,
    "title": "Resupply",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000000",
        "11011000",
        "11111000",
        "11100000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x2",
        "CORNER_BL",
        "T4_LEFT",
        "T4_DOWN",
        "RECT_2x1",
        "RECT_1x1",
        "L4_C",
        "RECT_1x2",
        "RECT_1x1",
        "RECT_2x1",
        "L4_C",
        "RECT_2x1",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_2x2",
        "RECT_2x2",
        "RECT_1x3",
        "T4_UP",
        "Z4_V",
        "L4_B",
        "RECT_1x1",
        "RECT_1x1",
        "CORNER_BR",
        "RECT_3x1",
        "RECT_1x1",
        "L4_A"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 24
    },
    "limits": {
      "maxPieces": 24,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 6
        },
        {
          "stars": 2,
          "threshold": 7
        },
        {
          "stars": 3,
          "threshold": 8
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 24 pieces without topping out.",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch09-l14",
    "levelNumber": 174,
    "chapterId": "ch09",
    "slotInChapter": 14,
    "title": "War of Nerves",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10101000",
        "10000110",
        "10000001",
        "10000101",
        "10000110",
        "00101010",
        "11111110",
        "10000101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TL",
        "RECT_2x1",
        "L4_C",
        "PLUS5",
        "L4_C",
        "RECT_1x3",
        "L4_A",
        "RECT_4x1",
        "L4_C",
        "CORNER_BR",
        "RECT_1x3",
        "L4_D",
        "RECT_4x1",
        "RECT_4x1",
        "RECT_4x1",
        "RECT_2x2",
        "PLUS5",
        "RECT_1x3",
        "T4_DOWN",
        "L4_D",
        "RECT_1x2",
        "RECT_3x1",
        "CORNER_BL",
        "T4_DOWN",
        "RECT_2x3",
        "RECT_5x1",
        "RECT_4x1",
        "RECT_3x1",
        "T4_RIGHT",
        "RECT_4x1",
        "L4_B",
        "S4_H",
        "CORNER_TR",
        "RECT_4x1",
        "CORNER_BR",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 34
    },
    "limits": {
      "maxPieces": 34,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 16
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 34 pieces without topping out.",
      "tipText": "Dense shell with one comfortable landing zone."
    }
  },
  {
    "id": "ch09-l15",
    "levelNumber": 175,
    "chapterId": "ch09",
    "slotInChapter": 15,
    "title": "Bleed",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111110",
        "11111011",
        "11000011",
        "11000011",
        "11000011",
        "00000011",
        "11111101",
        "11011111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x2",
        "T4_DOWN",
        "T4_LEFT",
        "RECT_1x2",
        "T4_DOWN",
        "RECT_2x2",
        "RECT_1x1",
        "L4_D",
        "Z4_V",
        "RECT_3x1",
        "PLUS5",
        "CORNER_BL",
        "S4_V",
        "RECT_1x3",
        "T4_RIGHT",
        "RECT_5x1",
        "RECT_1x1",
        "L4_C",
        "Z4_V",
        "PLUS5",
        "L4_B",
        "S4_H",
        "RECT_3x1",
        "L4_C",
        "RECT_3x2",
        "RECT_1x2",
        "L4_C",
        "CORNER_TL",
        "RECT_1x3",
        "Z4_H",
        "PLUS5",
        "L4_D",
        "CORNER_TR",
        "Z4_H",
        "RECT_1x1",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 34
    },
    "limits": {
      "maxPieces": 34,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 17
        },
        {
          "stars": 3,
          "threshold": 18
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 34 pieces without topping out.",
      "tipText": "Border ring with a hard-to-use interior."
    }
  },
  {
    "id": "ch09-l16",
    "levelNumber": 176,
    "chapterId": "ch09",
    "slotInChapter": 16,
    "title": "Last Gasp",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01111111",
        "00000000",
        "11001100",
        "11001100",
        "00000000",
        "00110011",
        "00110011",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_A",
        "T4_LEFT",
        "CORNER_BR",
        "RECT_1x3",
        "Z4_V",
        "S4_H",
        "L4_A",
        "Z4_H",
        "RECT_5x1",
        "CORNER_BR",
        "RECT_1x1",
        "RECT_1x2",
        "T4_LEFT",
        "RECT_2x1",
        "RECT_1x4",
        "RECT_1x1",
        "T4_RIGHT",
        "RECT_1x5",
        "Z4_H",
        "RECT_5x1",
        "CORNER_BL",
        "T4_LEFT",
        "RECT_1x4",
        "CORNER_TR",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_1x1",
        "S4_V",
        "PLUS5",
        "PLUS5",
        "CORNER_TL",
        "RECT_4x1",
        "RECT_1x5",
        "CORNER_TL",
        "S4_H",
        "T4_DOWN",
        "RECT_3x1",
        "L4_B"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 36
    },
    "limits": {
      "maxPieces": 36,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 13
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 36 pieces without topping out.",
      "tipText": "Serpentine band that punishes straight-line thinking."
    }
  },
  {
    "id": "ch09-l17",
    "levelNumber": 177,
    "chapterId": "ch09",
    "slotInChapter": 17,
    "title": "Iron Will",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "11110000",
        "11110000",
        "11110000",
        "11110000",
        "11110000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "Z4_V",
        "RECT_3x3",
        "Z4_H",
        "L4_C",
        "Z4_V",
        "Z4_H",
        "S4_H",
        "RECT_1x2",
        "L4_B",
        "T4_DOWN",
        "RECT_1x4",
        "L4_D",
        "L4_A",
        "PLUS5",
        "Z4_H",
        "CORNER_TL",
        "RECT_3x2",
        "L4_B",
        "Z4_H",
        "RECT_1x1",
        "CORNER_BL",
        "T4_UP",
        "CORNER_TL",
        "T4_RIGHT",
        "RECT_2x1",
        "T4_LEFT",
        "T4_RIGHT",
        "CORNER_TR",
        "T4_UP",
        "RECT_1x5",
        "PLUS5",
        "Z4_H",
        "RECT_1x3",
        "S4_H",
        "RECT_1x1",
        "RECT_1x5",
        "CORNER_TL",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 36
    },
    "limits": {
      "maxPieces": 36,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 16
        },
        {
          "stars": 2,
          "threshold": 17
        },
        {
          "stars": 3,
          "threshold": 18
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 36 pieces without topping out.",
      "tipText": "Two towers from the floor."
    }
  },
  {
    "id": "ch09-l18",
    "levelNumber": 178,
    "chapterId": "ch09",
    "slotInChapter": 18,
    "title": "The Long Night",
    "role": "skillCheck",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01011100",
        "01111101",
        "01001101",
        "11110000",
        "11110100",
        "10010011",
        "11101000",
        "11010111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_BR",
        "S4_V",
        "T4_RIGHT",
        "RECT_1x1",
        "Z4_V",
        "RECT_2x1",
        "RECT_2x3",
        "RECT_2x2",
        "RECT_2x1",
        "L4_C",
        "RECT_1x2",
        "RECT_1x3",
        "RECT_1x4",
        "RECT_1x2",
        "L4_D",
        "L4_D",
        "RECT_1x4",
        "RECT_4x1",
        "RECT_2x3",
        "L4_D",
        "RECT_1x5",
        "RECT_2x1",
        "T4_DOWN",
        "RECT_1x2",
        "RECT_1x3",
        "RECT_3x2",
        "CORNER_BL",
        "Z4_V",
        "RECT_1x1",
        "L4_A",
        "CORNER_BL",
        "S4_H",
        "RECT_3x1",
        "L4_A",
        "T4_LEFT",
        "RECT_2x1",
        "RECT_2x1",
        "RECT_2x1",
        "RECT_1x2",
        "S4_H"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 38
    },
    "limits": {
      "maxPieces": 38,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 15
        },
        {
          "stars": 2,
          "threshold": 16
        },
        {
          "stars": 3,
          "threshold": 17
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 38 pieces without topping out.",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch09-l19",
    "levelNumber": 179,
    "chapterId": "ch09",
    "slotInChapter": 19,
    "title": "No Quarter",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01011010",
        "11011011",
        "11110001",
        "00110010",
        "00110011",
        "11000111",
        "11101101",
        "00011110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x1",
        "S4_V",
        "T4_LEFT",
        "RECT_2x2",
        "RECT_2x2",
        "RECT_1x4",
        "RECT_1x3",
        "Z4_H",
        "L4_D",
        "S4_V",
        "T4_DOWN",
        "S4_H",
        "RECT_4x1",
        "RECT_1x4",
        "CORNER_BR",
        "T4_LEFT",
        "PLUS5",
        "L4_C",
        "S4_V",
        "RECT_2x2",
        "RECT_4x1",
        "RECT_4x1",
        "S4_V",
        "RECT_2x1",
        "RECT_1x5",
        "CORNER_TR",
        "S4_V",
        "T4_RIGHT",
        "L4_C",
        "PLUS5",
        "S4_H",
        "CORNER_TL",
        "Z4_V",
        "S4_H",
        "S4_H",
        "RECT_1x1",
        "Z4_H",
        "T4_UP",
        "CORNER_BR",
        "T4_LEFT",
        "CORNER_TL",
        "CORNER_BL"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 40
    },
    "limits": {
      "maxPieces": 40,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 17
        },
        {
          "stars": 2,
          "threshold": 18
        },
        {
          "stars": 3,
          "threshold": 19
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 40 pieces without topping out.",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch09-l20",
    "levelNumber": 180,
    "chapterId": "ch09",
    "slotInChapter": 20,
    "title": "Endurance",
    "role": "boss",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01111100",
        "10011001",
        "11100111",
        "11110011",
        "11010000",
        "00111010",
        "01010011",
        "10111110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_B",
        "S4_H",
        "T4_LEFT",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_1x2",
        "Z4_H",
        "T4_DOWN",
        "RECT_3x2",
        "CORNER_BR",
        "RECT_1x4",
        "RECT_1x5",
        "RECT_1x5",
        "L4_B",
        "RECT_2x1",
        "S4_H",
        "Z4_V",
        "L4_C",
        "T4_UP",
        "Z4_H",
        "CORNER_BL",
        "RECT_1x3",
        "RECT_1x3",
        "RECT_3x1",
        "PLUS5",
        "L4_D",
        "RECT_1x3",
        "T4_DOWN",
        "S4_V",
        "L4_C",
        "T4_RIGHT",
        "RECT_1x5",
        "T4_RIGHT",
        "RECT_4x1",
        "RECT_1x4",
        "RECT_4x1",
        "RECT_1x2",
        "CORNER_BR",
        "CORNER_TL",
        "CORNER_BR",
        "T4_LEFT",
        "CORNER_TL",
        "RECT_1x4",
        "T4_RIGHT",
        "PLUS5",
        "RECT_2x1",
        "RECT_2x3"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 45
    },
    "limits": {
      "maxPieces": 45,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 19
        },
        {
          "stars": 2,
          "threshold": 20
        },
        {
          "stars": 3,
          "threshold": 21
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 45 pieces without topping out.",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch10-l01",
    "levelNumber": 181,
    "chapterId": "ch10",
    "slotInChapter": 1,
    "title": "Recall",
    "role": "introduction",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000100",
        "10000000",
        "00011010",
        "00000000",
        "01001001",
        "00000100",
        "10000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x4",
        "RECT_5x1",
        "L4_D",
        "S4_H",
        "T4_UP",
        "RECT_2x3",
        "CORNER_TL",
        "T4_RIGHT",
        "PLUS5",
        "RECT_1x4",
        "Z4_V",
        "S4_V",
        "RECT_3x3",
        "RECT_2x3",
        "L4_A",
        "RECT_1x5",
        "RECT_3x2",
        "RECT_3x2",
        "CORNER_BL",
        "Z4_H",
        "T4_LEFT",
        "L4_B",
        "RECT_5x1",
        "PLUS5",
        "CORNER_BR",
        "Z4_V",
        "RECT_1x2",
        "Z4_V",
        "RECT_4x1",
        "CORNER_BR",
        "L4_C",
        "CORNER_BR",
        "CORNER_TR",
        "CORNER_TL",
        "RECT_1x5",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 12
    },
    "limits": {
      "maxPieces": 34,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 34
        },
        {
          "stars": 2,
          "threshold": 29
        },
        {
          "stars": 3,
          "threshold": 26
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 12 lines (rows and columns both count).",
      "tipText": "Loose debris; punishes careless wide pieces."
    }
  },
  {
    "id": "ch10-l02",
    "levelNumber": 182,
    "chapterId": "ch10",
    "slotInChapter": 2,
    "title": "Double Vision",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "11101111",
        "00000000",
        "10111111",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x1",
        "RECT_1x4",
        "RECT_1x4",
        "RECT_1x5",
        "S4_H",
        "RECT_2x3",
        "RECT_4x1",
        "RECT_1x4",
        "RECT_2x3",
        "CORNER_BL",
        "RECT_4x1",
        "RECT_1x5",
        "RECT_2x2",
        "T4_RIGHT",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_4x1",
        "RECT_1x3",
        "S4_H",
        "RECT_2x1",
        "T4_UP",
        "CORNER_TL",
        "T4_RIGHT",
        "RECT_1x3",
        "RECT_1x3",
        "RECT_1x2",
        "RECT_1x1",
        "S4_H",
        "RECT_1x3",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_2x1",
        "RECT_2x1",
        "PLUS5",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_3x1",
        "CORNER_TL",
        "T4_RIGHT"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 2,
      "lines": 3,
      "times": 2
    },
    "limits": {
      "maxPieces": 40,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 40
        },
        {
          "stars": 2,
          "threshold": 34
        },
        {
          "stars": 3,
          "threshold": 31
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 3+ lines with a single placement, 2 time(s).",
      "tipText": "Near-complete rows invite deliberate row finishes."
    }
  },
  {
    "id": "ch10-l03",
    "levelNumber": 183,
    "chapterId": "ch10",
    "slotInChapter": 3,
    "title": "Steady Count",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000011",
        "10000001",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "10000001",
        "11000011"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_4x1",
        "RECT_3x2",
        "RECT_3x3",
        "S4_H",
        "RECT_2x1",
        "RECT_1x2",
        "L4_B",
        "L4_C",
        "RECT_2x3",
        "CORNER_TL",
        "L4_C",
        "CORNER_TL",
        "S4_V",
        "RECT_4x1",
        "T4_RIGHT",
        "T4_LEFT",
        "L4_A",
        "Z4_V",
        "Z4_H",
        "L4_B",
        "CORNER_TL",
        "RECT_1x3",
        "RECT_3x1",
        "RECT_1x4",
        "CORNER_TL",
        "RECT_1x2",
        "RECT_2x2",
        "RECT_1x1",
        "RECT_2x3",
        "RECT_1x3",
        "CORNER_TL",
        "T4_RIGHT",
        "CORNER_BR"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 9
    },
    "limits": {
      "maxPieces": 31,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 31
        },
        {
          "stars": 2,
          "threshold": 26
        },
        {
          "stars": 3,
          "threshold": 24
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 9 lines. Over-clearing fails the level.",
      "tipText": "Corner mass; reduced where big pieces can start."
    }
  },
  {
    "id": "ch10-l04",
    "levelNumber": 184,
    "chapterId": "ch10",
    "slotInChapter": 4,
    "title": "Held Breath",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_3x2",
        "L4_A",
        "RECT_2x2",
        "CORNER_BR",
        "L4_C",
        "CORNER_BL",
        "RECT_1x1",
        "CORNER_TL",
        "RECT_1x1",
        "CORNER_BR",
        "RECT_1x3",
        "RECT_1x5",
        "CORNER_TL",
        "CORNER_BL",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 1
    },
    "limits": {
      "maxPieces": 15,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 15
        },
        {
          "stars": 2,
          "threshold": 14
        },
        {
          "stars": 3,
          "threshold": 12
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 1 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch10-l05",
    "levelNumber": 185,
    "chapterId": "ch10",
    "slotInChapter": 5,
    "title": "Nightshift",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01101100",
        "11100101",
        "00011101",
        "01000101",
        "01101011",
        "11101001",
        "01010101",
        "11011100"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_C",
        "RECT_5x1",
        "RECT_3x1",
        "S4_V",
        "RECT_1x5",
        "RECT_4x1",
        "RECT_1x2",
        "RECT_1x3",
        "L4_B",
        "L4_A",
        "Z4_V",
        "RECT_1x4",
        "T4_UP",
        "S4_H",
        "RECT_1x4",
        "CORNER_TL",
        "RECT_5x1",
        "S4_V",
        "Z4_H",
        "CORNER_TR",
        "S4_H",
        "CORNER_BR",
        "T4_RIGHT",
        "RECT_2x1",
        "T4_UP",
        "S4_H",
        "RECT_1x5",
        "RECT_2x2",
        "CORNER_BL",
        "L4_B",
        "RECT_3x1",
        "CORNER_BR",
        "T4_RIGHT",
        "RECT_3x1",
        "RECT_2x2",
        "RECT_2x3"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 34
    },
    "limits": {
      "maxPieces": 34,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 14
        },
        {
          "stars": 2,
          "threshold": 15
        },
        {
          "stars": 3,
          "threshold": 16
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 34 pieces without topping out.",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch10-l06",
    "levelNumber": 186,
    "chapterId": "ch10",
    "slotInChapter": 6,
    "title": "Quiet Fury",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "11000000",
        "11000011",
        "00000011",
        "00000000",
        "11000001",
        "11011001"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "L4_A",
        "RECT_3x1",
        "S4_H",
        "S4_H",
        "T4_UP",
        "T4_UP",
        "CORNER_BR",
        "L4_D",
        "RECT_1x2",
        "RECT_1x1",
        "CORNER_TR",
        "L4_D",
        "CORNER_BR",
        "RECT_1x2",
        "RECT_3x3",
        "RECT_2x3",
        "T4_RIGHT",
        "Z4_V",
        "RECT_1x4",
        "L4_B",
        "S4_V",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_2x1",
        "PLUS5",
        "RECT_3x1",
        "RECT_3x1",
        "RECT_3x1",
        "L4_A"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 4
    },
    "limits": {
      "maxPieces": 27,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 27
        },
        {
          "stars": 2,
          "threshold": 23
        },
        {
          "stars": 3,
          "threshold": 21
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 4 clears in a row (a clear on every placement).",
      "tipText": "Random 2x2 texture for mid-chapter variety."
    }
  },
  {
    "id": "ch10-l07",
    "levelNumber": 187,
    "chapterId": "ch10",
    "slotInChapter": 7,
    "title": "Lull",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_TR",
        "RECT_2x3",
        "RECT_1x1",
        "S4_H",
        "L4_D",
        "T4_LEFT",
        "RECT_2x3",
        "RECT_1x2",
        "CORNER_BR",
        "L4_D",
        "RECT_1x3",
        "RECT_2x1",
        "RECT_1x1",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_4x1",
        "CORNER_BL",
        "RECT_1x2",
        "RECT_1x2",
        "L4_C",
        "CORNER_BR",
        "L4_A",
        "RECT_4x1",
        "RECT_1x5",
        "RECT_2x1",
        "CORNER_BR",
        "L4_D",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_1x2",
        "RECT_2x2",
        "T4_UP",
        "CORNER_BL",
        "CORNER_TR",
        "T4_LEFT",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 9
    },
    "limits": {
      "maxPieces": 35,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 35
        },
        {
          "stars": 2,
          "threshold": 30
        },
        {
          "stars": 3,
          "threshold": 27
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 9 lines (rows and columns both count).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch10-l08",
    "levelNumber": 188,
    "chapterId": "ch10",
    "slotInChapter": 8,
    "title": "Contested Ground",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000001",
        "00000000",
        "00000001",
        "00011100",
        "00011100",
        "00011101",
        "00011101",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_5x1",
        "Z4_H",
        "RECT_2x3",
        "L4_C",
        "Z4_V",
        "CORNER_TL",
        "CORNER_TR",
        "RECT_1x2",
        "RECT_1x2",
        "L4_B",
        "RECT_4x1",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 10,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 8
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Symmetrical quadrant blocks, reads as deliberate design."
    }
  },
  {
    "id": "ch10-l09",
    "levelNumber": 189,
    "chapterId": "ch10",
    "slotInChapter": 9,
    "title": "Refusal",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000000",
        "10010010",
        "10000100",
        "00000110",
        "01000011",
        "10100001",
        "11000111",
        "10001101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "CORNER_BR",
        "S4_H",
        "Z4_H",
        "RECT_1x3",
        "RECT_4x1",
        "S4_V",
        "RECT_2x3",
        "L4_A",
        "Z4_V",
        "T4_UP",
        "T4_DOWN",
        "RECT_1x2",
        "RECT_1x1"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 11,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 11,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 2
        },
        {
          "stars": 2,
          "threshold": 3
        },
        {
          "stars": 3,
          "threshold": 4
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 11 pieces without ever filling a marked cell.",
      "tipText": "Dense shell with one comfortable landing zone."
    }
  },
  {
    "id": "ch10-l10",
    "levelNumber": 190,
    "chapterId": "ch10",
    "slotInChapter": 10,
    "title": "Axis and Exact",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11000110",
        "10001100",
        "00011000",
        "00110001",
        "01100011",
        "11000110",
        "10001100",
        "00011000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "T4_LEFT",
        "PLUS5",
        "L4_C",
        "CORNER_BL",
        "RECT_1x4",
        "RECT_1x3",
        "S4_V",
        "CORNER_TR",
        "RECT_3x2",
        "RECT_1x2",
        "RECT_3x1",
        "RECT_2x1",
        "CORNER_TR",
        "T4_UP",
        "RECT_3x2",
        "T4_LEFT",
        "RECT_1x3",
        "T4_LEFT",
        "RECT_1x1",
        "RECT_1x4",
        "RECT_1x3",
        "RECT_1x5",
        "Z4_V",
        "CORNER_BR",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_3x2",
        "L4_D",
        "RECT_2x2",
        "T4_UP",
        "L4_B",
        "RECT_2x3"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 10
    },
    "limits": {
      "maxPieces": 31,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 31
        },
        {
          "stars": 2,
          "threshold": 26
        },
        {
          "stars": 3,
          "threshold": 24
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 10 lines. Over-clearing fails the level.",
      "tipText": "Diagonal mass; the worst fit for axis-aligned pieces."
    }
  },
  {
    "id": "ch10-l11",
    "levelNumber": 191,
    "chapterId": "ch10",
    "slotInChapter": 11,
    "title": "Breather",
    "role": "recovery",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x4",
        "RECT_1x3",
        "L4_D",
        "L4_C",
        "RECT_1x3",
        "RECT_3x1",
        "RECT_1x4",
        "RECT_4x1",
        "RECT_2x2",
        "RECT_2x1",
        "RECT_1x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_4x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "CORNER_BR",
        "RECT_1x1",
        "CORNER_TR",
        "RECT_1x1",
        "RECT_2x1",
        "RECT_3x1",
        "CORNER_BL",
        "RECT_4x1",
        "CORNER_TL",
        "RECT_1x1",
        "RECT_3x1",
        "RECT_4x1",
        "CORNER_BL",
        "RECT_2x1",
        "T4_DOWN",
        "RECT_1x3",
        "RECT_1x2",
        "RECT_1x2",
        "RECT_2x1",
        "T4_DOWN",
        "RECT_1x5",
        "RECT_1x2",
        "CORNER_BL",
        "RECT_3x1"
      ]
    },
    "objective": {
      "type": "CLEAR_ROWS",
      "target": 7
    },
    "limits": {
      "maxPieces": 39,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 39
        },
        {
          "stars": 2,
          "threshold": 33
        },
        {
          "stars": 3,
          "threshold": 30
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 7 full rows. Columns do not count.",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch10-l12",
    "levelNumber": 192,
    "chapterId": "ch10",
    "slotInChapter": 12,
    "title": "Hammerfall",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000100",
        "00000101",
        "00000001",
        "00000101",
        "00000101",
        "00000100",
        "00000001",
        "00000101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_5x1",
        "Z4_V",
        "L4_D",
        "RECT_3x2",
        "T4_UP",
        "Z4_V",
        "RECT_2x1",
        "CORNER_BR",
        "L4_D",
        "RECT_1x4",
        "RECT_3x3",
        "RECT_2x2",
        "L4_B",
        "S4_H",
        "T4_UP",
        "RECT_1x1",
        "PLUS5",
        "T4_DOWN",
        "PLUS5",
        "RECT_2x2",
        "CORNER_TR",
        "RECT_4x1",
        "L4_B",
        "RECT_2x1",
        "RECT_4x1",
        "RECT_2x2",
        "RECT_1x5",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x5",
        "T4_RIGHT",
        "CORNER_BL",
        "RECT_4x1",
        "RECT_1x1",
        "CORNER_TR",
        "RECT_2x2",
        "CORNER_BL",
        "RECT_1x4",
        "RECT_1x1",
        "L4_D",
        "T4_LEFT",
        "PLUS5"
      ]
    },
    "objective": {
      "type": "MULTI_LINE_SINGLE_MOVE",
      "target": 4,
      "lines": 2,
      "times": 4
    },
    "limits": {
      "maxPieces": 40,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 40
        },
        {
          "stars": 2,
          "threshold": 34
        },
        {
          "stars": 3,
          "threshold": 31
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 2+ lines with a single placement, 4 time(s).",
      "tipText": "Column pressure, the mirror of bandedRows."
    }
  },
  {
    "id": "ch10-l13",
    "levelNumber": 193,
    "chapterId": "ch10",
    "slotInChapter": 13,
    "title": "Pressure Vessel",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "01000101",
        "11110111",
        "01000100",
        "01000010",
        "10000100",
        "01000011",
        "10100000",
        "11100001"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x5",
        "Z4_H",
        "T4_RIGHT",
        "RECT_2x3",
        "S4_V",
        "CORNER_TR",
        "L4_D",
        "L4_A",
        "RECT_3x1",
        "RECT_1x3",
        "T4_RIGHT",
        "RECT_1x4"
      ]
    },
    "objective": {
      "type": "COMBO_DEPTH",
      "target": 3
    },
    "limits": {
      "maxPieces": 10,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 10
        },
        {
          "stars": 2,
          "threshold": 8
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Reach a streak of 3 clears in a row (a clear on every placement).",
      "tipText": "Dense shell with one comfortable landing zone."
    }
  },
  {
    "id": "ch10-l14",
    "levelNumber": 194,
    "chapterId": "ch10",
    "slotInChapter": 14,
    "title": "Cold Count",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00101010",
        "01000101",
        "10101000",
        "01000000",
        "10001010",
        "01000101",
        "10101000",
        "01010101"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "S4_H",
        "Z4_H",
        "T4_UP",
        "T4_DOWN",
        "T4_LEFT",
        "RECT_1x1",
        "RECT_5x1",
        "RECT_3x1",
        "L4_A",
        "RECT_1x1",
        "RECT_2x1",
        "L4_A",
        "T4_DOWN",
        "RECT_4x1",
        "RECT_2x1",
        "RECT_3x1",
        "RECT_1x1",
        "PLUS5",
        "RECT_2x1",
        "RECT_2x1",
        "RECT_4x1",
        "L4_B",
        "T4_RIGHT",
        "L4_A",
        "RECT_5x1",
        "RECT_5x1",
        "S4_V",
        "RECT_3x1",
        "RECT_1x2",
        "RECT_2x1",
        "L4_D",
        "RECT_2x2",
        "RECT_2x1",
        "CORNER_BR",
        "T4_UP"
      ]
    },
    "objective": {
      "type": "EXACT_LINES",
      "target": 10
    },
    "limits": {
      "maxPieces": 33,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 33
        },
        {
          "stars": 2,
          "threshold": 27
        },
        {
          "stars": 3,
          "threshold": 25
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear exactly 10 lines. Over-clearing fails the level.",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch10-l15",
    "levelNumber": 195,
    "chapterId": "ch10",
    "slotInChapter": 15,
    "title": "Ghost Protocol",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x3",
        "RECT_3x2",
        "CORNER_TL",
        "L4_B",
        "T4_RIGHT",
        "RECT_3x1",
        "L4_A",
        "RECT_2x1",
        "CORNER_BL",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_5x1",
        "Z4_H",
        "Z4_H",
        "RECT_1x3",
        "RECT_3x1",
        "Z4_V",
        "RECT_1x1",
        "RECT_3x2",
        "L4_A",
        "CORNER_BR",
        "RECT_1x1",
        "RECT_1x2",
        "RECT_5x1",
        "CORNER_TR",
        "RECT_1x1",
        "Z4_H",
        "T4_UP",
        "CORNER_TR",
        "L4_C",
        "RECT_1x3"
      ]
    },
    "objective": {
      "type": "PERFECT_CLEAR",
      "target": 2
    },
    "limits": {
      "maxPieces": 32,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "route-tolerance",
      "tiers": [
        {
          "stars": 1,
          "threshold": 32
        },
        {
          "stars": 2,
          "threshold": 28
        },
        {
          "stars": 3,
          "threshold": 25
        }
      ]
    },
    "ux": {
      "objectiveText": "Empty the entire board 2 time(s).",
      "tipText": "Pure piece-and-objective pressure with no board debris."
    }
  },
  {
    "id": "ch10-l16",
    "levelNumber": 196,
    "chapterId": "ch10",
    "slotInChapter": 16,
    "title": "Sovereign",
    "role": "standard",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111011",
        "10111111",
        "11000011",
        "01000011",
        "11000001",
        "11000010",
        "11110111",
        "11011111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_1x3",
        "L4_B",
        "RECT_1x1",
        "PLUS5",
        "RECT_1x2",
        "RECT_3x2",
        "CORNER_BL",
        "L4_A",
        "RECT_4x1",
        "RECT_1x2",
        "RECT_1x3",
        "RECT_2x2",
        "RECT_1x1",
        "CORNER_BR",
        "L4_D",
        "Z4_H",
        "RECT_1x1",
        "CORNER_BL"
      ]
    },
    "objective": {
      "type": "KEEP_ZONE_EMPTY",
      "target": 16,
      "zones": [
        [
          [
            3,
            3
          ],
          [
            3,
            4
          ],
          [
            4,
            3
          ],
          [
            4,
            4
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 16,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 5
        },
        {
          "stars": 2,
          "threshold": 6
        },
        {
          "stars": 3,
          "threshold": 7
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 16 pieces without ever filling a marked cell.",
      "tipText": "Border ring with a hard-to-use interior."
    }
  },
  {
    "id": "ch10-l17",
    "levelNumber": 197,
    "chapterId": "ch10",
    "slotInChapter": 17,
    "title": "Overrun",
    "role": "skillCheck",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11111110",
        "00000100",
        "11100011",
        "00110011",
        "11110111",
        "10001001",
        "11011100",
        "11010110"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "PLUS5",
        "RECT_1x3",
        "RECT_2x2",
        "RECT_3x2",
        "L4_B",
        "S4_H",
        "RECT_3x3",
        "RECT_2x2",
        "T4_UP",
        "T4_DOWN",
        "T4_RIGHT",
        "CORNER_TR",
        "Z4_V",
        "RECT_1x2",
        "T4_DOWN",
        "RECT_3x1",
        "CORNER_TL",
        "T4_UP",
        "S4_H",
        "CORNER_BR",
        "T4_LEFT",
        "L4_A",
        "RECT_1x2",
        "RECT_2x1",
        "L4_D",
        "RECT_1x3",
        "S4_H",
        "RECT_2x1",
        "PLUS5",
        "RECT_5x1",
        "Z4_H",
        "RECT_2x2",
        "T4_DOWN",
        "RECT_4x1",
        "Z4_H",
        "L4_C",
        "RECT_1x5",
        "CORNER_TR",
        "RECT_1x3",
        "RECT_3x1",
        "RECT_3x1",
        "CORNER_TL",
        "RECT_2x3",
        "T4_UP",
        "PLUS5",
        "RECT_2x1",
        "RECT_1x1",
        "RECT_1x1",
        "RECT_4x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 18
    },
    "limits": {
      "maxPieces": 47,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 47
        },
        {
          "stars": 2,
          "threshold": 40
        },
        {
          "stars": 3,
          "threshold": 36
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 18 lines (rows and columns both count).",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  },
  {
    "id": "ch10-l18",
    "levelNumber": 198,
    "chapterId": "ch10",
    "slotInChapter": 18,
    "title": "The Vault",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "00000110",
        "00000100",
        "11000110",
        "10110110",
        "00110000",
        "00000000",
        "00000000",
        "00000000"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_4x1",
        "RECT_3x1",
        "T4_UP",
        "CORNER_TL",
        "CORNER_BL",
        "T4_LEFT",
        "Z4_V",
        "CORNER_TL",
        "RECT_1x3",
        "T4_RIGHT",
        "RECT_1x3",
        "Z4_V",
        "S4_H",
        "CORNER_BR",
        "RECT_2x1",
        "CORNER_TL",
        "CORNER_TL",
        "RECT_1x2",
        "CORNER_TL",
        "RECT_1x3",
        "L4_B"
      ]
    },
    "objective": {
      "type": "ZONE_CLEAR",
      "target": 1,
      "zones": [
        [
          [
            3,
            2
          ],
          [
            3,
            3
          ],
          [
            4,
            2
          ],
          [
            4,
            3
          ]
        ]
      ]
    },
    "limits": {
      "maxPieces": 19,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 19
        },
        {
          "stars": 2,
          "threshold": 17
        },
        {
          "stars": 3,
          "threshold": 15
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear every marked cell in the highlighted zone(s).",
      "tipText": "Separated islands that must be bridged."
    }
  },
  {
    "id": "ch10-l19",
    "levelNumber": 199,
    "chapterId": "ch10",
    "slotInChapter": 19,
    "title": "Total Recall",
    "role": "gauntlet",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "10101010",
        "01010101",
        "10100000",
        "01010101",
        "10101000",
        "01000101",
        "10101010",
        "00000001"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "PLUS5",
        "RECT_1x4",
        "RECT_5x1",
        "RECT_1x3",
        "L4_B",
        "CORNER_BL",
        "T4_LEFT",
        "RECT_5x1",
        "S4_H",
        "CORNER_TR",
        "RECT_1x1",
        "T4_LEFT",
        "T4_UP",
        "RECT_3x1",
        "CORNER_BR",
        "CORNER_BL",
        "L4_B",
        "CORNER_BR",
        "L4_D",
        "L4_B",
        "T4_LEFT",
        "T4_DOWN",
        "L4_B",
        "Z4_H",
        "CORNER_BL",
        "CORNER_BL",
        "RECT_1x1",
        "L4_A",
        "T4_UP",
        "S4_V",
        "Z4_V",
        "RECT_2x3",
        "CORNER_BR",
        "CORNER_BR",
        "CORNER_BR",
        "RECT_1x5",
        "RECT_3x1",
        "L4_C",
        "L4_A",
        "RECT_5x1",
        "CORNER_BR",
        "CORNER_TR"
      ]
    },
    "objective": {
      "type": "SURVIVE_PIECES",
      "target": 40
    },
    "limits": {
      "maxPieces": 40,
      "topOutFails": true
    },
    "stars": {
      "metric": "linesCleared",
      "direction": "higherIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 15
        },
        {
          "stars": 2,
          "threshold": 16
        },
        {
          "stars": 3,
          "threshold": 17
        }
      ]
    },
    "ux": {
      "objectiveText": "Place 40 pieces without topping out.",
      "tipText": "Maximum fragmentation per filled cell."
    }
  },
  {
    "id": "ch10-l20",
    "levelNumber": 200,
    "chapterId": "ch10",
    "slotInChapter": 20,
    "title": "BLOCKVERSE",
    "role": "boss",
    "board": {
      "rows": 8,
      "cols": 8,
      "initialGrid": [
        "11010101",
        "01011100",
        "11011000",
        "11110110",
        "00001000",
        "11111011",
        "11101011",
        "11110111"
      ]
    },
    "tray": {
      "size": 3,
      "determinism": "sequence",
      "order": "strict",
      "pieceSequence": [
        "RECT_4x1",
        "T4_DOWN",
        "L4_D",
        "RECT_1x3",
        "S4_H",
        "RECT_5x1",
        "RECT_3x1",
        "CORNER_TR",
        "Z4_H",
        "L4_B",
        "RECT_1x4",
        "RECT_1x3",
        "S4_H",
        "S4_H",
        "L4_B",
        "RECT_5x1",
        "RECT_3x1",
        "RECT_3x1",
        "T4_LEFT",
        "RECT_2x2",
        "S4_V",
        "CORNER_BR",
        "RECT_2x1",
        "CORNER_TR",
        "RECT_5x1",
        "CORNER_TR",
        "RECT_5x1",
        "CORNER_TR",
        "RECT_2x2",
        "RECT_4x1",
        "CORNER_TR",
        "RECT_3x2",
        "CORNER_TR",
        "RECT_2x3",
        "RECT_3x1",
        "Z4_H",
        "L4_B",
        "L4_B",
        "RECT_1x5",
        "CORNER_BL",
        "S4_V",
        "T4_DOWN",
        "CORNER_TL",
        "Z4_V",
        "RECT_4x1",
        "L4_A",
        "Z4_H",
        "Z4_H",
        "RECT_1x3",
        "L4_C",
        "RECT_2x1",
        "RECT_1x3",
        "RECT_1x2",
        "RECT_3x3",
        "RECT_2x1",
        "RECT_2x2",
        "RECT_1x1",
        "T4_UP",
        "CORNER_TR",
        "RECT_1x2",
        "RECT_1x1",
        "RECT_4x1",
        "RECT_1x3",
        "RECT_2x1"
      ]
    },
    "objective": {
      "type": "CLEAR_LINES",
      "target": 24
    },
    "limits": {
      "maxPieces": 62,
      "topOutFails": true
    },
    "stars": {
      "metric": "piecesUsed",
      "direction": "lowerIsBetter",
      "basis": "witness-exact",
      "tiers": [
        {
          "stars": 1,
          "threshold": 62
        },
        {
          "stars": 2,
          "threshold": 53
        },
        {
          "stars": 3,
          "threshold": 48
        }
      ]
    },
    "ux": {
      "objectiveText": "Clear 24 lines (rows and columns both count).",
      "tipText": "Dense board; the challenge is finding air at all."
    }
  }
];

export const LEVEL_BY_ID = Object.fromEntries(LEVELS.map((l) => [l.id, l]));

export const PIECES = {
  "CORNER_BL": {
    "cells": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ]
    ],
    "height": 2,
    "width": 2,
    "size": 3,
    "family": "corner",
    "awkwardness": 0.3
  },
  "CORNER_BR": {
    "cells": [
      [
        1,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ]
    ],
    "height": 2,
    "width": 2,
    "size": 3,
    "family": "corner",
    "awkwardness": 0.3
  },
  "CORNER_TL": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        0,
        1
      ]
    ],
    "height": 2,
    "width": 2,
    "size": 3,
    "family": "corner",
    "awkwardness": 0.3
  },
  "CORNER_TR": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        1,
        1
      ]
    ],
    "height": 2,
    "width": 2,
    "size": 3,
    "family": "corner",
    "awkwardness": 0.3
  },
  "L4_A": {
    "cells": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        2
      ]
    ],
    "height": 3,
    "width": 2,
    "size": 4,
    "family": "L",
    "awkwardness": 0.58
  },
  "L4_B": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ]
    ],
    "height": 3,
    "width": 2,
    "size": 4,
    "family": "L",
    "awkwardness": 0.58
  },
  "L4_C": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        2,
        1
      ]
    ],
    "height": 2,
    "width": 3,
    "size": 4,
    "family": "L",
    "awkwardness": 0.58
  },
  "L4_D": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        0,
        1
      ]
    ],
    "height": 2,
    "width": 3,
    "size": 4,
    "family": "L",
    "awkwardness": 0.58
  },
  "PLUS5": {
    "cells": [
      [
        1,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ],
      [
        1,
        2
      ]
    ],
    "height": 3,
    "width": 3,
    "size": 5,
    "family": "plus",
    "awkwardness": 0.92
  },
  "RECT_1x1": {
    "cells": [
      [
        0,
        0
      ]
    ],
    "height": 1,
    "width": 1,
    "size": 1,
    "family": "rect",
    "awkwardness": 0
  },
  "RECT_1x2": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ]
    ],
    "height": 1,
    "width": 2,
    "size": 2,
    "family": "rect",
    "awkwardness": 0.1
  },
  "RECT_1x3": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ]
    ],
    "height": 1,
    "width": 3,
    "size": 3,
    "family": "rect",
    "awkwardness": 0.22
  },
  "RECT_1x4": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ]
    ],
    "height": 1,
    "width": 4,
    "size": 4,
    "family": "rect",
    "awkwardness": 0.42
  },
  "RECT_1x5": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        3,
        0
      ],
      [
        4,
        0
      ]
    ],
    "height": 1,
    "width": 5,
    "size": 5,
    "family": "rect",
    "awkwardness": 0.66
  },
  "RECT_2x1": {
    "cells": [
      [
        0,
        0
      ],
      [
        0,
        1
      ]
    ],
    "height": 2,
    "width": 1,
    "size": 2,
    "family": "rect",
    "awkwardness": 0.1
  },
  "RECT_2x2": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ]
    ],
    "height": 2,
    "width": 2,
    "size": 4,
    "family": "rect",
    "awkwardness": 0.14
  },
  "RECT_2x3": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ]
    ],
    "height": 2,
    "width": 3,
    "size": 6,
    "family": "rect",
    "awkwardness": 0.4
  },
  "RECT_3x1": {
    "cells": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ]
    ],
    "height": 3,
    "width": 1,
    "size": 3,
    "family": "rect",
    "awkwardness": 0.22
  },
  "RECT_3x2": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        2
      ]
    ],
    "height": 3,
    "width": 2,
    "size": 6,
    "family": "rect",
    "awkwardness": 0.4
  },
  "RECT_3x3": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ],
      [
        0,
        2
      ],
      [
        1,
        2
      ],
      [
        2,
        2
      ]
    ],
    "height": 3,
    "width": 3,
    "size": 9,
    "family": "rect",
    "awkwardness": 0.78
  },
  "RECT_4x1": {
    "cells": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "height": 4,
    "width": 1,
    "size": 4,
    "family": "rect",
    "awkwardness": 0.42
  },
  "RECT_5x1": {
    "cells": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "height": 5,
    "width": 1,
    "size": 5,
    "family": "rect",
    "awkwardness": 0.66
  },
  "S4_H": {
    "cells": [
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ]
    ],
    "height": 2,
    "width": 3,
    "size": 4,
    "family": "S",
    "awkwardness": 0.76
  },
  "S4_V": {
    "cells": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        2
      ]
    ],
    "height": 3,
    "width": 2,
    "size": 4,
    "family": "S",
    "awkwardness": 0.76
  },
  "T4_DOWN": {
    "cells": [
      [
        1,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ]
    ],
    "height": 2,
    "width": 3,
    "size": 4,
    "family": "T",
    "awkwardness": 0.7
  },
  "T4_LEFT": {
    "cells": [
      [
        0,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        0,
        2
      ]
    ],
    "height": 3,
    "width": 2,
    "size": 4,
    "family": "T",
    "awkwardness": 0.7
  },
  "T4_RIGHT": {
    "cells": [
      [
        1,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        2
      ]
    ],
    "height": 3,
    "width": 2,
    "size": 4,
    "family": "T",
    "awkwardness": 0.7
  },
  "T4_UP": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        1,
        1
      ]
    ],
    "height": 2,
    "width": 3,
    "size": 4,
    "family": "T",
    "awkwardness": 0.7
  },
  "Z4_H": {
    "cells": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ]
    ],
    "height": 2,
    "width": 3,
    "size": 4,
    "family": "S",
    "awkwardness": 0.76
  },
  "Z4_V": {
    "cells": [
      [
        1,
        0
      ],
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        0,
        2
      ]
    ],
    "height": 3,
    "width": 2,
    "size": 4,
    "family": "S",
    "awkwardness": 0.76
  }
};

export const PIECE_SETS = {
  "blitzCore": [
    "RECT_1x1",
    "RECT_1x2",
    "RECT_1x3",
    "RECT_1x4",
    "RECT_1x5",
    "RECT_2x1",
    "RECT_2x2",
    "RECT_2x3",
    "RECT_3x1",
    "RECT_3x2",
    "RECT_3x3",
    "RECT_4x1",
    "RECT_5x1"
  ],
  "premium": [
    "CORNER_BL",
    "CORNER_BR",
    "CORNER_TL",
    "CORNER_TR",
    "L4_A",
    "L4_B",
    "L4_C",
    "L4_D",
    "PLUS5",
    "RECT_1x1",
    "RECT_1x2",
    "RECT_1x3",
    "RECT_1x4",
    "RECT_1x5",
    "RECT_2x1",
    "RECT_2x2",
    "RECT_2x3",
    "RECT_3x1",
    "RECT_3x2",
    "RECT_3x3",
    "RECT_4x1",
    "RECT_5x1",
    "S4_H",
    "S4_V",
    "T4_DOWN",
    "T4_LEFT",
    "T4_RIGHT",
    "T4_UP",
    "Z4_H",
    "Z4_V"
  ]
};


/** Look up a loaded level by id. Throws if not found. */
export function getLevel(id) {
  const l = LEVEL_BY_ID[id];
  if (!l) throw new Error('unknown campaign level: ' + id);
  return l;
}

/** Chapter record by id. Throws if not found. */
export function getChapter(id) {
  const c = CHAPTERS.find((ch) => ch.id === id);
  if (!c) throw new Error('unknown chapter: ' + id);
  return c;
}

/** The next level in campaign order (null at the end of the campaign). */
export function nextLevelId(id) {
  const idx = LEVELS.findIndex((l) => l.id === id);
  if (idx < 0 || idx >= LEVELS.length - 1) return null;
  return LEVELS[idx + 1].id;
}

/** All levels of a chapter, in order. */
export function levelsForChapter(chapterId) {
  return LEVELS.filter((l) => l.chapterId === chapterId);
}

/** The chapter a level belongs to. */
export function chapterForLevel(id) {
  const l = getLevel(id);
  return getChapter(l.chapterId);
}

/** Piece cells for a piece id, as [[dx, dy], ...] (prebuilt, origin top-left). */
export function pieceCells(pieceId) {
  const p = PIECES[pieceId];
  if (!p) throw new Error('unknown piece: ' + pieceId);
  return p.cells;
}

/** True if a level id is a campaign id (chNN-lNN). */
export function isCampaignId(id) {
  return typeof id === 'string' && /^ch(0[1-9]|10)-l(0[1-9]|1[0-9]|20)$/.test(id);
}
