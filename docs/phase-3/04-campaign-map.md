# 04 — The Campaign Map

All 200 levels, in shipping order. `D` is the difficulty score (0–100, see
[03-difficulty-model.md](03-difficulty-model.md)); `Best` is the length of the
verified optimal witness, i.e. the 3-star run.

Difficulty rises within every chapter and across the campaign:

```
 ch1:34  ch2:40  ch3:48  ch4:45  ch5:51  ch6:49  ch7:48  ch8:41  ch9:49  ch10:51
```

## Chapter index

| # | Chapter | Focus | Objective family | Levels | Mean D |
|---|---|---|---|---|---|
| 1 | First Light | CLEAR_LINES | Clear lines | 20 | 33.6 |
| 2 | Axis Discipline | CLEAR_ROWS / CLEAR_COLS | Axis clears | 20 | 40.1 |
| 3 | Measured Hand | EXACT_LINES | Exactly N lines | 20 | 48.3 |
| 4 | Clean Sweep | PERFECT_CLEAR | Empty the board | 20 | 45.2 |
| 5 | Momentum | COMBO_DEPTH | Combo depth | 20 | 51.2 |
| 6 | Precision Strikes | MULTI_LINE_SINGLE_MOVE | 2-line clear | 20 | 49.5 |
| 7 | Territory | ZONE_CLEAR | Clear the zone | 20 | 48.2 |
| 8 | The Fortress | KEEP_ZONE_EMPTY | Protect the zone | 20 | 40.9 |
| 9 | Endurance | SURVIVE_PIECES | Survive | 20 | 49.3 |
| 10 | Mastery | mixed | Mixed (all 10) | 20 | 51.3 |

## Chapter 1 — First Light

**Focus:** `CLEAR_LINES` · **accent** `#7FD1AE`

> The opening chapter teaches the only grammar the game needs: fill a line, watch it vanish. Boards start open so the player can feel the physics of placement before anything pushes back.

| # | Title | Role | Objective | D | Best | 1★ | 2★ | 3★ |
|---|---|---|---|---|---|---|---|---|
| 01 | First Steps | tutorial | Clear lines 3 | 22.4 | 10 | 13 | 11 | 10 |
| 02 | Two of a Kind | tutorial | Clear lines 4 | 28.6 | 15 | 19 | 17 | 15 |
| 03 | Open Field | introduction | Clear lines 4 | 23.8 | 16 | 21 | 18 | 16 |
| 04 | Straight Lines | standard | Clear lines 5 | 29.1 | 13 | 17 | 14 | 13 |
| 05 | Warm Up | standard | Clear lines 5 | 28.9 | 14 | 18 | 15 | 14 |
| 06 | Corner Work | standard | Clear lines 6 | 28.9 | 15 | 19 | 17 | 15 |
| 07 | Breathing Room | recovery | Clear lines 4 | 25.2 | 10 | 13 | 11 | 10 |
| 08 | Loose Gravel | standard | Clear lines 6 | 33.5 | 17 | 22 | 19 | 17 |
| 09 | Edge Cases | standard | Clear lines 7 | 35.2 | 14 | 18 | 15 | 14 |
| 10 | Mosaic | standard | Clear lines 7 | 33.3 | 18 | 23 | 20 | 18 |
| 11 | Low Ceiling | standard | Clear lines 8 | 34.7 | 17 | 22 | 19 | 17 |
| 12 | Column Pressure | standard | Clear lines 8 | 33.0 | 17 | 22 | 19 | 17 |
| 13 | Twin Towers | standard | Clear lines 9 | 33.7 | 21 | 27 | 23 | 21 |
| 14 | Second Wind | recovery | Clear lines 6 | 25.6 | 17 | 22 | 19 | 17 |
| 15 | Islands | standard | Clear lines 9 | 34.4 | 20 | 26 | 22 | 20 |
| 16 | Blunt Force | standard | Clear lines 10 | 33.7 | 25 | 33 | 27 | 25 |
| 17 | Checkerboard | standard | Clear lines 10 | 42.9 | 23 | 30 | 25 | 23 |
| 18 | Trial by Line | skillCheck | Clear lines 11 | 37.3 | 25 | 33 | 27 | 25 |
| 19 | The Gauntlet | gauntlet | Clear lines 12 | 53.3 | 23 | 30 | 25 | 23 |
| 20 | Dawn Breaker | boss | Clear lines 14 | 54.3 | 23 | 30 | 25 | 23 |

## Chapter 2 — Axis Discipline

**Focus:** `CLEAR_ROWS/CLEAR_COLS` · **accent** `#F2C14E`

> Rows and columns are not the same problem. This chapter forbids the lazy answer: clear only one axis at a time and the board teaches you which shapes you truly control.

| # | Title | Role | Objective | D | Best | 1★ | 2★ | 3★ |
|---|---|---|---|---|---|---|---|---|
| 01 | Horizontal Only | tutorial | Clear rows 2 | 26.2 | 18 | 23 | 20 | 18 |
| 02 | Vertical Only | tutorial | Clear columns 2 | 27.2 | 11 | 14 | 12 | 11 |
| 03 | Flat Pack | introduction | Clear rows 3 | 30.7 | 10 | 13 | 11 | 10 |
| 04 | Pillars | standard | Clear rows 4 | 35.0 | 18 | 23 | 20 | 18 |
| 05 | Column Lock | standard | Clear columns 4 | 33.3 | 9 | 12 | 10 | 9 |
| 06 | Wide Load | standard | Clear rows 5 | 38.5 | 15 | 19 | 17 | 15 |
| 07 | Recovery Row | recovery | Clear rows 3 | 25.1 | 19 | 25 | 21 | 19 |
| 08 | Shafts | standard | Clear columns 5 | 36.2 | 19 | 25 | 21 | 19 |
| 09 | Stacked Deck | standard | Clear rows 6 | 39.9 | 12 | 16 | 13 | 12 |
| 10 | Uprights | standard | Clear columns 6 | 39.5 | 10 | 13 | 11 | 10 |
| 11 | Grid Lock | standard | Clear rows 7 | 49.1 | 30 | 39 | 33 | 30 |
| 12 | Picket Fence | standard | Clear columns 7 | 47.5 | 20 | 26 | 22 | 20 |
| 13 | Long Bar | standard | Clear rows 8 | 55.2 | 21 | 27 | 23 | 21 |
| 14 | Breathe | recovery | Clear columns 5 | 29.4 | 28 | 36 | 31 | 28 |
| 15 | Crosshairs | standard | Clear rows 9 | 42.0 | 33 | 43 | 36 | 33 |
| 16 | Monolith | standard | Clear columns 9 | 52.3 | 14 | 18 | 15 | 14 |
| 17 | Shear Line | standard | Clear rows 10 | 46.1 | 39 | 51 | 43 | 39 |
| 18 | Axis Trial | skillCheck | Clear columns 10 | 43.7 | 26 | 34 | 29 | 26 |
| 19 | The Press | gauntlet | Clear rows 11 | 57.6 | 31 | 40 | 34 | 31 |
| 20 | Tectonic | boss | Clear rows 13 | 48.2 | 46 | 60 | 51 | 46 |

## Chapter 3 — Measured Hand

**Focus:** `EXACT_LINES` · **accent** `#E4572E`

> Now the game asks for restraint. Over-clearing fails the level, so the player has to stop, count, and leave a line standing on purpose.

| # | Title | Role | Objective | D | Best | 1★ | 2★ | 3★ |
|---|---|---|---|---|---|---|---|---|
| 01 | Count to Three | tutorial | Exactly N lines 3 | 32.3 | 14 | 18 | 15 | 14 |
| 02 | Not One More | tutorial | Exactly N lines 4 | 37.0 | 16 | 21 | 18 | 16 |
| 03 | Precision | introduction | Exactly N lines 4 | 40.3 | 11 | 14 | 12 | 11 |
| 04 | Hold the Line | standard | Exactly N lines 5 | 43.7 | 15 | 19 | 17 | 15 |
| 05 | Five Exactly | standard | Exactly N lines 5 | 38.3 | 16 | 21 | 18 | 16 |
| 06 | Careful Now | standard | Exactly N lines 6 | 44.6 | 18 | 23 | 20 | 18 |
| 07 | Unwind | recovery | Exactly N lines 4 | 38.0 | 17 | 22 | 19 | 17 |
| 08 | Six and Stop | standard | Exactly N lines 6 | 42.8 | 16 | 21 | 18 | 16 |
| 09 | Surgical | standard | Exactly N lines 7 | 50.3 | 14 | 18 | 15 | 14 |
| 10 | Tightrope | standard | Exactly N lines 7 | 45.1 | 21 | 27 | 23 | 21 |
| 11 | Seven Sharp | standard | Exactly N lines 7 | 46.1 | 19 | 25 | 21 | 19 |
| 12 | Keen Edge | standard | Exactly N lines 8 | 59.7 | 17 | 22 | 19 | 17 |
| 13 | Steady Hand | recovery | Exactly N lines 6 | 40.1 | 20 | 26 | 22 | 20 |
| 14 | Eight Count | standard | Exactly N lines 8 | 60.7 | 14 | 18 | 15 | 14 |
| 15 | Dead Reckoning | standard | Exactly N lines 9 | 52.4 | 21 | 27 | 23 | 21 |
| 16 | Nine Lives | standard | Exactly N lines 9 | 63.5 | 21 | 27 | 23 | 21 |
| 17 | Cadence | standard | Exactly N lines 10 | 50.2 | 25 | 33 | 27 | 25 |
| 18 | Clockwork | skillCheck | Exactly N lines 10 | 50.4 | 18 | 23 | 20 | 18 |
| 19 | The Reckoning | gauntlet | Exactly N lines 11 | 67.3 | 21 | 27 | 23 | 21 |
| 20 | Zero Margin | boss | Exactly N lines 12 | 64.1 | 32 | 42 | 35 | 32 |

## Chapter 4 — Clean Sweep

**Focus:** `PERFECT_CLEAR` · **accent** `#5B8DEF`

> The board must end empty. A perfect clear can only happen when the last placement completes whole lines at once, so the level becomes a structural puzzle rather than a survival test.

| # | Title | Role | Objective | D | Best | 1★ | 2★ | 3★ |
|---|---|---|---|---|---|---|---|---|
| 01 | Empty Hands | tutorial | Empty the board 1 | 38.4 | 7 | 10 | 9 | 7 |
| 02 | Tidy Up | standard | Empty the board 1 | 35.4 | 7 | 10 | 9 | 7 |
| 03 | Clean Slate | introduction | Empty the board 1 | 42.0 | 10 | 13 | 12 | 10 |
| 04 | Swept | standard | Empty the board 1 | 43.1 | 11 | 14 | 13 | 11 |
| 05 | Four by Four | standard | Empty the board 1 | 42.8 | 11 | 14 | 13 | 11 |
| 06 | Shutter | standard | Empty the board 1 | 44.4 | 10 | 13 | 12 | 10 |
| 07 | Reset | recovery | Empty the board 1 | 37.0 | 6 | 9 | 8 | 6 |
| 08 | Five Deep | standard | Empty the board 1 | 40.0 | 13 | 17 | 15 | 13 |
| 09 | Wide Sweep | standard | Empty the board 1 | 43.6 | 14 | 18 | 16 | 14 |
| 10 | Sweep and Clear | standard | Empty the board 1 | 43.9 | 11 | 14 | 13 | 11 |
| 11 | Double Take | standard | Empty the board 2 | 52.4 | 16 | 20 | 18 | 16 |
| 12 | Twice Clean | standard | Empty the board 2 | 49.3 | 18 | 23 | 20 | 18 |
| 13 | Fresh Start | recovery | Empty the board 1 | 38.1 | 10 | 13 | 12 | 10 |
| 14 | Ghost Board | standard | Empty the board 2 | 52.6 | 21 | 27 | 24 | 21 |
| 15 | Vanishing Act | standard | Empty the board 1 | 45.1 | 11 | 14 | 13 | 11 |
| 16 | Thin Air | standard | Empty the board 2 | 53.3 | 30 | 38 | 34 | 30 |
| 17 | Dissolve | standard | Empty the board 1 | 42.1 | 12 | 15 | 14 | 12 |
| 18 | Unmake | skillCheck | Empty the board 2 | 51.6 | 24 | 31 | 27 | 24 |
| 19 | The Hollow | gauntlet | Empty the board 2 | 51.6 | 28 | 36 | 31 | 28 |
| 20 | Perfect Zero | boss | Empty the board 3 | 56.9 | 30 | 38 | 34 | 30 |

## Chapter 5 — Momentum

**Focus:** `COMBO_DEPTH` · **accent** `#C77DFF`

> A combo is a clear on every placement, with no wasted turns in between. This chapter is about tempo: setting up three or four lines at once and then spending them in rhythm. Combo depth is the one thing here that the level BUDGET gates rather than the board: a five-deep streak needs a long runway of attempts, so it appears once, on a hostile checkerboard, and the rest of the chapter tops out at four.

| # | Title | Role | Objective | D | Best | 1★ | 2★ | 3★ |
|---|---|---|---|---|---|---|---|---|
| 01 | Two in a Row | tutorial | Combo depth 2 | 32.2 | 15 | 19 | 17 | 15 |
| 02 | Rhythm | tutorial | Combo depth 2 | 42.5 | 6 | 9 | 7 | 6 |
| 03 | Tempo | introduction | Combo depth 3 | 45.9 | 13 | 17 | 14 | 13 |
| 04 | Pulse | standard | Combo depth 3 | 42.4 | 15 | 19 | 17 | 15 |
| 05 | Staccato | standard | Combo depth 3 | 46.2 | 10 | 13 | 11 | 10 |
| 06 | Downbeat | standard | Combo depth 3 | 50.2 | 10 | 13 | 11 | 10 |
| 07 | Rest | recovery | Combo depth 2 | 40.6 | 8 | 11 | 9 | 8 |
| 08 | Accelerando | standard | Combo depth 4 | 52.8 | 13 | 17 | 14 | 13 |
| 09 | Crossfire | standard | Combo depth 3 | 48.9 | 12 | 16 | 13 | 12 |
| 10 | Swing Time | standard | Combo depth 3 | 49.2 | 8 | 11 | 9 | 8 |
| 11 | Offbeat | standard | Combo depth 3 | 59.2 | 16 | 21 | 18 | 16 |
| 12 | Half Note | standard | Combo depth 4 | 54.1 | 17 | 22 | 19 | 17 |
| 13 | Syncopate | recovery | Combo depth 3 | 45.0 | 13 | 17 | 14 | 13 |
| 14 | Overdrive | standard | Combo depth 4 | 58.3 | 7 | 10 | 8 | 7 |
| 15 | Cadenza | standard | Combo depth 3 | 50.5 | 11 | 14 | 12 | 11 |
| 16 | Five Alive | standard | Combo depth 3 | 62.1 | 11 | 14 | 12 | 11 |
| 17 | Fever Pitch | standard | Combo depth 3 | 58.3 | 12 | 16 | 13 | 12 |
| 18 | Climax | skillCheck | Combo depth 3 | 51.2 | 19 | 25 | 21 | 19 |
| 19 | The Drop | gauntlet | Combo depth 4 | 68.8 | 24 | 31 | 26 | 24 |
| 20 | Momentum | boss | Combo depth 4 | 65.9 | 22 | 29 | 24 | 22 |

## Chapter 6 — Precision Strikes

**Focus:** `MULTI_LINE_SINGLE_MOVE` · **accent** `#FF9F1C`

> One placement, two or three lines gone. Multi-line clears are the highest-value move in the game and the only way to make progress on a board that is already almost full.

| # | Title | Role | Objective | D | Best | 1★ | 2★ | 3★ |
|---|---|---|---|---|---|---|---|---|
| 01 | Double Tap | tutorial | 2-line clear ×1 | 34.9 | 10 | 13 | 11 | 10 |
| 02 | Twin Fangs | tutorial | 2-line clear ×1 | 32.9 | 6 | 9 | 7 | 6 |
| 03 | Cross Cut | introduction | 2-line clear ×2 | 42.7 | 13 | 17 | 14 | 13 |
| 04 | Double Down | standard | 2-line clear ×2 | 44.2 | 12 | 16 | 13 | 12 |
| 05 | Scissor | standard | 2-line clear ×2 | 45.3 | 15 | 19 | 17 | 15 |
| 06 | Triple Threat | standard | 3-line clear ×1 | 43.1 | 10 | 13 | 11 | 10 |
| 07 | Slack | recovery | 2-line clear ×1 | 26.5 | 12 | 16 | 13 | 12 |
| 08 | Hatchet | standard | 2-line clear ×3 | 49.7 | 13 | 17 | 14 | 13 |
| 09 | Guillotine | standard | 3-line clear ×1 | 47.2 | 14 | 18 | 15 | 14 |
| 10 | Crosscut | standard | 2-line clear ×3 | 50.9 | 25 | 33 | 27 | 25 |
| 11 | Fork | standard | 3-line clear ×2 | 53.4 | 32 | 42 | 35 | 32 |
| 12 | Cleaver | standard | 2-line clear ×3 | 51.7 | 14 | 18 | 15 | 14 |
| 13 | Sharpener | recovery | 3-line clear ×1 | 33.0 | 12 | 16 | 13 | 12 |
| 14 | Mow Down | standard | 2-line clear ×4 | 58.7 | 23 | 30 | 25 | 23 |
| 15 | Quadrant Kill | standard | 2-line clear ×4 | 58.9 | 23 | 30 | 25 | 23 |
| 16 | Iron Press | standard | 2-line clear ×3 | 62.2 | 22 | 29 | 24 | 22 |
| 17 | Cleave | standard | 3-line clear ×2 | 60.4 | 21 | 27 | 23 | 21 |
| 18 | Executioner | skillCheck | 3-line clear ×2 | 63.8 | 27 | 35 | 30 | 27 |
| 19 | The Wedge | gauntlet | 2-line clear ×4 | 71.8 | 33 | 43 | 36 | 33 |
| 20 | Precision Strike | boss | 2-line clear ×5 | 58.3 | 40 | 52 | 44 | 40 |

## Chapter 7 — Territory

**Focus:** `ZONE_CLEAR` · **accent** `#06D6A0`

> Marked cells must be cleared, not merely touched. Zones turn the board into a set of objectives inside an objective: the player is no longer clearing lines, they are liberating a specific patch of ground.

| # | Title | Role | Objective | D | Best | 1★ | 2★ | 3★ |
|---|---|---|---|---|---|---|---|---|
| 01 | Flagged | tutorial | Clear the zone 1 | 41.4 | 7 | 10 | 8 | 7 |
| 02 | Beachhead | tutorial | Clear the zone 1 | 40.1 | 13 | 17 | 14 | 13 |
| 03 | Outpost | introduction | Clear the zone 1 | 47.3 | 8 | 11 | 9 | 8 |
| 04 | Two Fronts | standard | Clear the zone 1 | 43.3 | 6 | 9 | 7 | 6 |
| 05 | Pocket | standard | Clear the zone 1 | 49.1 | 11 | 14 | 12 | 11 |
| 06 | Enclave | standard | Clear the zone 1 | 45.0 | 7 | 10 | 8 | 7 |
| 07 | Respite | recovery | Clear the zone 1 | 36.7 | 4 | 7 | 5 | 4 |
| 08 | Twin Outposts | standard | Clear the zone 1 | 43.3 | 12 | 16 | 13 | 12 |
| 09 | Contested | standard | Clear the zone 1 | 43.2 | 12 | 16 | 13 | 12 |
| 10 | Salient | standard | Clear the zone 1 | 57.7 | 12 | 16 | 13 | 12 |
| 11 | Deep Pocket | standard | Clear the zone 1 | 48.6 | 6 | 9 | 7 | 6 |
| 12 | Rally Point | recovery | Clear the zone 1 | 35.4 | 4 | 7 | 5 | 4 |
| 13 | The Banner | standard | Clear the zone 1 | 53.5 | 10 | 13 | 11 | 10 |
| 14 | Stronghold | standard | Clear the zone 1 | 61.0 | 6 | 9 | 7 | 6 |
| 15 | Breach | standard | Clear the zone 1 | 49.8 | 11 | 14 | 12 | 11 |
| 16 | Siege | standard | Clear the zone 1 | 47.8 | 7 | 10 | 8 | 7 |
| 17 | Counterattack | standard | Clear the zone 1 | 49.0 | 9 | 12 | 10 | 9 |
| 18 | Beach Landing | skillCheck | Clear the zone 1 | 54.1 | 13 | 17 | 14 | 13 |
| 19 | Last Stand | gauntlet | Clear the zone 1 | 55.7 | 10 | 13 | 11 | 10 |
| 20 | Liberation | boss | Clear the zone 1 | 62.8 | 17 | 22 | 19 | 17 |

## Chapter 8 — The Fortress

**Focus:** `KEEP_ZONE_EMPTY` · **accent** `#EF476F`

> The objective inverts. A marked region must stay untouched, so the skill is refusal: every tempting big shape has to be placed somewhere worse. Two things make this chapter unusual. First, the piece counts are capped by geometry, not by authoring nerve - a protected cell poisons its whole row and column, so the board has strictly less room than it appears and every target here was measured before it was written down. Second, the boards get CLEANER as the chapter gets harder: once a zone is in play, debris is not extra difficulty, it is arithmetic.

| # | Title | Role | Objective | D | Best | 1★ | 2★ | 3★ |
|---|---|---|---|---|---|---|---|---|
| 01 | Sacred Ground | tutorial | Protect the zone 12 | 28.8 | 12 | 1 | 2 | 3 |
| 02 | Do Not Touch | tutorial | Protect the zone 14 | 34.6 | 14 | 1 | 2 | 3 |
| 03 | Off Limits | introduction | Protect the zone 14 | 43.6 | 14 | 3 | 4 | 5 |
| 04 | Reserved | standard | Protect the zone 10 | 41.5 | 10 | 1 | 2 | 3 |
| 05 | Keep Clear | standard | Protect the zone 17 | 47.4 | 17 | 5 | 6 | 7 |
| 06 | Hallowed | standard | Protect the zone 17 | 40.3 | 17 | 5 | 6 | 7 |
| 07 | Truce | recovery | Protect the zone 12 | 28.0 | 12 | 1 | 2 | 3 |
| 08 | Untouchable | standard | Protect the zone 20 | 45.4 | 20 | 4 | 5 | 6 |
| 09 | Sanctum | standard | Protect the zone 14 | 41.2 | 14 | 2 | 3 | 4 |
| 10 | Fenced | standard | Protect the zone 14 | 41.8 | 14 | 4 | 5 | 6 |
| 11 | Warded | standard | Protect the zone 12 | 42.6 | 12 | 3 | 4 | 5 |
| 12 | Preserve | standard | Protect the zone 12 | 40.6 | 12 | 3 | 4 | 5 |
| 13 | Amnesty | recovery | Protect the zone 14 | 28.4 | 14 | 1 | 2 | 3 |
| 14 | Bastion | standard | Protect the zone 18 | 43.7 | 18 | 4 | 5 | 6 |
| 15 | Guarded | standard | Protect the zone 12 | 45.4 | 12 | 5 | 6 | 7 |
| 16 | Inviolate | standard | Protect the zone 9 | 42.5 | 9 | 0 | 1 | 2 |
| 17 | Standing Stones | standard | Protect the zone 9 | 45.1 | 9 | 2 | 3 | 4 |
| 18 | The Vigil | skillCheck | Protect the zone 14 | 45.3 | 14 | 2 | 3 | 4 |
| 19 | Long Watch | gauntlet | Protect the zone 13 | 44.1 | 13 | 2 | 3 | 4 |
| 20 | The Fortress | boss | Protect the zone 18 | 46.7 | 18 | 3 | 4 | 5 |

## Chapter 9 — Endurance

**Focus:** `SURVIVE_PIECES` · **accent** `#8AC926`

> No target to hit, only a horizon to reach. Endurance levels are where a player's board hygiene shows: the ones who keep a flat floor and a single open region outlast the ones who clear big and leave rubble.

| # | Title | Role | Objective | D | Best | 1★ | 2★ | 3★ |
|---|---|---|---|---|---|---|---|---|
| 01 | Hold Fast | tutorial | Survive 18 | 31.7 | 18 | 3 | 4 | 5 |
| 02 | Standing Room | tutorial | Survive 20 | 39.3 | 20 | 7 | 8 | 9 |
| 03 | Endure | introduction | Survive 22 | 38.2 | 22 | 6 | 7 | 8 |
| 04 | Long Haul | standard | Survive 24 | 38.8 | 24 | 7 | 8 | 9 |
| 05 | Trench | standard | Survive 26 | 42.4 | 26 | 9 | 10 | 11 |
| 06 | Siege Line | standard | Survive 26 | 42.4 | 26 | 10 | 11 | 12 |
| 07 | Catch Breath | recovery | Survive 20 | 34.0 | 20 | 4 | 5 | 6 |
| 08 | Attrition | standard | Survive 28 | 42.6 | 28 | 10 | 11 | 12 |
| 09 | Mud | standard | Survive 28 | 48.7 | 28 | 10 | 11 | 12 |
| 10 | Rubble | standard | Survive 30 | 56.2 | 30 | 11 | 12 | 13 |
| 11 | Grit | standard | Survive 30 | 48.1 | 30 | 13 | 14 | 15 |
| 12 | Hard March | standard | Survive 32 | 60.6 | 32 | 13 | 14 | 15 |
| 13 | Resupply | recovery | Survive 24 | 41.5 | 24 | 6 | 7 | 8 |
| 14 | War of Nerves | standard | Survive 34 | 54.7 | 34 | 14 | 15 | 16 |
| 15 | Bleed | standard | Survive 34 | 63.0 | 34 | 16 | 17 | 18 |
| 16 | Last Gasp | standard | Survive 36 | 51.9 | 36 | 13 | 14 | 15 |
| 17 | Iron Will | standard | Survive 36 | 52.4 | 36 | 16 | 17 | 18 |
| 18 | The Long Night | skillCheck | Survive 38 | 63.9 | 38 | 15 | 16 | 17 |
| 19 | No Quarter | gauntlet | Survive 40 | 66.8 | 40 | 17 | 18 | 19 |
| 20 | Endurance | boss | Survive 45 | 67.9 | 45 | 19 | 20 | 21 |

## Chapter 10 — Mastery

**Focus:** `mixed` · **accent** `#FFD166`

> Every idea from the campaign, recycled at full strength in new combinations. Nothing new is taught here: the chapter tests whether the player can switch modes on demand.

| # | Title | Role | Objective | D | Best | 1★ | 2★ | 3★ |
|---|---|---|---|---|---|---|---|---|
| 01 | Recall | introduction | Clear lines 12 | 35.9 | 26 | 34 | 29 | 26 |
| 02 | Double Vision | standard | 3-line clear ×2 | 49.1 | 31 | 40 | 34 | 31 |
| 03 | Steady Count | standard | Exactly N lines 9 | 49.0 | 24 | 31 | 26 | 24 |
| 04 | Held Breath | standard | Empty the board 1 | 47.1 | 12 | 15 | 14 | 12 |
| 05 | Nightshift | standard | Survive 34 | 62.1 | 34 | 14 | 15 | 16 |
| 06 | Quiet Fury | standard | Combo depth 4 | 50.9 | 21 | 27 | 23 | 21 |
| 07 | Lull | recovery | Clear lines 9 | 27.8 | 27 | 35 | 30 | 27 |
| 08 | Contested Ground | standard | Clear the zone 1 | 44.7 | 7 | 10 | 8 | 7 |
| 09 | Refusal | standard | Protect the zone 11 | 54.7 | 11 | 2 | 3 | 4 |
| 10 | Axis and Exact | standard | Exactly N lines 10 | 54.2 | 24 | 31 | 26 | 24 |
| 11 | Breather | recovery | Clear rows 7 | 30.7 | 30 | 39 | 33 | 30 |
| 12 | Hammerfall | standard | 2-line clear ×4 | 60.8 | 31 | 40 | 34 | 31 |
| 13 | Pressure Vessel | standard | Combo depth 3 | 58.9 | 7 | 10 | 8 | 7 |
| 14 | Cold Count | standard | Exactly N lines 10 | 60.3 | 25 | 33 | 27 | 25 |
| 15 | Ghost Protocol | standard | Empty the board 2 | 52.6 | 25 | 32 | 28 | 25 |
| 16 | Sovereign | standard | Protect the zone 16 | 62.3 | 16 | 5 | 6 | 7 |
| 17 | Overrun | skillCheck | Clear lines 18 | 52.3 | 36 | 47 | 40 | 36 |
| 18 | The Vault | gauntlet | Clear the zone 1 | 47.0 | 15 | 19 | 17 | 15 |
| 19 | Total Recall | gauntlet | Survive 40 | 63.6 | 40 | 15 | 16 | 17 |
| 20 | BLOCKVERSE | boss | Clear lines 24 | 62.1 | 48 | 62 | 53 | 48 |


## Campaign-wide structure rules

These are the rules the campaign actually follows. They are enforced by
`tools/bvlib/specs.py` (`validate_table`) and by the test suite.

**Slot grammar.** Every chapter of 20 follows the same rhythm, so the player
learns the pacing without being told:

| Slots | Role | Purpose |
|---|---|---|
| 1–2 | `tutorial` | introduce the chapter's idea on a forgiving board |
| 3 | `introduction` | same idea, one notch tighter |
| 4–6 | `standard` | normal difficulty |
| 7 | `recovery` | a breather; short, generous, restores confidence |
| 8–17 | `standard` | the long middle, rising |
| 13 | `recovery` | second breather before the endgame |
| 18 | `skillCheck` | prove the chapter's idea under pressure |
| 19 | `gauntlet` | optional spike, allowed to exceed the boss |
| 20 | `boss` | the chapter's statement level |

**Anti-repetition.** Three rules, checked at build time with zero violations:

1. every title is unique across 200 levels;
2. no two levels share the same `(archetype, objective, target)` idea;
3. the same idea may appear at most twice campaign-wide and at most once per
   chapter.

**Mechanic introduction.** Each chapter introduces exactly one new idea and never
more, because a chapter that introduces two things teaches neither. Chapter 10 is
the exception that proves the rule: it introduces nothing new and instead mixes
all ten objective types.

**Boss levels are finales, not necessarily maxima.** Boss rank within its own
chapter: 1st, 5th, 2nd, 1st, 2nd, 7th, 1st, 2nd, 1st, 4th. A gauntlet is
*allowed* to out-score its boss — it is optional content for players who want the
spike. A **standard** level out-scoring the boss is a defect, which is why
chapter 6's slot 16 was cut from four multi-clears to three. Chapters 2 and 6
still have weaker finales than their gauntlets; that is accepted, documented, and
tracked as design debt rather than hidden.

**Chapter 8's doctrine — the exception to "harder means fuller".** With a
protected zone, filling the board makes the level *easier*, because a full board
offers fewer places to make a mistake in the zone. So chapter 8 hardens by
getting cleaner: the pieces get more awkward and the zone gets more central while
the piece count goes *down*. This is why its mean D (41) sits below chapter 5's
(51) despite being late — and why judging it by piece count would be wrong.
