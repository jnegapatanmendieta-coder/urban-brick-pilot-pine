/* =====================
   ROBOXIO – Avatar System
   Roblox-style blocky avatar
   ===================== */

const AvatarSystem = {
  scene: null,
  camera: null,
  renderer: null,
  avatarGroup: null,
  animationId: null,
  rotationY: 0,
  autoRotate: true,

  // Default configuration (Roblox-like)
  config: {
    skin: '#f5cba7',
    hair: 'short',
    hairColor: '#2c1810',
    face: 'smile',
    shirt: 'blue',
    pants: 'dark',
    accessory: 'none'
  },

  // Available options
  options: {
    skins: [
      { id: 'light', color: '#f5cba7', name: 'Light' },
      { id: 'tan', color: '#e0ac69', name: 'Tan' },
      { id: 'medium', color: '#c68642', name: 'Medium' },
      { id: 'brown', color: '#8d5524', name: 'Brown' },
      { id: 'dark', color: '#5c3317', name: 'Dark' },
      { id: 'pale', color: '#ffe0bd', name: 'Pale' }
    ],
    hairs: [
      { id: 'none', name: 'Bald' },
      { id: 'short', name: 'Short' },
      { id: 'spiky', name: 'Spiky' },
      { id: 'long', name: 'Long' },
      { id: 'ponytail', name: 'Ponytail' },
      { id: 'afro', name: 'Afro' }
    ],
    faces: [
      { id: 'smile', name: 'Smile' },
      { id: 'happy', name: 'Happy' },
      { id: 'cool', name: 'Cool' },
      { id: 'serious', name: 'Serious' },
      { id: 'wink', name: 'Wink' },
      { id: 'surprised', name: 'Surprised' }
    ],
    shirts: [
      { id: 'blue', color: '#3b82f6', name: 'Blue Tee' },
      { id: 'red', color: '#ef4444', name: 'Red Tee' },
      { id: 'green', color: '#22c55e', name: 'Green Tee' },
      { id: 'purple', color: '#a855f7', name: 'Purple Tee' },
      { id: 'black', color: '#1f2937', name: 'Black Tee' },
      { id: 'white', color: '#f3f4f6', name: 'White Tee' },
      { id: 'hoodie', color: '#0ea5e9', name: 'Sky Hoodie' }
    ],
    pants: [
      { id: 'dark', color: '#1e293b', name: 'Dark Pants' },
      { id: 'blue', color: '#1e40af', name: 'Blue Jeans' },
      { id: 'gray', color: '#4b5563', name: 'Gray Pants' },
      { id: 'brown', color: '#78350f', name: 'Brown Pants' },
      { id: 'black', color: '#111827', name: 'Black Pants' }
    ],
    accessories: [
      { id: 'none', name: 'None' },
      { id: 'hat', name: 'Cool Cap' },
      { id: 'glasses', name: 'Sunglasses' },
      { id: 'headphones', name: 'Headphones' },
      { id: 'crown', name: 'Crown' },
      { id: 'bandana', name: 'Bandana' }
    ]
  },

  STORAGE_KEY: 'roboxio_avatar',

  load() {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (raw) {
      this.config = { ...this.config, ...JSON.parse(raw) };
    }
  },

  save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.config));
  },

  init(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Clear previous
    container.innerHTML = '';
    if (this.animationId) cancelAnimationFrame(this.animationId);

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 450;

    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = null;

    // Camera
    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    this.camera.position.set(0, 1.4, 4.2);
    this.camera.lookAt(0, 1.1, 0);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    container.appendChild(this.renderer.domElement);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
    keyLight.position.set(3, 5, 4);
    keyLight.castShadow = true;
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xaaccff, 0.35);
    fillLight.position.set(-3, 2, -2);
    this.scene.add(fillLight);

    // Ground circle
    const groundGeo = new THREE.CircleGeometry(1.4, 32);
    const groundMat = new THREE.MeshStandardMaterial({ 
      color: 0x1a2a40, 
      roughness: 0.8,
      transparent: true,
      opacity: 0.6
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    this.scene.add(ground);

    // Build avatar
    this.buildAvatar();

    // Animate
    const animate = () => {
      this.animationId = requestAnimationFrame(animate);
      if (this.autoRotate && this.avatarGroup) {
        this.avatarGroup.rotation.y += 0.008;
      }
      this.renderer.render(this.scene, this.camera);
    };
    animate();

    // Handle resize
    window.addEventListener('resize', () => this.onResize(containerId));
  },

  onResize(containerId) {
    const container = document.getElementById(containerId);
    if (!container || !this.renderer) return;
    const width = container.clientWidth;
    const height = container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  },

  buildAvatar() {
    if (this.avatarGroup) {
      this.scene.remove(this.avatarGroup);
    }

    this.avatarGroup = new THREE.Group();
    const skinColor = new THREE.Color(this.config.skin);

    // Materials
    const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.7 });
    const shirtData = this.options.shirts.find(s => s.id === this.config.shirt) || this.options.shirts[0];
    const pantsData = this.options.pants.find(p => p.id === this.config.pants) || this.options.pants[0];
    const shirtMat = new THREE.MeshStandardMaterial({ color: shirtData.color, roughness: 0.6 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: pantsData.color, roughness: 0.65 });

    // === HEAD (blocky) ===
    const headGeo = new THREE.BoxGeometry(0.7, 0.7, 0.7);
    const head = new THREE.Mesh(headGeo, skinMat);
    head.position.y = 2.15;
    head.castShadow = true;
    this.avatarGroup.add(head);

    // Face details (simple)
    this.addFace(head);

    // === HAIR ===
    this.addHair();

    // === TORSO ===
    const torsoGeo = new THREE.BoxGeometry(0.9, 1.1, 0.5);
    const torso = new THREE.Mesh(torsoGeo, shirtMat);
    torso.position.y = 1.35;
    torso.castShadow = true;
    this.avatarGroup.add(torso);

    // === ARMS ===
    const armGeo = new THREE.BoxGeometry(0.32, 1.0, 0.32);
    
    const leftArm = new THREE.Mesh(armGeo, shirtMat);
    leftArm.position.set(-0.62, 1.3, 0);
    leftArm.castShadow = true;
    this.avatarGroup.add(leftArm);

    const rightArm = new THREE.Mesh(armGeo, shirtMat);
    rightArm.position.set(0.62, 1.3, 0);
    rightArm.castShadow = true;
    this.avatarGroup.add(rightArm);

    // Hands
    const handGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    const leftHand = new THREE.Mesh(handGeo, skinMat);
    leftHand.position.set(-0.62, 0.7, 0);
    this.avatarGroup.add(leftHand);

    const rightHand = new THREE.Mesh(handGeo, skinMat);
    rightHand.position.set(0.62, 0.7, 0);
    this.avatarGroup.add(rightHand);

    // === LEGS ===
    const legGeo = new THREE.BoxGeometry(0.38, 1.0, 0.38);
    
    const leftLeg = new THREE.Mesh(legGeo, pantsMat);
    leftLeg.position.set(-0.24, 0.5, 0);
    leftLeg.castShadow = true;
    this.avatarGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeo, pantsMat);
    rightLeg.position.set(0.24, 0.5, 0);
    rightLeg.castShadow = true;
    this.avatarGroup.add(rightLeg);

    // Feet
    const footGeo = new THREE.BoxGeometry(0.36, 0.2, 0.5);
    const footMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5 });
    
    const leftFoot = new THREE.Mesh(footGeo, footMat);
    leftFoot.position.set(-0.24, 0.05, 0.05);
    this.avatarGroup.add(leftFoot);

    const rightFoot = new THREE.Mesh(footGeo, footMat);
    rightFoot.position.set(0.24, 0.05, 0.05);
    this.avatarGroup.add(rightFoot);

    // === ACCESSORY ===
    this.addAccessory();

    this.scene.add(this.avatarGroup);
  },

  addFace(head) {
    // Simple face using small boxes / planes
    const faceGroup = new THREE.Group();
    
    // Eyes
    const eyeGeo = new THREE.BoxGeometry(0.12, 0.12, 0.05);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x222222 });
    
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.15, 0.08, 0.36);
    faceGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.15, 0.08, 0.36);
    faceGroup.add(rightEye);

    // Mouth based on face type
    const mouthMat = new THREE.MeshBasicMaterial({ color: 0x333333 });
    let mouth;

    switch (this.config.face) {
      case 'smile':
      case 'happy':
        mouth = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.06, 0.04), mouthMat);
        mouth.position.set(0, -0.15, 0.36);
        break;
      case 'cool':
        // Sunglasses style eyes already dark, small mouth
        mouth = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.04), mouthMat);
        mouth.position.set(0, -0.12, 0.36);
        break;
      case 'serious':
        mouth = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.04), mouthMat);
        mouth.position.set(0, -0.14, 0.36);
        break;
      case 'wink':
        leftEye.scale.y = 0.3;
        mouth = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.04), mouthMat);
        mouth.position.set(0, -0.14, 0.36);
        break;
      case 'surprised':
        mouth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.04), mouthMat);
        mouth.position.set(0, -0.16, 0.36);
        break;
      default:
        mouth = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.04), mouthMat);
        mouth.position.set(0, -0.14, 0.36);
    }
    faceGroup.add(mouth);

    head.add(faceGroup);
  },

  addHair() {
    if (this.config.hair === 'none') return;

    const hairColor = new THREE.Color(this.config.hairColor || '#2c1810');
    const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.8 });

    switch (this.config.hair) {
      case 'short':
        const short = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.25, 0.75), hairMat);
        short.position.y = 2.45;
        this.avatarGroup.add(short);
        break;
      case 'spiky':
        for (let i = 0; i < 5; i++) {
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 4), hairMat);
          spike.position.set((i - 2) * 0.15, 2.55, 0.1);
          this.avatarGroup.add(spike);
        }
        break;
      case 'long':
        const longTop = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.3, 0.78), hairMat);
        longTop.position.y = 2.48;
        this.avatarGroup.add(longTop);
        const longBack = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.6, 0.25), hairMat);
        longBack.position.set(0, 2.1, -0.35);
        this.avatarGroup.add(longBack);
        break;
      case 'ponytail':
        const ponyTop = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.22, 0.72), hairMat);
        ponyTop.position.y = 2.45;
        this.avatarGroup.add(ponyTop);
        const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.7, 6), hairMat);
        tail.position.set(0, 2.0, -0.45);
        tail.rotation.x = 0.4;
        this.avatarGroup.add(tail);
        break;
      case 'afro':
        const afro = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 12), hairMat);
        afro.position.y = 2.4;
        this.avatarGroup.add(afro);
        break;
    }
  },

  addAccessory() {
    if (this.config.accessory === 'none') return;

    const accMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.5 });

    switch (this.config.accessory) {
      case 'hat':
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 16), 
          new THREE.MeshStandardMaterial({ color: 0x1e3a5f }));
        brim.position.y = 2.5;
        this.avatarGroup.add(brim);
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.3, 16),
          new THREE.MeshStandardMaterial({ color: 0x1e3a5f }));
        top.position.y = 2.7;
        this.avatarGroup.add(top);
        break;
      case 'glasses':
        const glassMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8 });
        const leftGlass = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.08), glassMat);
        leftGlass.position.set(-0.18, 2.2, 0.38);
        this.avatarGroup.add(leftGlass);
        const rightGlass = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.08), glassMat);
        rightGlass.position.set(0.18, 2.2, 0.38);
        this.avatarGroup.add(rightGlass);
        break;
      case 'headphones':
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 8, 20, Math.PI),
          new THREE.MeshStandardMaterial({ color: 0x222222 }));
        band.position.y = 2.35;
        band.rotation.z = Math.PI;
        this.avatarGroup.add(band);
        const leftCup = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.25, 0.15),
          new THREE.MeshStandardMaterial({ color: 0x111111 }));
        leftCup.position.set(-0.42, 2.15, 0);
        this.avatarGroup.add(leftCup);
        const rightCup = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.25, 0.15),
          new THREE.MeshStandardMaterial({ color: 0x111111 }));
        rightCup.position.set(0.42, 2.15, 0);
        this.avatarGroup.add(rightCup);
        break;
      case 'crown':
        const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 0.25, 5),
          new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.7, roughness: 0.3 }));
        crown.position.y = 2.65;
        this.avatarGroup.add(crown);
        break;
      case 'bandana':
        const bandana = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.18, 0.78),
          new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
        bandana.position.y = 2.42;
        this.avatarGroup.add(bandana);
        break;
    }
  },

  setOption(category, value) {
    this.config[category] = value;
    this.buildAvatar();
  },

  rotate(amount) {
    this.autoRotate = false;
    if (this.avatarGroup) {
      this.avatarGroup.rotation.y += amount;
    }
  },

  // Populate UI controls
  populateUI() {
    // Skin colors
    const skinEl = document.getElementById('skin-colors');
    if (skinEl) {
      skinEl.innerHTML = '';
      this.options.skins.forEach(s => {
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch' + (this.config.skin === s.color ? ' selected' : '');
        swatch.style.background = s.color;
        swatch.title = s.name;
        swatch.onclick = () => {
          this.setOption('skin', s.color);
          this.populateUI();
        };
        skinEl.appendChild(swatch);
      });
    }

    // Helper for option grids
    const fillOptions = (elementId, options, current, category) => {
      const el = document.getElementById(elementId);
      if (!el) return;
      el.innerHTML = '';
      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn' + (current === opt.id ? ' selected' : '');
        btn.textContent = opt.name;
        btn.onclick = () => {
          this.setOption(category, opt.id);
          this.populateUI();
        };
        el.appendChild(btn);
      });
    };

    fillOptions('hair-options', this.options.hairs, this.config.hair, 'hair');
    fillOptions('face-options', this.options.faces, this.config.face, 'face');
    fillOptions('shirt-options', this.options.shirts, this.config.shirt, 'shirt');
    fillOptions('pants-options', this.options.pants, this.config.pants, 'pants');
    fillOptions('accessory-options', this.options.accessories, this.config.accessory, 'accessory');
  }
};

// Global helpers
function rotateAvatar(amount) {
  AvatarSystem.rotate(amount);
}

function saveAvatar() {
  AvatarSystem.save();
  showToast('Avatar saved!', 'success');
}
