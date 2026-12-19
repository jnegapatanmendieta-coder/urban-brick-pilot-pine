/* =====================
   ROBOXIO – Games System
   ===================== */

const Games = {
  list: [
    {
      id: 'sky-obby',
      title: 'Sky Obby Challenge',
      description: 'Jump across floating platforms high in the sky. Don\'t fall!',
      category: 'obby',
      icon: '🏗️',
      players: '1',
      badge: 'Playable',
      playable: true
    },
    {
      id: 'gem-collector',
      title: 'Gem Rush Simulator',
      description: 'Collect as many gems as you can in 60 seconds!',
      category: 'simulator',
      icon: '💎',
      players: 'Coming Soon',
      badge: null,
      playable: false
    },
    {
      id: 'haunted-mansion',
      title: 'Haunted Mansion',
      description: 'Explore a spooky mansion and escape before the ghost finds you.',
      category: 'horror',
      icon: '👻',
      players: 'Coming Soon',
      badge: null,
      playable: false
    },
    {
      id: 'adventure-island',
      title: 'Adventure Island',
      description: 'Explore a tropical island, solve puzzles and find treasure.',
      category: 'adventure',
      icon: '🏝️',
      players: 'Coming Soon',
      badge: null,
      playable: false
    },
    {
      id: 'cafe-roleplay',
      title: 'Cozy Café Roleplay',
      description: 'Run your own café, serve customers and decorate.',
      category: 'roleplay',
      icon: '☕',
      players: 'Coming Soon',
      badge: null,
      playable: false
    },
    {
      id: 'survival-woods',
      title: 'Survival Woods',
      description: 'Gather resources, build shelter and survive the night.',
      category: 'survival',
      icon: '🌲',
      players: 'Coming Soon',
      badge: null,
      playable: false
    },
    {
      id: 'speed-run-obby',
      title: 'Speed Run Tower',
      description: 'Race to the top of a towering obstacle course.',
      category: 'obby',
      icon: '🏃',
      players: 'Coming Soon',
      badge: null,
      playable: false
    },
    {
      id: 'pet-simulator',
      title: 'Pet Simulator',
      description: 'Hatch eggs, train pets and become the ultimate trainer.',
      category: 'simulator',
      icon: '🐾',
      players: 'Coming Soon',
      badge: null,
      playable: false
    }
  ],

  currentFilter: 'all',

  renderList(containerId, featuredOnly = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let games = this.list;
    if (featuredOnly) {
      games = this.list.slice(0, 8);
    } else if (this.currentFilter !== 'all') {
      games = this.list.filter(g => g.category === this.currentFilter);
    }

    container.innerHTML = games.map(g => {
      const players = g.playable ? (Math.floor(Math.random() * 200) + 40) : '—';
      return `
      <div class="game-card" onclick="Games.tryPlay('${g.id}')">
        <div class="game-thumb">
          ${g.badge ? `<span class="badge">${g.badge}</span>` : ''}
          <span>${g.icon}</span>
          <div class="players">${players}</div>
        </div>
        <div class="game-info">
          <h3>${g.title}</h3>
          <p>${g.description}</p>
        </div>
      </div>`;
    }).join('');
  },


  tryPlay(gameId) {
    const game = this.list.find(g => g.id === gameId);
    if (!game) return;

    if (!game.playable) {
      showToast('This experience is coming soon!', 'error');
      return;
    }

    // Launch the playable game
    if (gameId === 'sky-obby') {
      startSkyObby();
    }
  }
};

/* =====================
   SKY OBBY – Playable Game
   Simple 3D platformer
   ===================== */

let obby = {
  scene: null,
  camera: null,
  renderer: null,
  player: null,
  platforms: [],
  gems: [],
  keys: {},
  velocity: { x: 0, y: 0, z: 0 },
  onGround: false,
  score: 0,
  gemsCollected: 0,
  alive: true,
  animationId: null,
  clock: null
};

function startSkyObby() {
  showPage('play');
  const canvas = document.getElementById('game-canvas');
  const container = document.getElementById('game-container');

  // Reset state
  obby.score = 0;
  obby.gemsCollected = 0;
  obby.alive = true;
  obby.velocity = { x: 0, y: 0, z: 0 };
  obby.onGround = false;
  obby.platforms = [];
  obby.gems = [];
  updateGameUI();

  // Scene setup
  obby.scene = new THREE.Scene();
  obby.scene.background = new THREE.Color(0x87CEEB);
  obby.scene.fog = new THREE.Fog(0x87CEEB, 20, 80);

  const width = container.clientWidth;
  const height = container.clientHeight;

  obby.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
  obby.camera.position.set(0, 8, 12);

  obby.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  obby.renderer.setSize(width, height);
  obby.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  obby.renderer.shadowMap.enabled = true;

  // Lights
  const ambient = new THREE.AmbientLight(0xffffff, 0.7);
  obby.scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xfff5e0, 0.9);
  sun.position.set(10, 30, 10);
  sun.castShadow = true;
  obby.scene.add(sun);

  // Player (blocky avatar simplified)
  const playerGeo = new THREE.BoxGeometry(0.8, 1.6, 0.8);
  const playerMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6 });
  obby.player = new THREE.Mesh(playerGeo, playerMat);
  obby.player.position.set(0, 3, 0);
  obby.player.castShadow = true;
  obby.scene.add(obby.player);

  // Head
  const headGeo = new THREE.BoxGeometry(0.6, 0.6, 0.6);
  const headMat = new THREE.MeshStandardMaterial({ color: 0xf5cba7 });
  const head = new THREE.Mesh(headGeo, headMat);
  head.position.y = 1.15;
  obby.player.add(head);

  // Create platforms
  createPlatforms();

  // Input
  obby.keys = {};
  window.addEventListener('keydown', onObbyKeyDown);
  window.addEventListener('keyup', onObbyKeyUp);

  // Touch controls for mobile
  setupTouchControls();

  obby.clock = new THREE.Clock();

  // Start loop
  function loop() {
    if (!obby.alive) return;
    obby.animationId = requestAnimationFrame(loop);
    const dt = Math.min(obby.clock.getDelta(), 0.05);
    updateObby(dt);
    obby.renderer.render(obby.scene, obby.camera);
  }
  loop();
}

function createPlatforms() {
  const platformMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.7 });
  const platformMat2 = new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.7 });
  const platformMat3 = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.7 });
  const mats = [platformMat, platformMat2, platformMat3];

  // Starting platform
  addPlatform(0, 0, 0, 6, 0.5, 6, mats[0]);

  // Path of platforms
  const layout = [
    { x: 0, y: 1.5, z: -8, w: 3, h: 0.5, d: 3 },
    { x: 4, y: 3, z: -14, w: 2.5, h: 0.5, d: 2.5 },
    { x: -3, y: 4.5, z: -20, w: 3, h: 0.5, d: 2 },
    { x: 2, y: 6, z: -26, w: 2.5, h: 0.5, d: 2.5 },
    { x: -4, y: 7.5, z: -32, w: 3, h: 0.5, d: 2 },
    { x: 0, y: 9, z: -38, w: 4, h: 0.5, d: 3 },
    { x: 5, y: 10.5, z: -44, w: 2.5, h: 0.5, d: 2.5 },
    { x: -2, y: 12, z: -50, w: 3, h: 0.5, d: 2 },
    { x: 3, y: 13.5, z: -56, w: 2.5, h: 0.5, d: 2.5 },
    { x: 0, y: 15, z: -62, w: 5, h: 0.5, d: 4 } // finish
  ];

  layout.forEach((p, i) => {
    addPlatform(p.x, p.y, p.z, p.w, p.h, p.d, mats[i % 3]);
    
    // Add gems on most platforms
    if (i > 0 && i < layout.length - 1) {
      addGem(p.x, p.y + 1.2, p.z);
    }
  });

  // Finish flag area
  const flagGeo = new THREE.BoxGeometry(0.2, 3, 0.2);
  const flagMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24 });
  const flag = new THREE.Mesh(flagGeo, flagMat);
  flag.position.set(0, 16.5, -62);
  obby.scene.add(flag);
}

function addPlatform(x, y, z, w, h, d, mat) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  obby.scene.add(mesh);
  obby.platforms.push({
    mesh,
    minX: x - w/2, maxX: x + w/2,
    minY: y - h/2, maxY: y + h/2,
    minZ: z - d/2, maxZ: z + d/2
  });
}

function addGem(x, y, z) {
  const geo = new THREE.OctahedronGeometry(0.35);
  const mat = new THREE.MeshStandardMaterial({ 
    color: 0x00b4ff, 
    emissive: 0x0066aa,
    metalness: 0.6,
    roughness: 0.3
  });
  const gem = new THREE.Mesh(geo, mat);
  gem.position.set(x, y, z);
  obby.scene.add(gem);
  obby.gems.push({ mesh: gem, collected: false });
}

function onObbyKeyDown(e) {
  obby.keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
    e.preventDefault();
  }
}

function onObbyKeyUp(e) {
  obby.keys[e.code] = false;
}

function setupTouchControls() {
  // Simple on-screen buttons for mobile could be added later
  // For now keyboard + basic swipe support
}

function updateObby(dt) {
  if (!obby.alive || !obby.player) return;

  const speed = 8;
  const jumpForce = 12;
  const gravity = -28;

  // Horizontal movement
  let inputX = 0;
  let inputZ = 0;

  if (obby.keys['KeyA'] || obby.keys['ArrowLeft']) inputX -= 1;
  if (obby.keys['KeyD'] || obby.keys['ArrowRight']) inputX += 1;
  if (obby.keys['KeyW'] || obby.keys['ArrowUp']) inputZ -= 1;
  if (obby.keys['KeyS'] || obby.keys['ArrowDown']) inputZ += 1;

  // Normalize
  if (inputX !== 0 || inputZ !== 0) {
    const len = Math.sqrt(inputX * inputX + inputZ * inputZ);
    inputX /= len;
    inputZ /= len;
  }

  obby.velocity.x = inputX * speed;
  obby.velocity.z = inputZ * speed;

  // Jump
  if ((obby.keys['Space'] || obby.keys['KeyW']) && obby.onGround) {
    obby.velocity.y = jumpForce;
    obby.onGround = false;
  }

  // Gravity
  obby.velocity.y += gravity * dt;

  // Apply velocity
  obby.player.position.x += obby.velocity.x * dt;
  obby.player.position.y += obby.velocity.y * dt;
  obby.player.position.z += obby.velocity.z * dt;

  // Collision with platforms
  obby.onGround = false;
  const p = obby.player.position;
  const playerHalf = 0.4;
  const playerHeight = 1.6;

  for (const plat of obby.platforms) {
    // Simple AABB
    if (p.x + playerHalf > plat.minX && p.x - playerHalf < plat.maxX &&
        p.z + playerHalf > plat.minZ && p.z - playerHalf < plat.maxZ) {
      
      // Landing on top
      if (obby.velocity.y <= 0 && 
          p.y - playerHeight/2 <= plat.maxY + 0.15 &&
          p.y - playerHeight/2 >= plat.maxY - 0.6) {
        p.y = plat.maxY + playerHeight/2;
        obby.velocity.y = 0;
        obby.onGround = true;
      }
    }
  }

  // Collect gems
  for (const g of obby.gems) {
    if (g.collected) continue;
    const dist = g.mesh.position.distanceTo(p);
    if (dist < 1.2) {
      g.collected = true;
      g.mesh.visible = false;
      obby.gemsCollected++;
      obby.score += 10;
      Economy.addGems(5); // Earn real Gems!
      updateGameUI();
      showToast('+5 💎', 'success');
    }
  }

  // Rotate gems for effect
  obby.gems.forEach(g => {
    if (!g.collected) g.mesh.rotation.y += 2 * dt;
  });

  // Camera follow
  const targetCam = new THREE.Vector3(p.x, p.y + 5, p.z + 10);
  obby.camera.position.lerp(targetCam, 0.08);
  obby.camera.lookAt(p.x, p.y + 1, p.z);

  // Fall death
  if (p.y < -10) {
    dieObby();
  }

  // Win condition (reached final platform)
  if (p.z < -60 && p.y > 14) {
    winObby();
  }
}

function updateGameUI() {
  const scoreEl = document.getElementById('game-score');
  const gemsEl = document.getElementById('game-gems-earned');
  if (scoreEl) scoreEl.textContent = `Score: ${obby.score}`;
  if (gemsEl) gemsEl.textContent = `+${obby.gemsCollected * 5} 💎`;
}

function dieObby() {
  obby.alive = false;
  showToast('You fell! Try again.', 'error');
  setTimeout(() => {
    cleanupObby();
    startSkyObby(); // Restart
  }, 1200);
}

function winObby() {
  obby.alive = false;
  const bonus = 25;
  Economy.addGems(bonus);
  showToast(`You finished! +${bonus} 💎 bonus`, 'success');
  setTimeout(() => {
    cleanupObby();
    showPage('games');
  }, 2000);
}

function cleanupObby() {
  if (obby.animationId) cancelAnimationFrame(obby.animationId);
  window.removeEventListener('keydown', onObbyKeyDown);
  window.removeEventListener('keyup', onObbyKeyUp);
  if (obby.renderer) {
    obby.renderer.dispose();
  }
  obby.scene = null;
  obby.player = null;
}

function exitGame() {
  cleanupObby();
  showPage('games');
}
