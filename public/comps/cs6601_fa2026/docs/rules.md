# **CS 6601 Fall 2026 Class Tournament**

![Top banner](/comps/cs6601_fa2026/docs/rules_imgs/top_banner.png)

# **Overview & TLDR**

The game is a variant of [Gomoku](https://en.wikipedia.org/wiki/Gomoku): _Connect-6 Mines_.

Two players, Black and White, play on a **16x16 grid**, and the objective of each is to **connect 6 or more of their stones in a row** (horizontally, vertically, or diagonally). **Black moves first.** Players must place **exactly 2 stones per turn**, except that Black places exactly 1 stone on the first turn.

The board also contains 10 randomly placed **explosive mines**, determined before every game, and whose locations are not provided. If you place a stone on a mine, all stones of **your color only, including the new stone,** in the **3x3 area centered on that mine** are removed. The mine also disappears permanently. When processing a turn, **the optional defuse is resolved first, all stone placements are processed before mines are triggered, and wins are calculated last**. For instance, if your moves are next to each other and look like they form 6-in-a-row, but one triggers a mine, the explosion affects both stones (and any others in the area) regardless of the order in which you returned the moves in the turn, and you don’t win the game either.

On each turn, you receive **one detector signal per stone placed on your previous turn**, associated with its location and returned move order. Stones that did not survive that turn receive a special **none** signal. Other signals are **low, medium, or high**, based on nearby mines, but may be incorrect according to the fixed noise matrix below. The none signal is never noisy. Readings are private; neither player sees the opponent's readings.

On each turn, if you have a defuse attempt available, you may **optionally** attempt to defuse a mine, by selecting a single empty square on the board. **Each player starts with 1 defuse attempt and gains 1 after every 3 of their own turns.** Unused attempts carry over without a limit. Each defuse uses 1 attempt whether or not a mine is found. You return both a defuse attempt and moves together, so the **result of your defuse is not known while you are deciding** **on moves**. The following consequences of the defuse will occur **before your moves are processed:**

- If you guessed correctly, the defused mine is removed permanently, and **a stone of your color is placed at the defuse target immediately**.
- If you guessed wrong, there is **no punishment**: your submitted stone placements are still processed normally on this turn, including move validation, mine triggers, and detector readings.
- A submitted placement may target the same cell as the defuse attempt. If the defuse fails, that placement proceeds normally. If the defuse succeeds, the overlapping placement is legal and the cell contains **just one stone**, not two.

Winning: If a winner is not decided earlier, the game ends immediately after the 50th turn by the second player (a total of 100 turns) has been fully processed (mines and wins checked). Note that this means that even with the defuse bonuses, the board can never be filled. Once this rule applies, the **player with more stones placed down wins**. If the count is tied, then the game is declared a draw.

**To start, check out the resources channel for the game api and the sample agents.**

# **Rules change Nov 22**

- **A successful defuse now places a stone of your color at the defuse target on the current turn**, instead of granting a third move on your next turn.
- **A submitted placement may overlap the defuse target.** If the defuse fails, the placement proceeds normally; if it succeeds, only one stone is placed at that cell.
- **The explosion area is now 3x3**, centered on the triggered mine.
- **Defusing no longer has a failure penalty.** Your stone placements still go through if the defuse fails.
- **Each player starts with 1 defuse attempt** and gains **1 additional attempt after every 3 of their own turns**. Each attempt is consumed whether it succeeds or fails; unused attempts carry over without a limit.
- **The number of mines has decreased from 20 to 10.**

# **Additional Gameplay Details**

- The 10 mines are all in distinct cells. Explosions do not remove opponent stones, they only remove the stones of the person who exploded a mine.
- Stone placements and defuse attempts must target cells that are empty at the start of the turn. An illegal move immediately forfeits the game. Your submitted stone placements must target distinct cells, but one may share the defuse target.
- Defusing is allowed on any turn, including Black's first, provided you have at least 1 defuse attempt remaining.
- Both players can observe stone locations, revealed defused-mine locations, the current turn number, and whose turn it is. Hidden mines remain invisible.
- Only where mines are placed and detector generation are random; all other mechanics are deterministic. Both players know the rules and detector probabilities.

## **Mines & Signals**

![Image of a mine on the board](/comps/cs6601_fa2026/docs/rules_imgs/mine.png#w=128)

Before a new turn, the player receives up to three detector signals (one for each stone you placed) for each move in the previous turn, if any. A special None signal is given for a placed stone if and only if it did not survive the turn, either because it landed on a mine or because it was caught in the blast from your other stone's mine.

The signal is determined by the number of mines in a 3x3 area around the successfully placed stone. The mine count reflects the state of the board immediately before the current turn, i.e. any mines triggered on the player or other player’s previous turns will not be included.

The detector then generates one of three signals:

- Low
- Medium
- High

No signal is generated for an unsuccessful move (a special None signal which is never noisy)
![Visual representations of each detector signal strength](/comps/cs6601_fa2026/docs/rules_imgs/signals.png)

The underlying mine counts are categorized as:

| Nearby Mines            | Signal |
| ----------------------- | ------ |
| _Move was unsuccessful_ | _None_ |
| 0                       | Low    |
| 1                       | Medium |
| 2 or more               | High   |

The detector is noisy and may report an incorrect category according to the published detector probability table, which is constant.

Detector readings are only provided to the player who placed the stone.

Opponent detector readings are not visible.

## **Noise Matrix**

| Actual Signal | P(Observed Low) | P(Observed Medium) | P(Observed High) |
| ------------- | --------------- | ------------------ | ---------------- |
| Low           | **0.95**        | 0.04               | 0.01             |
| Medium        | 0.02            | **0.95**           | 0.03             |
| High          | 0.01            | 0.04               | **0.95**         |

Note that the None signal is not noisy; it is guaranteed to only be received if a move was unsuccessful.

---

# **Time Limit and Runtime**

- Each team has **180 seconds total** across its **50 or fewer turns**, not per turn.
- To track the remaining time during a call, record `time.time()` when `play()` starts and subtract elapsed time from `obs.time_left`.
- Tournament platform: **x86-64 Linux**, **Python 3.12**, with **NumPy, PyTorch, and Scikit-learn** installed. Compiled code in other languages may be called from the Python agent.
- Agents must not make network requests or read/write outside their working directory.
- Each person's agent would have two cores and 1 GB of RAM

# **Agent Interface**

The agent subclasses `PlayerController[Action, GameState]`; see `sample_agent.py` when it is released (on or before Nov 23). Do not rename these entry points:

- `__init__(self)`: called once before the match. The same instance persists throughout the match, so instance state can retain beliefs or other information between turns.
- `play(self, obs)`: called once per turn with a `GameState`; must return an `Action`.

Import the API with `from game import Action, GameState` and `from bytefight_core import PlayerController`. Representation details are in `game/game_structs.py`.

## **GameState Fields**

Coordinates are `(row, col)` tuples, with `(0, 0)` at the upper-left corner.

| Field                                         | Meaning                                                                                                     |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `board`                                       | List of lists; `board[row][col]` is `0` for empty, `1` for White, or `2` for Black.                         |
| `you`, `opponent`                             | Color strings: `"black"` or `"white"`.                                                                      |
| `turn_number`                                 | Turn about to be played, counting both players' turns from `1`.                                             |
| `turns_remaining`, `opponent_turns_remaining` | Each player's turns left, including the pending turn.                                                       |
| `moves_required`                              | Exact number of submitted stone placements required this turn: 2, except 1 on Black's first turn. Successful defuses do not change this count. |
| `opponent_moves_required`                     | Required stone count on the opponent's next turn.                                                           |
| `defuses_remaining`                           | Your available defuse attempts: start with 1 and gain 1 after every 3 of your own turns; unused attempts carry over. |
| `opponent_defuses_remaining`                  | Your opponent's available defuse attempts.                                                                  |
| `time_left`, `opponent_time_left`             | Each player's remaining seconds at the start of this turn.                                                  |
| `revealed_mines`                              | Locations successfully defused by either player.                                                            |
| `stone_counts.black`, `stone_counts.white`    | Current on-board stone counts.                                                                              |
| `last_signals`                                | Previous-turn readings, each with `loc` and `signal`; signal values are `low`, `medium`, `high`, or `none`. |

`last_signals` always contains **at least two entries**. Missing readings are padded with both `loc` and `signal` set to Python `None`, including on the first turn and after Black's one-stone opening turn. Padding is distinct from a `none` signal associated with an actual placement.

## **Returned Action**

Return `Action(defuse=..., moves=[...])`:

- `defuse`: `None` or a single empty `(row, col)` target. Requires `obs.defuses_remaining > 0`
- `moves`: a list of exactly `obs.moves_required` distinct `(row, col)` locations, submitted together with the optional defuse target.

# **Multiple Files**

Python has rules about what directory you can import files from. If you partition your agent into several .py files, you will probably bump into these rules.

Your bot directory is imported as a Python package, so put an empty `__init__.py` file in the same directory as your controller.py file. controller.py must define exactly one PlayerController subclass, and that class is your agent.

For example, if my controller.py file wanted to import the MineBelief class from my mine_belief.py file, I could write either of these in controller.py:

from .mine_belief import MineBelief

from mine_belief import MineBelief

Files in subdirectories work the same way, as long as each subdirectory also has an `__init__.py` file.

# **LLM Usage and Plagiarism**

AI usage along the likes of ChatGPT, Gemini, Claude, or Deepseek is allowed. Coding agents are permitted. However, past students have noted hallucinations in implementations of game playing and AI algorithms. It is your responsibility to understand and validate any code that you prompt an LLM to write.

Rather than simply asking LLMs to write code for you, a strategy that will help deepen your understanding of your own program is to attempt your first pass at an algorithm without AI, then ask LLMs to validate/criticize your implementation.

Collaborating with human collaborators outside your team is not permitted.

# Local Testing

The game download will include a basic terminal interface for basic rendering of the game. It will also include a sample bot and documentation for the game API.

If you prefer a graphical representation, we will provide a desktop app available on Windows, Mac, and Linux once the competition begins:

![Preview of the desktop client interface](/comps/cs6601_fa2026/docs/rules_imgs/client_preview.png)

Starting Nov. 23, the app will be available for download from [bytefight.org/compete/cs6601_fa2026/resources](https://bytefight.org/compete/cs6601_fa2026/resources). The app offers a graphical visualization interface (in contrast to the usual terminal interface) for testing and analyzing games, as well as some helpful utilities for organizing bots, running games, and viewing match history. Note If you prefer the terminal visualization, there is no requirement to use the desktop app.

Specific documentation on app features and how to use it will also be released on the page linked above when the competition begins.

# **Submitting**

You feel ready to see how your agent will do in competition? Zip up the agent directory.

To participate in the competition:
1. If you chose the surveys option for credit, complete the pre-survey ([gatech.co1.qualtrics.com/jfe/form/SV_eqZ4yGDRoBTzUvc](https://gatech.co1.qualtrics.com/jfe/form/SV_eqZ4yGDRoBTzUvc))
2. Go to [bytefight.org](https://bytefight.org/) and register. (Please use your GT email. There is a decent chance the “Verify Code” email will be sent to your Spam folder.)
3. On Nov 23, Join the competition on [bytefight.org/compete/cs6601_fa2026/join-team](https://bytefight.org/compete/cs6601_fa2026/join-team) (it may not exist yet)

Upload the zipfile. Pick an agent to scrimmage against. Good luck\!
