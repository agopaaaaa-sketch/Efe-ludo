const PATH = [
  [4,0], [4,1], [4,2], [4,3], [3,3], [2,3], [1,3], [0,3],
  [0,4], [0,5], [1,5], [2,5], [3,5], [4,5],
  [4,6], [4,7], [4,8], [5,8], [6,8], [7,8], [8,8], [8,7], [8,6], [8,5], [8,4], [8,3], [7,3], [6,3], [5,3], [4,3], [4,4]
];

const state = {
  turn: "red",
  dice: null,
  pos: { red: -1, blue: -1 },
  gameOver: false
};

function updateTurnBanner() {
  const turnEl = document.getElementById("turn-banner");
  if (!turnEl) return;
  turnEl.textContent = "Sıra: " + (state.turn === "red" ? "Kırmızı" : "Mavi");
  turnEl.style.backgroundColor = state.turn === "red" ? "#ff4757" : "#2ed573";
}

function drawBoard() {
  const boardEl = document.getElementById("board");
  if (!boardEl) return;
  boardEl.innerHTML = "";
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";

      if (r === 1 && c === 1) cell.classList.add("red");
      if (r === 7 && c === 7) cell.classList.add("blue");
      if (r === 4 && c === 4) {
        cell.classList.add("center");
        cell.textContent = "★";
      }

      const redPos = PATH[state.pos.red];
      const bluePos = PATH[state.pos.blue];

      if (redPos && redPos[0] === r && redPos[1] === c) {
        const token = document.createElement("div");
        token.className = "token red";
        token.onclick = () => moveToken("red");
        cell.appendChild(token);
      }

      if (bluePos && bluePos[0] === r && bluePos[1] === c) {
        const token = document.createElement("div");
        token.className = "token blue";
        token.onclick = () => moveToken("blue");
        cell.appendChild(token);
      }

      boardEl.appendChild(cell);
    }
  }
  updateTurnBanner();
}

function moveToken(player) {
  if (state.gameOver || player !== state.turn) return;
  const currentPos = state.pos[player];
  const steps = state.dice;

  if (currentPos === -1) {
    if (steps === 6) {
      state.pos[player] = 0;
    } else {
      return;
    }
  } else {
    const nextPos = currentPos + steps;
    if (nextPos >= PATH.length) {
      return;
    }
    state.pos[player] = nextPos;
  }
  state.turn = state.turn === "red" ? "blue" : "red";
  state.dice = null;
  drawBoard();
}

function rollDice() {
  if (state.gameOver) return;
  state.dice = Math.floor(Math.random() * 6) + 1;
  const statusEl = document.getElementById("status-msg");
  if (statusEl) statusEl.textContent = "Zar: " + state.dice;
}

function resetGame() {
  state.pos = { red: -1, blue: -1 };
  state.turn = "red";
  state.dice = null;
  state.gameOver = false;
  const statusEl = document.getElementById("status-msg");
  if (statusEl) statusEl.textContent = "Oyuna başla";
  drawBoard();
}

document.addEventListener("DOMContentLoaded", () => {
  const rollBtn = document.getElementById("roll-btn");
  const resetBtn = document.getElementById("reset-btn");
  if (rollBtn) rollBtn.onclick = rollDice;
  if (resetBtn) resetBtn.onclick = resetGame;
  drawBoard();
});
