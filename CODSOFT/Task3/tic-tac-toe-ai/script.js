const HUMAN = "X";
const AI = "O";
const EMPTY = "";

const boardElement = document.querySelector("#board");
const statusElement = document.querySelector("#status");
const resetRoundButton = document.querySelector("#resetRound");
const resetScoresButton = document.querySelector("#resetScores");
const humanScoreElement = document.querySelector("#humanScore");
const drawScoreElement = document.querySelector("#drawScore");
const aiScoreElement = document.querySelector("#aiScore");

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

let board = Array(9).fill(EMPTY);
let gameOver = false;
let scores = {
  human: 0,
  draw: 0,
  ai: 0,
};

function createBoard() {
  boardElement.innerHTML = "";

  board.forEach((value, index) => {
    const cell = document.createElement("button");
    cell.className = "cell";
    cell.type = "button";
    cell.textContent = value;
    cell.setAttribute("aria-label", `Square ${index + 1}`);
    cell.addEventListener("click", () => handleHumanMove(index));
    boardElement.appendChild(cell);
  });

  updateBoard();
}

function updateBoard(winningLine = []) {
  const cells = [...document.querySelectorAll(".cell")];

  cells.forEach((cell, index) => {
    cell.textContent = board[index];
    cell.disabled = gameOver || board[index] !== EMPTY;
    cell.classList.toggle("ai", board[index] === AI);
    cell.classList.toggle("win", winningLine.includes(index));
  });

  humanScoreElement.textContent = scores.human;
  drawScoreElement.textContent = scores.draw;
  aiScoreElement.textContent = scores.ai;
}

function handleHumanMove(index) {
  if (gameOver || board[index] !== EMPTY) {
    return;
  }

  board[index] = HUMAN;
  updateBoard();

  const humanResult = getGameResult(board);
  if (humanResult.finished) {
    finishRound(humanResult);
    return;
  }

  statusElement.textContent = "AI is thinking...";

  window.setTimeout(() => {
    const bestMove = findBestMove(board);
    board[bestMove] = AI;

    const aiResult = getGameResult(board);
    if (aiResult.finished) {
      finishRound(aiResult);
      return;
    }

    statusElement.textContent = "Your turn. Choose a square.";
    updateBoard();
  }, 350);
}

function finishRound(result) {
  gameOver = true;

  if (result.winner === HUMAN) {
    scores.human += 1;
    statusElement.textContent = "You won this round.";
  } else if (result.winner === AI) {
    scores.ai += 1;
    statusElement.textContent = "AI wins this round.";
  } else {
    scores.draw += 1;
    statusElement.textContent = "Draw. The AI defended perfectly.";
  }

  updateBoard(result.winningLine);
}

function resetRound() {
  board = Array(9).fill(EMPTY);
  gameOver = false;
  statusElement.textContent = "Your turn. Choose a square.";
  updateBoard();
}

function resetScores() {
  scores = {
    human: 0,
    draw: 0,
    ai: 0,
  };
  resetRound();
}

function getGameResult(currentBoard) {
  for (const line of winningLines) {
    const [a, b, c] = line;
    const sameSymbol =
      currentBoard[a] &&
      currentBoard[a] === currentBoard[b] &&
      currentBoard[a] === currentBoard[c];

    if (sameSymbol) {
      return {
        finished: true,
        winner: currentBoard[a],
        winningLine: line,
      };
    }
  }

  if (!currentBoard.includes(EMPTY)) {
    return {
      finished: true,
      winner: null,
      winningLine: [],
    };
  }

  return {
    finished: false,
    winner: null,
    winningLine: [],
  };
}

function findBestMove(currentBoard) {
  let bestScore = -Infinity;
  let move = null;

  currentBoard.forEach((cell, index) => {
    if (cell !== EMPTY) {
      return;
    }

    currentBoard[index] = AI;
    const score = minimax(currentBoard, 0, false, -Infinity, Infinity);
    currentBoard[index] = EMPTY;

    if (score > bestScore) {
      bestScore = score;
      move = index;
    }
  });

  return move;
}

function minimax(currentBoard, depth, isAiTurn, alpha, beta) {
  const result = getGameResult(currentBoard);

  if (result.finished) {
    if (result.winner === AI) {
      return 10 - depth;
    }

    if (result.winner === HUMAN) {
      return depth - 10;
    }

    return 0;
  }

  if (isAiTurn) {
    let bestScore = -Infinity;

    for (let index = 0; index < currentBoard.length; index += 1) {
      if (currentBoard[index] !== EMPTY) {
        continue;
      }

      currentBoard[index] = AI;
      const score = minimax(currentBoard, depth + 1, false, alpha, beta);
      currentBoard[index] = EMPTY;

      bestScore = Math.max(score, bestScore);
      alpha = Math.max(alpha, bestScore);

      if (beta <= alpha) {
        break;
      }
    }

    return bestScore;
  }

  let bestScore = Infinity;

  for (let index = 0; index < currentBoard.length; index += 1) {
    if (currentBoard[index] !== EMPTY) {
      continue;
    }

    currentBoard[index] = HUMAN;
    const score = minimax(currentBoard, depth + 1, true, alpha, beta);
    currentBoard[index] = EMPTY;

    bestScore = Math.min(score, bestScore);
    beta = Math.min(beta, bestScore);

    if (beta <= alpha) {
      break;
    }
  }

  return bestScore;
}

resetRoundButton.addEventListener("click", resetRound);
resetScoresButton.addEventListener("click", resetScores);

createBoard();
