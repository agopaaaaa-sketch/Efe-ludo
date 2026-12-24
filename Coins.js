const CoinStore = {
  KEY: "efe_ludo_coins",
  ITEMS_KEY: "efe_ludo_items",

  render() {
    const el = document.getElementById("coin-display");
    if (el) el.textContent = "🟡 " + this.getCoins();
  },

  getCoins() {
    const val = localStorage.getItem(this.KEY);
    const parsed = Number(val);
    return isNaN(parsed) || val === null ? 100 : Math.max(0, parsed);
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
    if (current < cost) return false;
    this.setCoins(current - cost);
    return true;
  },

  getItems() {
    try {
      const items = localStorage.getItem(this.ITEMS_KEY);
      return items ? JSON.parse(items) : [];
    } catch {
      return [];
    }
  },

  buyItem(id, cost) {
    const items = this.getItems();
    if (items.includes(id)) {
      alert("Bu eşyaya zaten sahipsin!");
      return false;
    }
    if (!this.spendCoins(cost)) return false;
    items.push(id);
    localStorage.setItem(this.ITEMS_KEY, JSON.stringify(items));
    return true;
  }
};

window.addEventListener("DOMContentLoaded", () => {
  CoinStore.render();
  const modal = document.getElementById("shop-modal");
  if (modal) {
    document.getElementById("open-shop-btn").onclick = () => (modal.style.display = "block");
    document.getElementById("close-shop-btn").onclick = () => (modal.style.display = "none");
  }
  document.getElementById("daily-btn").onclick = () => {
    CoinStore.addCoins(50);
    alert("+50 coin hesabına eklendi!");
  };

  document.querySelectorAll("[data-buy]").forEach(btn => {
    btn.onclick = () => {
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
