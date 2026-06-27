# Tic-Tac-Toe AI

This project is a complete browser-based Tic-Tac-Toe game where a human player plays against an unbeatable AI.

- Human player: `X`
- AI player: `O`
- Algorithm: Minimax with Alpha-Beta Pruning
- Setup: No package installation required

## Project Structure

```text
tic-tac-toe-ai/
  index.html   Page structure
  styles.css   Visual design
  script.js    Game rules and AI
  README.md    Guide and explanation
```

## How To Run

### Option 1: Open Directly

1. Open the `tic-tac-toe-ai` folder.
2. Double-click `index.html`.
3. The game will open in your browser.

### Option 2: Run With A Local Server

If you have Python installed, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## How To Play

1. You play as `X`.
2. Click any empty square.
3. The AI responds as `O`.
4. First player to place three marks in a row wins.
5. A full board with no winner is a draw.

Because the AI uses Minimax, it will always choose the best available move. With correct play from both sides, Tic-Tac-Toe ends in a draw.

## How The Code Works

### 1. Board Representation

The board is stored as an array of 9 values:

```js
let board = ["", "", "", "", "", "", "", "", ""];
```

Each index represents one square:

```text
0 | 1 | 2
3 | 4 | 5
6 | 7 | 8
```

Empty squares contain `""`, human moves contain `"X"`, and AI moves contain `"O"`.

### 2. Winning Lines

The game checks all possible winning combinations:

```js
const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
```

Rows, columns, and diagonals are all included.

### 3. Human Move

When you click a square, `handleHumanMove(index)` runs.

It:

1. Places `X` in the selected square.
2. Checks whether the human won or caused a draw.
3. Lets the AI calculate the best response.

### 4. AI Move

The AI uses `findBestMove(board)`.

That function tests every empty square by temporarily placing `O`, then asks Minimax how good that move is.

The move with the highest score is selected.

### 5. Minimax

Minimax is a search algorithm for two-player games.

It assumes:

- The AI will always try to maximize its score.
- The human will always try to minimize the AI's score.

The scoring system is:

```text
AI win      +10
Human win   -10
Draw          0
```

Depth is included so the AI prefers faster wins and slower losses:

```js
if (result.winner === AI) {
  return 10 - depth;
}

if (result.winner === HUMAN) {
  return depth - 10;
}
```

### 6. Alpha-Beta Pruning

Alpha-Beta Pruning is an optimization for Minimax.

It skips branches that cannot improve the final decision. The result is the same as normal Minimax, but the AI can reach the answer with fewer checks.

In this project:

- `alpha` tracks the best score the AI can guarantee.
- `beta` tracks the best score the human can force.
- When `beta <= alpha`, the search stops checking that branch.

## Important Functions

### `getGameResult(currentBoard)`

Checks whether the game is finished.

Returns:

- Winner if someone has three in a row
- Draw if the board is full
- Unfinished result if moves remain

### `findBestMove(currentBoard)`

Loops through every empty square and chooses the move with the best Minimax score.

### `minimax(currentBoard, depth, isAiTurn, alpha, beta)`

Recursively explores future moves and returns a score for the board.

## Build Notes

This project uses plain HTML, CSS, and JavaScript, so there is no build tool.

To submit or share the project, keep these files together:

```text
index.html
styles.css
script.js
README.md
```

You can zip the `tic-tac-toe-ai` folder and submit it as a complete project.

## Ideas For Extension

- Add a difficulty selector.
- Let the player choose `X` or `O`.
- Add sound effects.
- Add move history.
- Add animations for winning lines.
