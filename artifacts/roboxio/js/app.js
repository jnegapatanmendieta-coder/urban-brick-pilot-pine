/* =====================
   ROBOXIO – Main App
   ===================== */

const App = {
  currentUser: null,
  STORAGE_USERS: 'roboxio_users',
  STORAGE_SESSION: 'roboxio_session',

  init() {
    // Simulate loading
    setTimeout(() => {
      document.getElementById('loading-screen').classList.add('fade-out');
      setTimeout(() => {
        document.getElementById('loading-screen').style.display = 'none';
        this.checkSession();
      }, 500);
    }, 1800);

    // Category filters
    document.querySelectorAll('.category-filters .filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.category-filters .filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        Games.currentFilter = btn.dataset.cat;
        Games.renderList('games-list');
      });
    });
  },

  checkSession() {
    const session = localStorage.getItem(this.STORAGE_SESSION);
    if (session) {
      const users = this.getUsers();
      const user = users.find(u => u.username === session);
      if (user) {
        this.currentUser = user;
        this.enterApp();
        return;
      }
    }
    // Show auth
    document.getElementById('auth-modal').classList.remove('hidden');
  },

  getUsers() {
    const raw = localStorage.getItem(this.STORAGE_USERS);
    return raw ? JSON.parse(raw) : [];
  },

  saveUsers(users) {
    localStorage.setItem(this.STORAGE_USERS, JSON.stringify(users));
  },

  enterApp() {
    document.getElementById('auth-modal').classList.add('hidden');
    document.getElementById('app').classList.remove('hidden');

    // Update UI with user
    document.getElementById('nav-username').textContent = this.currentUser.username;
    document.getElementById('profile-username').textContent = this.currentUser.username;
    document.getElementById('profile-joined').textContent = this.currentUser.joined || 'Today';

    // Load systems
    AvatarSystem.load();
    Economy.updateUI();

    // Render content
    Games.renderList('featured-games', true);
    Games.renderList('continue-games', true);
    Games.renderList('games-list');
    this.renderShop();
    this.renderFriends();
    this.renderHomeFriends();

    showPage('home');
  },

  renderShop() {
    const items = [
      { id: 'hat_cool', name: 'Cool Cap', price: 75, category: 'hats', icon: '🧢' },
      { id: 'hat_crown', name: 'Golden Crown', price: 250, category: 'hats', icon: '👑' },
      { id: 'glasses_sun', name: 'Sunglasses', price: 50, category: 'accessories', icon: '🕶️' },
      { id: 'headphones', name: 'Headphones', price: 100, category: 'accessories', icon: '🎧' },
      { id: 'shirt_hoodie', name: 'Sky Hoodie', price: 80, category: 'shirts', icon: '👕' },
      { id: 'shirt_purple', name: 'Purple Tee', price: 40, category: 'shirts', icon: '👚' },
      { id: 'pants_blue', name: 'Blue Jeans', price: 45, category: 'pants', icon: '👖' },
      { id: 'face_cool', name: 'Cool Face', price: 30, category: 'faces', icon: '😎' },
      { id: 'face_wink', name: 'Wink Face', price: 30, category: 'faces', icon: '😉' },
      { id: 'bandana', name: 'Red Bandana', price: 60, category: 'accessories', icon: '🎀' }
    ];

    const container = document.getElementById('shop-items');
    if (!container) return;

    container.innerHTML = items.map(item => {
      const owned = Economy.ownsItem(item.id);
      return `
        <div class="shop-item ${owned ? 'owned' : ''}">
          <div class="item-preview">${item.icon}</div>
          <h4>${item.name}</h4>
          <div class="price">${owned ? 'Owned' : item.price + ' 💎'}</div>
          <button class="btn primary small" onclick="buyShopItem('${item.id}', ${item.price})" ${owned ? 'disabled' : ''}>
            ${owned ? 'Owned' : 'Buy'}
          </button>
        </div>
      `;
    }).join('');
  },

  renderFriends() {
    // Simple friends system using localStorage
    const friendsKey = 'roboxio_friends_' + (this.currentUser?.username || 'guest');
    const friends = JSON.parse(localStorage.getItem(friendsKey) || '[]');
    
    const listEl = document.getElementById('friends-list');
    const countEl = document.getElementById('profile-friends');
    const labelEl = document.getElementById('friends-count-label');
    
    if (countEl) countEl.textContent = friends.length;
    if (labelEl) labelEl.textContent = '(' + friends.length + ')';

    if (!listEl) return;

    if (friends.length === 0) {
      listEl.innerHTML = '<p class="empty-state">No friends yet. Add some players!</p>';
      return;
    }

    listEl.innerHTML = friends.map(f => `
      <div class="friend-item" onclick="selectFriend('${f}')">
        <div class="friend-avatar"></div>
        <span>${f}</span>
      </div>
    `).join('');
  },

  renderHomeFriends() {
    const friendsKey = 'roboxio_friends_' + (this.currentUser?.username || 'guest');
    const friends = JSON.parse(localStorage.getItem(friendsKey) || '[]');
    const row = document.getElementById('home-friends-row');
    const labelEl = document.getElementById('friends-count-label');
    if (labelEl) labelEl.textContent = '(' + friends.length + ')';
    if (!row) return;

    let html = `
      <div class="friend-circle" onclick="showPage('friends')">
        <div class="friend-avatar-circle add">+</div>
        <span class="friend-name">Connect</span>
      </div>
    `;

    friends.slice(0, 8).forEach(f => {
      const initial = f.charAt(0).toUpperCase();
      html += `
        <div class="friend-circle" onclick="showPage('friends')">
          <div class="friend-avatar-circle">${initial}<div class="online-dot"></div></div>
          <span class="friend-name">${f}</span>
        </div>
      `;
    });

    row.innerHTML = html;
  }
};

// Auth functions
function showRegister() {
  document.getElementById('login-form').classList.add('hidden');
  document.getElementById('register-form').classList.remove('hidden');
  document.getElementById('auth-title').textContent = 'Create Account';
}

function showLogin() {
  document.getElementById('register-form').classList.add('hidden');
  document.getElementById('login-form').classList.remove('hidden');
  document.getElementById('auth-title').textContent = 'Welcome to Roboxio';
}

function register() {
  const username = document.getElementById('reg-username').value.trim();
  const pass = document.getElementById('reg-password').value;
  const pass2 = document.getElementById('reg-password2').value;

  if (!username || username.length < 3) {
    showToast('Username must be at least 3 characters', 'error');
    return;
  }
  if (pass.length < 4) {
    showToast('Password must be at least 4 characters', 'error');
    return;
  }
  if (pass !== pass2) {
    showToast('Passwords do not match', 'error');
    return;
  }

  const users = App.getUsers();
  if (users.find(u => u.username.toLowerCase() === username.toLowerCase())) {
    showToast('Username already taken', 'error');
    return;
  }

  const newUser = {
    username,
    password: pass, // In real app this would be hashed!
    joined: new Date().toLocaleDateString()
  };
  users.push(newUser);
  App.saveUsers(users);

  App.currentUser = newUser;
  localStorage.setItem(App.STORAGE_SESSION, username);
  
  // Give starting gems if first time
  if (Economy.getGems() === 0) {
    Economy.addGems(100);
  }

  showToast('Welcome to Roboxio, ' + username + '!', 'success');
  App.enterApp();
}

function login() {
  const username = document.getElementById('login-username').value.trim();
  const pass = document.getElementById('login-password').value;

  const users = App.getUsers();
  const user = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === pass);

  if (!user) {
    showToast('Invalid username or password', 'error');
    return;
  }

  App.currentUser = user;
  localStorage.setItem(App.STORAGE_SESSION, user.username);
  showToast('Welcome back, ' + user.username + '!', 'success');
  App.enterApp();
}

function logout() {
  localStorage.removeItem(App.STORAGE_SESSION);
  App.currentUser = null;
  document.getElementById('app').classList.add('hidden');
  document.getElementById('auth-modal').classList.remove('hidden');
  showLogin();
}

// Navigation
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sidebar-btn').forEach(b => b.classList.remove('active'));

  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');

  const navBtn = document.querySelector(`.sidebar-btn[data-page="${pageId}"]`);
  if (navBtn) navBtn.classList.add('active');

  // Special handling
  if (pageId === 'avatar') {
    setTimeout(() => {
      AvatarSystem.init('avatar-3d-container');
      AvatarSystem.populateUI();
    }, 50);
  }

  if (pageId === 'profile') {
    setTimeout(() => {
      AvatarSystem.init('profile-3d');
    }, 50);
  }

  if (pageId === 'shop') {
    App.renderShop();
    Economy.updateUI();
  }

  if (pageId === 'friends') {
    App.renderFriends();
  }

  if (pageId === 'home') {
    App.renderHomeFriends();
    Games.renderList('featured-games', true);
    Games.renderList('continue-games', true);
  }
}

// Economy actions
function claimDailyReward() {
  const result = Economy.claimDaily();
  if (result.success) {
    showToast(`You received ${result.amount} Gems!`, 'success');
  } else {
    showToast(result.message, 'error');
  }
}

function buyShopItem(itemId, price) {
  const result = Economy.buyItem(itemId, price);
  if (result.success) {
    showToast('Item purchased!', 'success');
    App.renderShop();
    
    // Apply some items to avatar automatically
    if (itemId === 'hat_cool') AvatarSystem.setOption('accessory', 'hat');
    if (itemId === 'hat_crown') AvatarSystem.setOption('accessory', 'crown');
    if (itemId === 'glasses_sun') AvatarSystem.setOption('accessory', 'glasses');
    if (itemId === 'headphones') AvatarSystem.setOption('accessory', 'headphones');
    if (itemId === 'bandana') AvatarSystem.setOption('accessory', 'bandana');
    if (itemId === 'shirt_hoodie') AvatarSystem.setOption('shirt', 'hoodie');
    if (itemId === 'shirt_purple') AvatarSystem.setOption('shirt', 'purple');
    if (itemId === 'pants_blue') AvatarSystem.setOption('pants', 'blue');
    if (itemId === 'face_cool') AvatarSystem.setOption('face', 'cool');
    if (itemId === 'face_wink') AvatarSystem.setOption('face', 'wink');
    
    AvatarSystem.save();
  } else {
    showToast(result.message, 'error');
  }
}

// Friends
function addFriend() {
  const input = document.getElementById('add-friend-input');
  const name = input.value.trim();
  if (!name) return;

  if (name.toLowerCase() === App.currentUser.username.toLowerCase()) {
    showToast('You can\'t add yourself!', 'error');
    return;
  }

  const friendsKey = 'roboxio_friends_' + App.currentUser.username;
  const friends = JSON.parse(localStorage.getItem(friendsKey) || '[]');

  if (friends.includes(name)) {
    showToast('Already friends!', 'error');
    return;
  }

  friends.push(name);
  localStorage.setItem(friendsKey, JSON.stringify(friends));
  input.value = '';
  showToast(`Added ${name} as friend!`, 'success');
  App.renderFriends();
}

function selectFriend(name) {
  const area = document.getElementById('messages-area');
  area.innerHTML = `
    <div style="margin-bottom:12px;font-weight:700;">Chat with ${name}</div>
    <div style="color:var(--text-muted);font-size:0.9rem;margin-bottom:12px;">
      Private messaging only. No public chat inside games.
    </div>
    <div id="chat-messages" style="min-height:180px;margin-bottom:12px;"></div>
    <div style="display:flex;gap:8px;">
      <input type="text" id="chat-input" placeholder="Type a message..." 
        style="flex:1;padding:10px;background:var(--bg-card);border:1px solid var(--border);border-radius:10px;color:white;font-family:inherit;" />
      <button class="btn primary small" onclick="sendMessage('${name}')">Send</button>
    </div>
  `;
}

function sendMessage(friendName) {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;

  const chatEl = document.getElementById('chat-messages');
  const bubble = document.createElement('div');
  bubble.style.cssText = 'background:var(--primary);padding:8px 14px;border-radius:12px;margin-bottom:8px;max-width:80%;';
  bubble.textContent = msg;
  chatEl.appendChild(bubble);
  input.value = '';

  // Simulated reply
  setTimeout(() => {
    const reply = document.createElement('div');
    reply.style.cssText = 'background:var(--bg-hover);padding:8px 14px;border-radius:12px;margin-bottom:8px;max-width:80%;margin-left:auto;';
    reply.textContent = 'Hey! Thanks for the message 👋';
    chatEl.appendChild(reply);
  }, 800);
}

// Toast
function showToast(message, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast ' + type;
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 2500);
}

// Start
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
