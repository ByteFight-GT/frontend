# ByteFight - Connect 4

Welcome to ByteFight! Your first challenge: Connect 4. This is an example game intended to introduce you to the ByteFight platform and help you write your first agent. If you run into any issues, please join our discord [bytefight.org/discord](https://bytefight.org/discord) to reach out for help. Have fun!

## ---> Download Game Files [HERE](https://drive.google.com/drive/folders/1kXdwu88FuEHW8szsdW4wh1x7oR5mEpjx?usp=sharing) <---

## Rules

It's plain connect 4 as you've always known it, but we'll go over the rules in case you need a refresher.

There are two players: `O` and `X`, and a board which is a grid with 6 rows and 7 columns. Players take turns, with `O` going first. During their turn, a player chooses an open column to drop their 'disc' into. Open columns may not have a disc in the topmost row. Discs fall straight down and occupies the lowest available space in that column. The first player to connect four discs in a row (horizontally, vertically, or diagonally) wins. If all 42 spaces fill up completely and no player has four in a row, the game ends in a draw.

Time limits are enforced through a "chess clock": your agent has 60 seconds to use throughout the entire game. If your agent runs out of time while thinking, it automatically loses.

## The Board

`obs.board` is a list of 6 rows, each a list of 7 cells. A cell is `'O'`, `'X'`, or `'.'` for empty.

**Row 0 is the top of the board and row 5 is the floor**, so printing the rows in order shows the board the same way up as the website does:

```py
for row in obs.board:
    print(" ".join(row))
```

```
. . . . . . .
. . . . . . .
. . . . . . .
. . . . . . .
. . . . O . .
. . . X X O .     <- row 5, the floor
```

So `board[5][3]` is the bottom of column 3, and a disc dropped into a column lands in the highest-numbered empty row there. Your agent picks a *column*, not a cell - the engine works out where the disc lands.


## Getting Started

First, make sure you have the ByteFight SDK installed in your work environment. This package defines the interfaces your agent must implement in order to run on our platform. Run the following command to install the ByteFight SDK

```
pip install bytefight-core
```

Unzip the game files (download available above) into your work directory. You'll notice that there are 5 items:

- `game` - This folder contains all of the code for the Connect 4 game itself: the controller that referees a match, and the types your agent works with (`GameState`, `Action`, `Board`). The server runs this same code, so it's the source of truth for the rules. Read it as much as you like, but you don't need to change anything in it.
- `sample_agent.py` - A complete, working agent that plays random legal moves. This is your starting point - write your bot here.
- `sample_agent_advanced.py` - A much stronger reference agent: bitboards, alpha-beta search with iterative deepening, and a Connect 4 evaluation. It is the benchmark to beat - read it once you have your own bot working, and use it as a sparring partner in the meantime.
- `run_local.py` - A script that plays a full game on your machine between two agents and prints the board after every move.
- `README.md` - This file.


### The Sample Agent

The sample agent is pretty simple, but it's worth reviewing.

```py
import random

from bytefight_core import PlayerController
from game import Action, GameState


class Agent(PlayerController[Action, GameState]):
    def play(self, obs: GameState) -> Action:
        board = obs.board
        you = obs.you
        legal_moves = obs.legal_moves

        return random.choice(legal_moves)
```

**Every agent you create for ByteFight must have exactly one class that derives from `PlayerController`** (available from module `bytefight_core`). You can name the class whatever you like, but it must exist and it must extend `PlayerController[Action, GameState]` - the type parameters are how the engine knows which Pydantic models to use when talking to your agent, so subclassing a bare `PlayerController` is an error.

There's exactly one method you need to implement in this class: `play`. It takes one parameter of type `GameState` and returns an `Action`. `GameState` and `Action` are Pydantic classes defining how the game state will be communicated to your agent and how your agent will communicate the move it wants to make to the game engine. For every ByteFight competition, you should study the equivalent GameState and Action classes carefully to understand what you're working with.

You can go ahead and try making this sample agent smarter, but you might want to check out the next section first.

### Running Locally

You'll want to become familiar with running games locally so that as you iterate and improve your agent, you can run several games against different versions of your code to identify each's strengths and weaknesses. 

You can use the `run_local.py` script to pit two local agents against each other on your machine. See the available arguments for more information.

```
python run_local.py
```

Play your agent against itself, against the sample agent, and against earlier versions of itself. When it wins comfortably, you're ready to submit.

### Submitting Your Bot

This is where it gets really fun. Once you've developed a killer agent, you can see how your code stacks up to other agents on our platform, [bytefight.org](https://bytefight.org).

Create a zip file containing your agent class and any other necessary python files you may have written. You don't need to zip the game directory or anything else. A minimal zip file could look like this:

```
my_agent.zip
└── sample_agent.py     <- the file containing your PlayerController 
```

A few things to watch out for:

- **Zip the files, not the folder.** Your `.py` files have to sit at the top level of the archive. If you zip the enclosing directory instead, everything lands one level down and the platform won't find your agent. From your work directory: `zip my_agent.zip my_agent.py search.py`.
- **Exactly one class in the whole zip may derive from `PlayerController`.** Helper modules can contain anything else you like, but a second controller makes the submission ambiguous and it will be rejected.
- **Import helpers as top-level modules.** Everything is extracted side by side, so write `from search import ...`, not a relative import like `from .search import ...`.
- **Leave out `game/` and `run_local.py`.** The platform provides its own copy of the game code, so `from game import Action, GameState` keeps working - and a `game` folder of your own would just be ignored.

Then head to [bytefight.org](https://bytefight.org), upload the zip, and watch your agent play. Good luck!

