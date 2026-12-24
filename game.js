const PATH = [
  [4,0], [4,1], [4,2], [4,3], [3,3], [2,3], [1,3], [0,3],
  [0,4], [0,5], [1,5], [2,5], [3,5], [4,5],
  [4,6], [4,7], [4,8], [5,8], [6,8], [7,8], [8,8], [8,7], [8,6], [8,5], [8,4], [8,3], [7,3], [6,3], [5,3], [4,3], [4,4]
];

const PLAYERS = ["red", "green", "yellow", "blue"];

const state = {
  turnIndex: 0,
  dice: null,
  pos: { red: -1, green: -1, yellow: -1, blue: -1 },
  gameOver: false
};

function getTurnColor() {
  return PLAYERS[state.turnIndex];
}

function updateTurnBanner() {
  const turnEl = document.getElementById("turn-banner");
  if (!turnEl) return;
  const color = getTurnColor();
  const colorNames = {
    red: "Kırmızı",
    green: "Yeşil",
    yellow: "Sarı",
    blue: "Mavi"
  };
  const colorCodes = {
    red: "#ff4757",
    green: "#2ed573",
    yellow: "#ecca1e",
    blue: "#1e90ff"
  };
  turnEl.textContent = "Sıra: " + colorNames[color];
  turnEl.style.backgroundColor = colorCodes[color];
}

function drawBoard() {
  const boardEl = document.getElementById("board");
  if (!boardEl) return;
  boardEl.innerHTML = "";
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";

      if (r === 1 && c === 1) cell.classList.add("red-base");
      if (r === 1 && c === 7) cell.classList.add("green-base");
      if (r === 7 && c === 7) cell.classList.add("blue-base");
      if (r === 7 && c === 1) cell.classList.add("yellow-base");
      if (r === 4 && c === 4) {
        cell.classList.add("center");
        cell.textContent = "★";
      }

      PLAYERS.forEach(color => {
        const posIndex = state.pos[color];
        const pos = PATH[posIndex];
        if (pos && pos[0] === r && pos[1] === c) {
          const token = document.createElement("div");
          token.className = "token " + color;
          if (color === getTurnColor()) {
            token.classList.add("active");
          }
          token.onclick = () => moveToken(color);
          cell.appendChild(token);
        }
      });

      boardEl.appendChild(cell);
    }
  }
  updateTurnBanner();
}

function moveToken(player) {
  if (state.gameOver || player !== getTurnColor()) return;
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

  // Bitiş kontrolü
  if (state.pos[player] === PATH.length - 1) {
    state.gameOver = true;
    const statusEl = document.getElementById("status-msg");
    if (statusEl) statusEl.textContent = player.toUpperCase() + " kazandı!";
    drawBoard();
    return;
  }

  state.turnIndex = (state.turnIndex + 1) % PLAYERS.length;
  state.dice = null;
  drawBoard();
}

function rollDice() {
  if (state.gameOver || state.dice !== null) return;
  const val = Math.floor(Math.random() * 6) + 1;
  state.dice = val;
  const statusEl = document.getElementById("status-msg");
  if (statusEl) statusEl.textContent = "Zar: " + val;
}

function resetGame() {
  state.pos = { red: -1, green: -1, yellow: -1, blue: -1 };
  state.turnIndex = 0;
  state.dice = null;
  state.gameOver = false;
  const statusEl = document.getElementById("status-msg");
  if (statusEl) statusEl.textContent = "Yeni oyun başladı. Zar at!";
  drawBoard();
}

document.addEventListener("DOMContentLoaded", () => {
  const rollBtn = document.getElementById("roll-btn");
  const resetBtn = document.getElementById("reset-btn");
  if (rollBtn) rollBtn.onclick = rollDice;
  if (resetBtn) resetBtn.onclick = resetGame;
  drawBoard();
});
