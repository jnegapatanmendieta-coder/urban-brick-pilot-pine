/* =====================
   ROBOXIO – Economy System
   Gems + Daily Rewards
   ===================== */

const Economy = {
  DAILY_REWARD: 50,
  STORAGE_KEY: 'roboxio_economy',

  getData() {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (!raw) {
      return {
        gems: 100, // starting gems
        lastDaily: null,
        inventory: []
      };
    }
    return JSON.parse(raw);
  },

  save(data) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  },

  getGems() {
    return this.getData().gems;
  },

  addGems(amount) {
    const data = this.getData();
    data.gems += amount;
    this.save(data);
    this.updateUI();
    return data.gems;
  },

  spendGems(amount) {
    const data = this.getData();
    if (data.gems < amount) return false;
    data.gems -= amount;
    this.save(data);
    this.updateUI();
    return true;
  },

  canClaimDaily() {
    const data = this.getData();
    if (!data.lastDaily) return true;
    const last = new Date(data.lastDaily);
    const now = new Date();
    // Reset at midnight local time
    return now.toDateString() !== last.toDateString();
  },

  claimDaily() {
    if (!this.canClaimDaily()) return { success: false, message: 'Already claimed today!' };
    
    const data = this.getData();
    data.gems += this.DAILY_REWARD;
    data.lastDaily = new Date().toISOString();
    this.save(data);
    this.updateUI();
    
    return { success: true, amount: this.DAILY_REWARD };
  },

  ownsItem(itemId) {
    return this.getData().inventory.includes(itemId);
  },

  buyItem(itemId, price) {
    if (this.ownsItem(itemId)) return { success: false, message: 'Already owned!' };
    if (!this.spendGems(price)) return { success: false, message: 'Not enough Gems!' };
    
    const data = this.getData();
    data.inventory.push(itemId);
    this.save(data);
    return { success: true };
  },

  getInventory() {
    return this.getData().inventory;
  },

  updateUI() {
    const gems = this.getGems();
    const el1 = document.getElementById('gems-count');
    const el2 = document.getElementById('shop-gems');
    const el3 = document.getElementById('profile-gems');
    if (el1) el1.textContent = gems.toLocaleString();
    if (el2) el2.textContent = gems.toLocaleString();
    if (el3) el3.textContent = gems.toLocaleString();

    // Daily button state
    const btn = document.getElementById('claim-daily-btn');
    if (btn) {
      if (this.canClaimDaily()) {
        btn.disabled = false;
        btn.textContent = `Claim ${this.DAILY_REWARD} 💎`;
      } else {
        btn.disabled = true;
        btn.textContent = 'Claimed ✓';
      }
    }
  }
};
