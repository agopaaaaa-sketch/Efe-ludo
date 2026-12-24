const PATH = [
  [4,0],[4,1],[4,2],[4,3],[3,3],[2,3],[1,3],[0,3],
  [0,4],[0,5],[1,5],[2,5],[3,5],[4,5],[4,6],[4,7],
  [4,8],[5,8],[6,8],[6,7],[6,6],[6,5],[7,5],[8,5],
  [8,4],[8,3],[7,3],[6,3],[5,3],[4,3],[4,4]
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

function drawBoard() {
  boardEl.innerHTML = "";
  for (let r = 0; r &lt; 9; r++) {
    for (let c = 0; c &lt; 9; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      if (PATH.some(([pr, pc]) =&gt; pr === r &amp;&amp; pc === c)) cell.classList.add("path");
      if (r === 1 &amp;&amp; c === 1) cell.classList.add("home-red");
      if (r === 7 &amp;&amp; c === 7) cell.classList.add("home-blue");
      if (r === 4 &amp;&amp; c === 4) {
        cell.classList.add("center");
        cell.textContent = "★";
      }

      const redCoord = state.pos.red === -1 ? [1, 1] : PATH[state.pos.red];
      const blueCoord = state.pos.blue === -1 ? [7, 7] : PATH[state.pos.blue];

      if (redCoord[0] === r &amp;&amp; redCoord[1] === c) {
        const t = document.createElement("div");
        t.className = "token red" + (state.turn === "red" &amp;&amp; state.dice ? " active" : "");
        t.onclick = () =&gt; moveToken("red");
        cell.appendChild(t);
      }
      if (blueCoord[0] === r &amp;&amp; blueCoord[1] === c) {
        const t = document.createElement("div");
        t.className = "token blue" + (state.turn === "blue" &amp;&amp; state.dice ? " active" : "");
        t.onclick = () =&gt; moveToken("blue");
        cell.appendChild(t);
      }
      boardEl.appendChild(cell);
    }
  }
  turnEl.textContent = "Sıra: " + (state.turn === "red" ? "Kırmızı" : "Mavi");
  turnEl.style.background = state.turn === "red" ? "#dc2626" : "#2563eb";
}

function rollDice() {
  if (state.gameOver || state.dice !== null) return;
  const val = Math.floor(Math.random() * 6) + 1;
  state.dice = val;
  diceEl.textContent = String(val);

  if (state.pos[state.turn] === -1 &amp;&amp; val !== 6) {
    statusEl.textContent = val + " geldi! Çıkmak için 6 lazım, sıra geçti.";
    setTimeout(nextTurn, 700);
  } else {
    statusEl.textContent = val + " geldi! Taşına dokunarak ilerlet.";
  }
  drawBoard();
}

function moveToken(player) {
  if (state.gameOver || player !== state.turn || state.dice === null) return;
  if (state.pos[player] === -1) {
    if (state.dice !== 6) return;
    state.pos[player] = player === "red" ? 0 : 14;
  } else {
    state.pos[player] = Math.min(PATH.length - 1, state.pos[player] + state.dice);
  }

  if (state.pos[player] === PATH.length - 1) {
    state.gameOver = true;
    statusEl.textContent = (player === "red" ? "Kırmızı" : "Mavi") + " kazandı! +25 coin!";
    if (window.CoinStore) CoinStore.addCoins(25);
    drawBoard();
    return;
  }

  const rolledSix = state.dice === 6;
  state.dice = null;
  if (!rolledSix) nextTurn();
  else {
    statusEl.textContent = "6 attın! Tekrar zar at.";
    drawBoard();
  }
}

function nextTurn() {
  state.dice = null;
  state.turn = state.turn === "red" ? "blue" : "red";
  statusEl.textContent = "Sıra " + (state.turn === "red" ? "Kırmızı" : "Mavi") + " oyuncuda.";
  drawBoard();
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
