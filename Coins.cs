const CoinStore = {
  KEY: "efe_ludo_coins",
  ITEMS_KEY: "efe_ludo_items",
  getCoins() {
    const val = localStorage.getItem(this.KEY);
    return val === null ? 100 : Number(val);
  },
  setCoins(amount) {
    localStorage.setItem(this.KEY, String(Math.max(0, amount)));
    this.render();
  },
  addCoins(amount) {
    this.setCoins(this.getCoins() + amount);
  },
  spendCoins(cost) {
    const current = this.getCoins();
    if (current &lt; cost) return false;
    this.setCoins(current - cost);
    return true;
  },
  getItems() {
    try { return JSON.parse(localStorage.getItem(this.ITEMS_KEY) || "[]"); }
    catch { return []; }
  },
  buyItem(id, cost) {
    if (!this.spendCoins(cost)) return false;
    const items = this.getItems();
    if (!items.includes(id)) items.push(id);
    localStorage.setItem(this.ITEMS_KEY, JSON.stringify(items));
    return true;
  },
  render() {
    const el = document.getElementById("coin-display");
    if (el) el.textContent = "🪙 " + this.getCoins();
  }
};

window.addEventListener("DOMContentLoaded", () =&gt; {
  CoinStore.render();
  const modal = document.getElementById("shop-modal");
  document.getElementById("shop-btn").onclick = () =&gt; modal.classList.remove("hidden");
  document.getElementById("close-shop").onclick = () =&gt; modal.classList.add("hidden");
  document.getElementById("daily-btn").onclick = () =&gt; {
    CoinStore.addCoins(50);
    alert("+50 coin hesabına eklendi!");
  };
  document.querySelectorAll("[data-buy]").forEach((btn) =&gt; {
    btn.onclick = () =&gt; {
      const id = btn.dataset.buy;
      const cost = Number(btn.dataset.cost);
      if (CoinStore.buyItem(id, cost)) {
        alert("Satın alındı: " + id);
      } else {
        alert("Yetersiz coin!");
      }
    };
  });
});
