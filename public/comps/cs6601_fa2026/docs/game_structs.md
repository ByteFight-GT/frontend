# Gomoku game structs

Each turn your bot receives a `GameState` describing what it can see and returns
an `Action` with an optional defuse and the stones to place. A malformed or
illegal action forfeits the game. Rule values are in
[game_constants.py](../game/game_constants.py); numbers below use the defaults.

```python
from game import Action, GameState
```

## Coordinates and shared types

- Locations in actions and detector readings are **(row, col)**, with `(0, 0)`
  in the upper-left corner. Access the board as `board[row][col]`.
- Single-move helpers and the `player_cells` / `enemy_cells` properties use
  **(x, y)**: x is the column and y is the row. The grid is `board[y][x]`.
- `apply_turn(action)` and `forecast_turn(action)` use the action's **(row, col)**
  coordinates.

| Type | Meaning |
| --- | --- |
| `Player` | `"black"` or `"white"`. |
| `Signal` | `"low"`, `"medium"`, `"high"`, or `"none"`. |
| `Coordinate` | Integer from 0 through `BOARD_SIZE - 1` (15 by default). |
| `Location` | A pair of coordinates. |
| `Cell` | `0` (empty), `1` (white stone), or `2` (black stone). |
| `Row` | A list of `BOARD_SIZE` cells. |
| `Grid` | A list of `BOARD_SIZE` rows: a 16x16 board by default. |

`opponent_of(player)` returns the other colour.

## SignalReading

Detector feedback for one of the stones you placed on your previous turn.

| Field | Meaning |
| --- | --- |
| `loc` | Where the stone was placed, as `(row, col)`, or `None`. |
| `signal` | `"low"`, `"medium"`, `"high"`, `"none"`, or `None`. |

The detector counts hidden mines in the **3x3 square** around the stone, using
the mines as they were at the start of that turn, before any defuse or placement:

- `"low"`: 0 mines.
- `"medium"`: 1 mine.
- `"high"`: 2 or more mines.
- `"none"`: the stone did not survive, either because it landed on a mine or
  because another placement's blast removed it. This reading is never noisy.

Low, medium, and high readings are correct **95% of the time** with the default
rules; otherwise they report a different level.

`last_signals` has one reading per chosen move and always two entries.
A stone placed only by a successful defuse does not add a reading.
Unused entries have `loc=None` and `signal=None`. Both are blank on your first
turn; the second is blank on black's second turn, after its one-stone opening.
Skip entries whose `loc` is `None`.

## StoneCounts

Number of stones each player currently has on the board:
`stone_counts.black` and `stone_counts.white`.

## GameState

Everything your bot can see at the start of its turn, passed to `play(obs)`.

| Field | Meaning |
| --- | --- |
| `board` | The 16x16 board, indexed as `board[row][col]`. |
| `you` | Your colour, `"black"` or `"white"`. |
| `opponent` | Your opponent's colour. |
| `turn_number` | Turn about to be played, counting both players' turns from 1. Black plays odd turns; white plays even turns. |
| `turns_remaining` | Your turns left, including this one. Each player gets 50 by default. |
| `opponent_turns_remaining` | Your opponent's turns left. |
| `moves_required` | Exactly how many moves to submit: 1 on black's first turn and 2 otherwise. |
| `opponent_moves_required` | Moves your opponent must submit next turn: 1 on black's first turn and 2 otherwise. |
| `defuses_remaining` | Your attempts left. Start with 1 and gain 1 after every 3 of your own turns. Unused attempts carry over without a limit. |
| `opponent_defuses_remaining` | Your opponent's defuse attempts left. |
| `time_left` | Seconds left on your game clock. It runs during your turns; reaching 0 loses the game. |
| `opponent_time_left` | Seconds left on your opponent's clock. |
| `revealed_mines` | `(row, col)` of every successfully defused mine. Exploded mines are not listed. |
| `stone_counts` | Current stone counts. If nobody makes six before the turn limit, the player with more stones wins. |
| `last_signals` | Detector readings for your previous turn; see `SignalReading`. |

### Helpers

| Helper | What it does |
| --- | --- |
| `get_dim_x()` | Returns the number of columns (16). |
| `get_dim_y()` | Returns the number of rows (16). |
| `player_cells` | Your occupied cells as `(x, y)` coordinates. This is a property, not a method. |
| `enemy_cells` | Your opponent's occupied cells as `(x, y)` coordinates. This is a property, not a method. |
| `is_game_over()` | Returns whether a player has won or both players have no turns left. |
| `you_win()` | Returns whether the current player has won. |
| `opponent_wins()` | Returns whether the opponent has won. |
| `apply_move(x, y)` | Places one stone immediately on this state, updates the stone count, and decreases `moves_required`. Raises `ValueError` if invalid. |
| `apply_turn(action)` | Validates and places exactly `moves_required` distinct, empty targets, then switches sides. Returns `None`. |
| `forecast_move(x, y)` | Returns a deep copy with one mine-free placement at `(x, y)`. |
| `forecast_turn(action)` | Returns a deep copy after the action's placements. |

These are simulation helpers: **mines and defusing are not simulated**.
Completing a turn switches `you` and `opponent` to the next side to move.
Use the forecast helpers for searching, or copy with `obs.model_copy(deep=True)`
before using `apply_move` / `apply_turn`, to keep the original state intact.
You still need to return an `Action` to play on the actual board.

## Action

What your bot returns from `play(obs)`: one full turn. The engine handles the
optional defuse first, then places your stones.

| Field | Meaning |
| --- | --- |
| `defuse` | `(row, col)` of an empty cell to try defusing, or `None` to skip (the default). Requires at least one attempt left. Uses one attempt whether or not a mine is found; moves are placed either way. Success places your stone at the defuse target immediately. |
| `moves` | Exactly `obs.moves_required` different, empty cells as `(row, col)`. One may be the defuse target: failure still places that move, and success places only one stone at that cell. |
For a two-stone turn, assuming both cells are empty and a defuse attempt is left:

```python
return Action(defuse=(3, 4), moves=[(3, 4), (5, 5)])
```

The models automatically limit actions and signal lists to at most two entries. The engine also checks that your action contains exactly
the required number of legal placements. A malformed or illegal action forfeits
the game.
