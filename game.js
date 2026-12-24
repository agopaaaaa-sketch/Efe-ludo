const PATH = [
  [4,0], [4,1], [4,2], [4,3], [3,3], [2,3], [1,3], [0,3],
  [0,4], [0,5], [1,5], [2,5], [3,5], [4,5], [4,6], [4,7],
  [4,8], [5,8], [6,8], [7,8], [8,8], [8,7], [8,6], [8,5],
  [8,4], [8,3], [7,3], [6,3], [5,3], [4,3], [4,4]
];

const state = {
  turn: "red",
  dice: null,
  pos: { red: -1, blue: -1 },
  gameOver: false
};

const boardEl = document.getElementById("board");
const diceEl = document.getElementById("dice");
const turnEl = document.getElementById("turn-banner");
const statusEl = document.getElementById("status-msg");
const rollBtn = document.getElementById("roll-btn");
const resetBtn = document.getElementById("reset-btn");

function updateTurnBanner() {
  turnEl.textContent = "Sıra: " + (state.turn === "red" ? "Kırmızı" : "Mavi");
  turnEl.style.backgroundColor = state.turn === "red" ? "#ff4757" : "#2ed573";
}

function drawBoard() {
  boardEl.innerHTML = "";
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";

      if (PATH.some(([pr, pc]) => pr === r && pc === c)) {
        if (r === 1 && c === 1) cell.classList.add("base-red");
        if (r === 7 && c === 7) cell.classList.add("base-blue");
      }
      if (r === 4 && c === 4) {
        cell.classList.add("center");
        cell.textContent = "⭐";
      }

      const redPos = PATH[state.pos.red];
      const bluePos = PATH[state.pos.blue];

      if (redPos && redPos[0] === r && redPos[1] === c) {
        const token = document.createElement("div");
        token.className = "token red " + (state.turn === "red" ? "active" : "");
        token.onclick = () => moveToken("red");
        cell.appendChild(token);
      }

      if (bluePos && bluePos[0] === r && bluePos[1] === c) {
        const token = document.createElement("div");
        token.className = "token blue " + (state.turn === "blue" ? "active" : "");
        token.onclick = () => moveToken("blue");
        cell.appendChild(token);
      }

      boardEl.appendChild(cell);
    }
  }
  updateTurnBanner();
}

function rollDice() {
  if (state.gameOver || state.dice !== null) return;
  const val = Math.floor(Math.random() * 6) + 1;
  state.dice = val;
  diceEl.textContent = String(val);

  const currentPos = state.pos[state.turn];
  if (currentPos === -1 && val !== 6) {
    statusEl.textContent = val + " geldi! Oyuna başlamak için 6 atmalısın.";
    setTimeout(() => {
      state.dice = null;
      diceEl.textContent = "?";
      nextTurn();
    }, 1500);
  } else {
    statusEl.textContent = val + " geldi! Taşını seç ve ilerlet.";
  }
}

function moveToken(player) {
  if (state.gameOver || player !== state.turn || state.dice === null) return;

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
      statusEl.textContent = "Hedefe ulaşmak için tam sayı atmalısın!";
      return;
    }
    state.pos[player] = nextPos;
  }

  // Rakip yeme kontrolü
  const opponent = player === "red" ? "blue" : "red";
  if (state.pos[player] !== -1 && state.pos[player] === state.pos[opponent]) {
    state.pos[opponent] = -1;
    statusEl.textContent = player.toUpperCase() + " oyuncusu rakibini yedi!";
  }

  // Bitiş kontrolü
  if (state.pos[player] === PATH.length - 1) {
    state.gameOver = true;
    statusEl.textContent = "🎉 " + player.toUpperCase() + " kazandı!";
    if (window.CoinStore) {
      CoinStore.addCoins(50);
    }
    drawBoard();
    return;
  }

  const rolledSix = state.dice === 6;
  state.dice = null;
  diceEl.textContent = "?";

  if (rolledSix) {
    statusEl.textContent = "6 attın! Tekrar zar atma hakkı.";
  } else {
    nextTurn();
  }

  drawBoard();
}

function nextTurn() {
  state.turn = state.turn === "red" ? "blue" : "red";
  state.dice = null;
  diceEl.textContent = "?";
  updateTurnBanner();
}

function resetGame() {
  state.turn = "red";
  state.dice = null;
  state.pos = { red: -1, blue: -1 };
  state.gameOver = false;
  diceEl.textContent = "?";
  statusEl.textContent = "Yeni oyun başladı. Zar at!";
  drawBoard();
}

rollBtn.onclick = rollDice;
resetBtn.onclick = resetGame;

drawBoard();
