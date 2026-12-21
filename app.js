import * as THREE from './vendor/three/three.module.min.js';
import { GLTFLoader } from './vendor/three/GLTFLoader.js';
import { OrbitControls } from './vendor/three/OrbitControls.js';
import { RoomEnvironment } from './vendor/three/RoomEnvironment.js';

// =========================================================================
// VERIFIED PORTFOLIO DATA (sourced strictly from index.html)
// =========================================================================
const HERO_ITEM = {
  slug: 'hero',
  name: 'Mateen Abbas',
  shortName: 'Hero',
  category: 'Web3 & Solana Builder',
  desc: 'Web3 & Solana builder, hackathon competitor, and volunteer crypto community support since 2022 (wallets, bridges, DeFi, exchanges).',
  model: './models/hero.glb',
  fallback: './assets/hero.webp',
  accent: 0x14f195,
  links: [
    { label: 'GitHub', href: 'https://github.com/gsas-bit23', live: true },
    { label: 'X', href: 'https://x.com/Android_user00' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mateen-abbas-04684623a' },
  ],
};

const PROJECTS = [
  {
    slug: 'towack',
    name: 'Towack',
    shortName: 'Towack',
    badge: '#7 of 672 · Dec 2026',
    isAward: true,
    tags: ['Binance Wallet Award', 'Top 10'],
    desc: "Placed #7 (Top 10 out of 672 submissions) in Binance Wallet's Agent Application Innovation Award (Dec 2026).",
    model: './models/towack.glb',
    fallback: './assets/towack.webp',
    accent: 0xf5b926,
    links: [
      { label: 'Live App', href: 'https://towack.vercel.app', live: true },
      { label: 'GitHub', href: 'https://github.com/gsas-bit23/towack' },
    ],
  },
  {
    slug: 'wump',
    name: 'Wump',
    shortName: 'Wump',
    badge: 'Solana Analytics',
    desc: 'Solana analytics & signal tracker powered by CoinGecko API.',
    model: './models/wump.glb',
    fallback: './assets/wump.webp',
    accent: 0x14f195,
    links: [
      { label: 'Live App', href: 'https://wump-chi.vercel.app', live: true },
      { label: 'GitHub', href: 'https://github.com/gsas-bit23/wump' },
    ],
  },
  {
    slug: 'pod',
    name: 'Pumped or Dumped (POD)',
    shortName: 'POD',
    badge: 'Solana Game',
    desc: 'Solana consumer token prediction game.',
    model: './models/pod.glb',
    fallback: './assets/pod.webp',
    accent: 0x14f195,
    links: [
      { label: 'Live App', href: 'https://pumped-or-dumped.vercel.app', live: true },
      { label: 'GitHub', href: 'https://github.com/gsas-bit23/pumped-or-dumped' },
    ],
  },
  {
    slug: 'poolwise',
    name: 'Poolwise',
    shortName: 'Poolwise',
    badge: 'Solana DeFi',
    desc: 'Solana LP & pool health analyzer.',
    model: './models/poolwise.glb',
    fallback: './assets/poolwise.webp',
    accent: 0x22d3ee,
    links: [
      { label: 'Live App', href: 'https://poolwise-phi.vercel.app', live: true },
      { label: 'GitHub', href: 'https://github.com/gsas-bit23/poolwise' },
      { label: 'Telegram Bot', href: 'https://t.me/Poolwisebot' },
    ],
  },
  {
    slug: 'stalkit',
    name: 'Stalkit',
    shortName: 'Stalkit',
    badge: 'Solana Perps',
    desc: 'Solana devnet perps with private positions in a MagicBlock TEE rollup, position transfers, and backup-wallet rescue.',
    model: './models/stalkit.glb',
    fallback: './assets/stalkit.webp',
    accent: 0x14f195,
    links: [
      { label: 'Live App', href: 'https://stalkit.vercel.app', live: true },
      { label: 'GitHub', href: 'https://github.com/gsas-bit23/stalkit' },
    ],
  },
  {
    slug: 'pinout',
    name: 'Pinout',
    shortName: 'Pinout',
    badge: 'X Layer Dev Tool',
    desc: 'Call any TapeOut circuit on X Layer from Solidity, by name.',
    model: './models/pinout.glb',
    fallback: './assets/pinout.webp',
    accent: 0xf5b926,
    tiltX: 0.34,
    extraLift: 0.34,
    links: [
      { label: 'Live App', href: 'https://pinout-one.vercel.app', live: true },
      { label: 'GitHub', href: 'https://github.com/gsas-bit23/pinout' },
    ],
  },
  {
    slug: 'chainseek',
    name: 'ChainSeek',
    shortName: 'ChainSeek',
    badge: 'ZK Cross-Chain Game',
    desc: 'Anonymous cross-chain hide-and-seek betting powered by Semaphore v4 ZK proofs and Reactive Network Omni.',
    model: './models/chainseek.glb',
    fallback: './assets/chainseek.webp',
    accent: 0x9945ff,
    links: [
      { label: 'Live App', href: 'https://chainseek.vercel.app', live: true },
      { label: 'GitHub', href: 'https://github.com/gsas-bit23/chainseek' },
    ],
  },
  {
    slug: 'alembic',
    name: 'Alembic Exchange',
    shortName: 'Alembic',
    badge: 'Paper Trading',
    desc: 'Haunted periodic-table paper-trading app for elements and minerals, priced in USD/kg.',
    model: './models/alembic.glb',
    fallback: './assets/alembic.webp',
    accent: 0x9945ff,
    links: [
      { label: 'Live App', href: 'https://alembic-exchange.vercel.app', live: true },
      { label: 'GitHub', href: 'https://github.com/gsas-bit23/alembic-exchange' },
    ],
  },
];

// Order for Left/Right cycling: hero + 8 projects
const CYCLE_ORDER = ['hero', ...PROJECTS.map((p) => p.slug)];

// Arena pedestal coordinates matching previews/scripts/bob-arena.pipe
// Bob (x, y, z) -> glTF (x, z, -y). Pedestals at R = 7.20, cap top at z = 0.90.
// i = 0 (Towack) placed front-center at bobDeg = -90 -> glTF (0, 0.90, +7.20).
const PEDESTAL_RADIUS = 7.20;
const PEDESTAL_TOP_Y = 0.90;
const HERO_DAIS_TOP_Y = 0.70;

// =========================================================================
// DOM ELEMENTS
// =========================================================================
const canvas = document.getElementById('webgl-canvas');
const loaderEl = document.getElementById('loader');
const loaderBar = document.getElementById('loader-bar');
const loaderStatus = document.getElementById('loader-status');
const topbarEl = document.getElementById('topbar');

const tabWorld = document.getElementById('tab-world');
const tabGrid = document.getElementById('tab-grid');
const brandHome = document.getElementById('brand-home');

const worldUI = document.getElementById('world-ui');
const gridUI = document.getElementById('grid-ui');
const labelsLayer = document.getElementById('labels-layer');
const heroIntro = document.getElementById('hero-intro');
const overviewControls = document.getElementById('overview-controls');

const focusHud = document.getElementById('focus-hud');
const hudBadges = document.getElementById('hud-badges');
const hudTitle = document.getElementById('hud-title');
const hudDesc = document.getElementById('hud-desc');
const hudLinks = document.getElementById('hud-links');

const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnCloseHud = document.getElementById('btn-close-hud');
const btnOrbit = document.getElementById('btn-orbit');
const btnWireframe = document.getElementById('btn-wireframe');
const btnLighting = document.getElementById('btn-lighting');
const btnReset = document.getElementById('btn-reset');
const btnViewGrid = document.getElementById('btn-view-grid');

const gridBtnWireframe = document.getElementById('grid-btn-wireframe');
const gridBtnLighting = document.getElementById('grid-btn-lighting');
const gridBtnWorld = document.getElementById('grid-btn-world');
const projectsGridEl = document.getElementById('projects-grid');
const projectDockEl = document.getElementById('project-dock');

const btnAbout = document.getElementById('btn-about');
const aboutModal = document.getElementById('about-modal');
const btnCloseAbout = document.getElementById('btn-close-about');
const fallbackBanner = document.getElementById('webgl-fallback-banner');

// =========================================================================
// APPLICATION STATE
// =========================================================================
const state = {
  mode: 'world', // 'world' | 'grid'
  focusedSlug: 'overview', // 'overview' | 'hero' | project.slug
  hoveredSlug: null,
  autoOrbit: true,
  wireframe: false,
  lighting: 'neon', // 'neon' | 'studio'
  webglOk: true,
  loadedModels: [],
  totalTriangles: 0,
};

// Three.js shared objects
let renderer = null;
let envMap = null;
let worldScene = null;
let worldCamera = null;
let controls = null;
let arenaRoot = null;

// Lighting groups for Neon vs Studio toggle
let worldLights = null;

// Sculpture registries
const worldEntries = new Map(); // slug -> { item, anchor, spinGroup, hoverLight, labelEl, hitMesh, baseY, pos, outDir }
const hitTargets = []; // meshes for raycasting
const gridCards = []; // { item, viewportEl, scene, camera, root, yaw, pitch, velYaw, velPitch, dragging, lights }
const trackedMaterials = []; // all materials across world & grid for wireframe toggle

// Camera transition state (wall-clock based so fly-to completes smoothly at any frame rate)
const camAnim = {
  active: false,
  startMs: 0,
  durationMs: 780,
  startPos: new THREE.Vector3(),
  endPos: new THREE.Vector3(),
  startTarget: new THREE.Vector3(),
  endTarget: new THREE.Vector3(),
};

// =========================================================================
// STATIC DOM BUILDERS (Dock + Grid Cards + Floating Labels)
// =========================================================================
function buildDock() {
  projectDockEl.innerHTML = '';

  const makePill = (slug, text, isAward = false) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dock-pill';
    btn.dataset.slug = slug;
    btn.innerHTML = isAward ? `${text}<span class="star" aria-hidden="true">&#9733;</span>` : text;
    btn.addEventListener('click', () => {
      if (slug === 'overview') {
        resetCamera();
      } else {
        focusSculpture(slug);
      }
    });
    projectDockEl.appendChild(btn);
  };

  makePill('overview', 'Arena');
  makePill('hero', 'Hero');
  PROJECTS.forEach((p) => makePill(p.slug, p.shortName, Boolean(p.isAward)));
  updateDockActive();
}

function updateDockActive() {
  projectDockEl.querySelectorAll('.dock-pill').forEach((btn) => {
    const active = btn.dataset.slug === state.focusedSlug;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-current', active ? 'true' : 'false');
  });
}

function buildGridCardsDOM() {
  projectsGridEl.innerHTML = '';

  PROJECTS.forEach((p) => {
    const card = document.createElement('article');
    card.className = `project-card${p.isAward ? ' is-featured' : ''}`;
    card.dataset.slug = p.slug;

    const badgeClass = p.isAward ? 'badge badge-gold' : 'badge';
    const tagsHtml = p.tags
      ? `<div class="card-tags">${p.tags.map((t) => `<span class="card-tag">${t}</span>`).join('')}</div>`
      : '';
    const linksHtml = p.links
      .map(
        (l) =>
          `<a class="link-btn${l.live ? ' link-live' : ''}" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label}</a>`
      )
      .join('');

    card.innerHTML = `
      <div class="card-viewport" data-slug="${p.slug}" aria-label="Interactive 3D view of ${p.name}">
        <div class="card-viewport-bg"></div>
        <img class="card-fallback-img" src="${p.fallback}" alt="${p.name} 3D render built with Bob" loading="lazy" decoding="async">
        <div class="card-badge-slot"><span class="${badgeClass}">${p.badge}</span></div>
        <button type="button" class="card-inspect-btn" data-inspect="${p.slug}">Inspect 3D</button>
        <span class="card-drag-hint">Drag to spin</span>
      </div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        ${tagsHtml}
        <div class="card-links">${linksHtml}</div>
      </div>
    `;

    card.querySelector('[data-inspect]').addEventListener('click', (e) => {
      e.stopPropagation();
      setMode('world');
      focusSculpture(p.slug);
    });

    projectsGridEl.appendChild(card);
  });
}

function createFloatingLabel(item) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `label-3d${item.isAward ? ' is-award' : ''}`;
  btn.textContent = item.name === 'Pumped or Dumped (POD)' ? 'POD' : item.name;
  btn.dataset.slug = item.slug;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    focusSculpture(item.slug);
  });
  labelsLayer.appendChild(btn);
  return btn;
}

// =========================================================================
// MATERIAL PREPARATION & X-RAY / WIREFRAME TOGGLE
// =========================================================================
function sanitizeAndRegisterGLB(root, options = {}) {
  const { softenEmissive = true } = options;
  const toRemove = [];
  let triCount = 0;

  root.traverse((obj) => {
    // Strip embedded Bob KHR_lights_punctual and cameras so 10 GLBs don't stack 30 lights
    if (obj.isLight || obj.isCamera) {
      toRemove.push(obj);
      return;
    }
    if (obj.isMesh) {
      const geo = obj.geometry;
      if (geo) {
        if (geo.index) triCount += geo.index.count / 3;
        else if (geo.attributes.position) triCount += geo.attributes.position.count / 3;
      }

      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((mat) => {
        if (!mat) return;
        // Keep neon emissives richly saturated under ACESFilmicToneMapping (avoid clipping to white)
        const hasEmissive =
          mat.emissive && (mat.emissive.r > 0.02 || mat.emissive.g > 0.02 || mat.emissive.b > 0.02);
        if (softenEmissive && hasEmissive) {
          mat.emissiveIntensity = Math.min(Math.max(mat.emissiveIntensity || 1, 1.0), 1.45);
          if (mat.color) mat.color.multiplyScalar(0.32);
        }
        // Cache original PBR properties for lossless X-Ray wireframe toggling (JSON-clone safe)
        if (!mat.userData._orig) {
          mat.userData._orig = {
            wireframe: mat.wireframe,
            transparent: mat.transparent,
            opacity: mat.opacity,
            depthWrite: mat.depthWrite,
            colorHex: mat.color ? mat.color.getHex() : null,
            emissiveHex: mat.emissive ? mat.emissive.getHex() : null,
            emissiveIntensity: mat.emissiveIntensity ?? 1,
          };
          trackedMaterials.push(mat);
        }
      });
    }
  });

  toRemove.forEach((n) => n.parent?.remove(n));
  return Math.round(triCount);
}

function applyWireframeState(on) {
  state.wireframe = on;
  trackedMaterials.forEach((mat) => {
    const o = mat.userData._orig;
    if (!o) return;
    if (on) {
      mat.wireframe = true;
      mat.transparent = true;
      mat.opacity = 0.62;
      if (mat.color) mat.color.setHex(0x14f195);
      if (mat.emissive) {
        mat.emissive.setHex(0x28b8ff);
        mat.emissiveIntensity = 0.85;
      }
    } else {
      mat.wireframe = o.wireframe;
      mat.transparent = o.transparent;
      mat.opacity = o.opacity;
      mat.depthWrite = o.depthWrite;
      if (mat.color && o.colorHex !== null) mat.color.setHex(o.colorHex);
      if (mat.emissive && o.emissiveHex !== null) {
        mat.emissive.setHex(o.emissiveHex);
        mat.emissiveIntensity = o.emissiveIntensity;
      }
    }
    mat.needsUpdate = true;
  });

  syncControlButtons();
}

function applyLightingMode(mode) {
  state.lighting = mode;
  const isStudio = mode === 'studio';

  if (renderer) {
    renderer.toneMappingExposure = isStudio ? 1.04 : 0.90;
  }

  if (worldScene && worldLights) {
    if (isStudio) {
      worldScene.background = new THREE.Color(0x0d1424);
      worldScene.fog = new THREE.FogExp2(0x0d1424, 0.013);
      worldScene.environmentIntensity = 1.15;
      worldLights.hemi.color.setHex(0xffffff);
      worldLights.hemi.groundColor.setHex(0x202c44);
      worldLights.hemi.intensity = 0.95;
      worldLights.key.color.setHex(0xffffff);
      worldLights.key.intensity = 2.4;
      worldLights.teal.intensity = 1.1;
      worldLights.purple.intensity = 1.1;
      worldLights.centerGlow.intensity = 8;
    } else {
      worldScene.background = new THREE.Color(0x050811);
      worldScene.fog = new THREE.FogExp2(0x050811, 0.016);
      worldScene.environmentIntensity = 0.36;
      worldLights.hemi.color.setHex(0x7098dd);
      worldLights.hemi.groundColor.setHex(0x060912);
      worldLights.hemi.intensity = 0.26;
      worldLights.key.color.setHex(0xd4eeff);
      worldLights.key.intensity = 1.45;
      worldLights.teal.intensity = 2.6;
      worldLights.purple.intensity = 2.4;
      worldLights.centerGlow.intensity = 18;
    }
  }

  gridCards.forEach((gc) => {
    if (isStudio) {
      gc.scene.background = new THREE.Color(0x101728);
      gc.scene.environmentIntensity = 1.15;
      gc.lights.key.color.setHex(0xffffff);
      gc.lights.key.intensity = 2.3;
      gc.lights.rimA.intensity = 9;
      gc.lights.rimB.intensity = 9;
    } else {
      gc.scene.background = new THREE.Color(0x080c17);
      gc.scene.environmentIntensity = 0.52;
      gc.lights.key.color.setHex(0xdaf4ff);
      gc.lights.key.intensity = 1.85;
      gc.lights.rimA.intensity = 18;
      gc.lights.rimB.intensity = 16;
    }
  });

  syncControlButtons();
}

function syncControlButtons() {
  const isStudio = state.lighting === 'studio';

  btnOrbit.classList.toggle('is-on', state.autoOrbit);
  btnOrbit.setAttribute('aria-pressed', String(state.autoOrbit));

  btnWireframe.classList.toggle('is-on', state.wireframe);
  btnWireframe.setAttribute('aria-pressed', String(state.wireframe));
  gridBtnWireframe.classList.toggle('is-on', state.wireframe);
  gridBtnWireframe.setAttribute('aria-pressed', String(state.wireframe));

  const lightText = isStudio ? 'Lighting: Studio' : 'Lighting: Neon';
  btnLighting.textContent = lightText;
  btnLighting.classList.toggle('is-on', isStudio);
  btnLighting.setAttribute('aria-pressed', String(isStudio));
  gridBtnLighting.textContent = lightText;
  gridBtnLighting.classList.toggle('is-on', isStudio);
  gridBtnLighting.setAttribute('aria-pressed', String(isStudio));

  const ovOrbit = overviewControls.querySelector('[data-action="orbit"]');
  const ovWire = overviewControls.querySelector('[data-action="wireframe"]');
  const ovLight = overviewControls.querySelector('[data-action="lighting"]');
  if (ovOrbit) {
    ovOrbit.classList.toggle('is-on', state.autoOrbit);
    ovOrbit.setAttribute('aria-pressed', String(state.autoOrbit));
  }
  if (ovWire) {
    ovWire.classList.toggle('is-on', state.wireframe);
    ovWire.setAttribute('aria-pressed', String(state.wireframe));
  }
  if (ovLight) {
    ovLight.textContent = isStudio ? 'Studio' : 'Neon';
    ovLight.classList.toggle('is-on', isStudio);
    ovLight.setAttribute('aria-pressed', String(isStudio));
  }
}

// =========================================================================
// NORMALIZE SCULPTURE FOOTPRINT TO FIT PEDESTAL / GRID CARD CLEANLY
// =========================================================================
function normalizeModel(rawScene, targetFootprint, targetMaxHeight) {
  const wrapper = new THREE.Group();
  wrapper.add(rawScene);

  const box = new THREE.Box3().setFromObject(rawScene);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const horiz = Math.max(size.x, size.z, 0.001);
  const vert = Math.max(size.y, 0.001);
  const scale = Math.min(targetFootprint / horiz, targetMaxHeight / vert);

  rawScene.scale.setScalar(scale);
  rawScene.position.set(
    -center.x * scale,
    -box.min.y * scale,
    -center.z * scale
  );

  // Recompute normalized height
  const normHeight = size.y * scale;
  return { wrapper, normHeight, scale };
}

function cloneForGridCard(rawSource, item) {
  const cloned = rawSource.clone(true);
  // Clone materials independently so X-Ray toggling affects grid scenes too
  cloned.traverse((obj) => {
    if (obj.isMesh && obj.material) {
      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map((m) => m.clone());
      } else {
        obj.material = obj.material.clone();
      }
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (m.userData._orig) {
          trackedMaterials.push(m);
        }
      });
    }
  });

  const { wrapper, normHeight } = normalizeModel(cloned, 1.92, 1.68);
  const pivot = new THREE.Group();
  // Center vertically around y = 0 for clean tumbling in card viewport
  wrapper.position.y = -normHeight * 0.48;
  if (item.tiltX) {
    wrapper.rotation.x = item.tiltX;
  }
  pivot.add(wrapper);
  return pivot;
}

// =========================================================================
// CAMERA FRAMING & FLY-TO ANIMATION
// =========================================================================
function getOverviewPose() {
  const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
  if (aspect < 0.85) {
    // Portrait mobile: slight azimuth offset so Hero, Towack, and Stalkit don't overlap
    return {
      pos: new THREE.Vector3(6.8, 13.4, 27.6),
      target: new THREE.Vector3(0, 0.3, 0.3),
    };
  }
  // Slight 17-deg azimuth separates all 9 sculptures and floating labels cleanly
  return {
    pos: new THREE.Vector3(5.8, 9.5, 19.8),
    target: new THREE.Vector3(0, 1.15, 0.3),
  };
}

function getFocusPose(slug) {
  const isMobile = window.innerWidth <= 820;
  if (slug === 'hero') {
    if (isMobile) {
      return {
        pos: new THREE.Vector3(3.4, 3.1, 6.2),
        target: new THREE.Vector3(0, 1.45, 0),
      };
    }
    return {
      pos: new THREE.Vector3(3.3, 3.0, 5.6),
      target: new THREE.Vector3(0.55, 1.95, 0),
    };
  }

  const entry = worldEntries.get(slug);
  if (!entry) return getOverviewPose();

  const out = entry.outDir.clone(); // outward radial unit vector
  // Screen-right when camera is outside looking inward along -out: (-out) x up = (out.z, 0, -out.x)
  const screenRight = new THREE.Vector3(out.z, 0, -out.x);
  const dist = isMobile ? 4.9 : 4.7;
  const height = isMobile ? 2.15 : 1.95;

  // Place camera outside the pedestal at a slight 3/4 hero angle
  const pos = entry.pos
    .clone()
    .addScaledVector(out, dist)
    .addScaledVector(screenRight, isMobile ? 0.5 : 0.9)
    .add(new THREE.Vector3(0, height, 0));

  // On desktop, shift target slightly screen-right so the sculpture sits left of the right-hand HUD card
  // On mobile, shift target slightly lower so the sculpture sits cleanly above the bottom HUD card
  const target = entry.pos
    .clone()
    .add(new THREE.Vector3(0, isMobile ? 0.52 : 0.96, 0))
    .addScaledVector(screenRight, isMobile ? 0 : 0.55);

  return { pos, target };
}

function animateCameraTo(pos, target, durationMs = 760) {
  if (!worldCamera || !controls) return;
  camAnim.active = true;
  camAnim.startMs = performance.now();
  camAnim.durationMs = durationMs;
  camAnim.startPos.copy(worldCamera.position);
  camAnim.endPos.copy(pos);
  camAnim.startTarget.copy(controls.target);
  camAnim.endTarget.copy(target);
}

function updateFocusHud(slug) {
  if (slug === 'overview') {
    focusHud.classList.add('is-hidden');
    overviewControls.classList.remove('is-hidden');
    heroIntro.classList.remove('is-hidden');
    return;
  }

  const item = slug === 'hero' ? HERO_ITEM : PROJECTS.find((p) => p.slug === slug);
  if (!item) return;

  overviewControls.classList.add('is-hidden');
  heroIntro.classList.add('is-hidden');
  focusHud.classList.remove('is-hidden');

  const badges = [];
  if (item.slug === 'hero') {
    badges.push(`<span class="badge badge-teal">${item.category}</span>`);
  } else {
    badges.push(`<span class="badge${item.isAward ? ' badge-gold' : ''}">${item.badge}</span>`);
    if (item.tags) {
      item.tags.forEach((t) => badges.push(`<span class="badge">${t}</span>`));
    }
  }
  hudBadges.innerHTML = badges.join('');
  hudTitle.textContent = item.name;
  hudDesc.textContent = item.desc;
  hudLinks.innerHTML = item.links
    .map(
      (l) =>
        `<a class="link-btn${l.live ? ' link-live' : ''}" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label}</a>`
    )
    .join('');
}

function focusSculpture(slug) {
  if (slug === 'overview') {
    resetCamera();
    return;
  }
  state.focusedSlug = slug;
  updateDockActive();
  updateFocusHud(slug);
  const { pos, target } = getFocusPose(slug);
  animateCameraTo(pos, target, 760);

  if (controls) {
    controls.minDistance = 2.3;
    controls.maxDistance = 12.0;
    controls.autoRotateSpeed = 0.65;
  }
}

function resetCamera() {
  state.focusedSlug = 'overview';
  updateDockActive();
  updateFocusHud('overview');
  const { pos, target } = getOverviewPose();
  animateCameraTo(pos, target, 780);

  if (controls) {
    controls.minDistance = 4.5;
    controls.maxDistance = 38.0;
    controls.autoRotateSpeed = 0.42;
  }
}

function cycleProject(delta) {
  if (state.mode !== 'world') return;
  const curIdx = CYCLE_ORDER.indexOf(state.focusedSlug);
  const nextIdx =
    curIdx === -1
      ? delta > 0
        ? 1 // jump straight to Towack on Right Arrow from overview
        : CYCLE_ORDER.length - 1
      : (curIdx + delta + CYCLE_ORDER.length) % CYCLE_ORDER.length;
  focusSculpture(CYCLE_ORDER[nextIdx]);
}

// =========================================================================
// MODE SWITCHING (3D WORLD <-> 3D GRID)
// =========================================================================
function setMode(mode) {
  if (mode !== 'world' && mode !== 'grid') return;
  if (!state.webglOk && mode === 'world') mode = 'grid';

  state.mode = mode;
  const isWorld = mode === 'world';

  document.body.classList.toggle('mode-world', isWorld);
  document.body.classList.toggle('mode-grid', !isWorld);

  worldUI.hidden = !isWorld;
  gridUI.hidden = isWorld;

  tabWorld.classList.toggle('is-active', isWorld);
  tabWorld.setAttribute('aria-selected', String(isWorld));
  tabGrid.classList.toggle('is-active', !isWorld);
  tabGrid.setAttribute('aria-selected', String(!isWorld));

  if (isWorld) {
    window.scrollTo(0, 0);
  }
}

// =========================================================================
// THREE.JS INITIALIZATION (SINGLE SHARED WEBGLRENDERER)
// =========================================================================
async function initThree() {
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
  } catch (err) {
    console.warn('WebGL unavailable, using static render fallback:', err);
    activateFallback();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.90;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  // ---- Setup Mode A: 3D World Scene ----
  worldScene = new THREE.Scene();
  worldScene.environment = envMap;

  worldCamera = new THREE.PerspectiveCamera(
    38,
    window.innerWidth / Math.max(window.innerHeight, 1),
    0.1,
    140
  );
  const initPose = getOverviewPose();
  worldCamera.position.copy(initPose.pos);

  controls = new OrbitControls(worldCamera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.enablePan = false;
  controls.maxPolarAngle = Math.PI * 0.475;
  controls.minPolarAngle = 0.18;
  controls.minDistance = 4.5;
  controls.maxDistance = 38.0;
  controls.autoRotate = state.autoOrbit;
  controls.autoRotateSpeed = 0.42;
  controls.target.copy(initPose.target);
  controls.update();

  // Cancel camera fly-to immediately if user manually grabs OrbitControls
  controls.addEventListener('start', () => {
    camAnim.active = false;
  });

  // World Lighting (pure Three.js + RoomEnvironment)
  const hemi = new THREE.HemisphereLight(0x88b4ff, 0x080c18, 0.55);
  worldScene.add(hemi);

  const key = new THREE.DirectionalLight(0xd6f0ff, 1.95);
  key.position.set(-12, 18, 14);
  worldScene.add(key);

  const teal = new THREE.DirectionalLight(0x14f195, 2.4);
  teal.position.set(14, 10, -12);
  worldScene.add(teal);

  const purple = new THREE.DirectionalLight(0x9945ff, 2.2);
  purple.position.set(-14, 9, -10);
  worldScene.add(purple);

  const centerGlow = new THREE.PointLight(0x14f195, 16, 18, 1.5);
  centerGlow.position.set(0, 4.2, 0);
  worldScene.add(centerGlow);

  worldLights = { hemi, key, teal, purple, centerGlow };

  // Subtle ambient starfield particles in the deep dark void around the arena
  const starCount = 260;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 24 + Math.random() * 34;
    const theta = Math.random() * Math.PI * 2;
    const y = -2 + Math.random() * 24;
    starPos[i * 3] = Math.cos(theta) * r;
    starPos[i * 3 + 1] = y;
    starPos[i * 3 + 2] = Math.sin(theta) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0x8fb4ff,
    size: 0.11,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  worldScene.add(new THREE.Points(starGeo, starMat));

  applyLightingMode('neon');

  // ---- Load all 10 Bob GLBs in parallel ----
  const loader = new GLTFLoader();
  const loadQueue = [
    { slug: 'arena', url: './models/arena.glb' },
    { slug: 'hero', url: HERO_ITEM.model },
    ...PROJECTS.map((p) => ({ slug: p.slug, url: p.model })),
  ];

  let doneCount = 0;
  const totalCount = loadQueue.length;
  const loadedMap = new Map();

  await Promise.all(
    loadQueue.map(
      (entry) =>
        new Promise((resolve, reject) => {
          loader.load(
            entry.url,
            (gltf) => {
              doneCount += 1;
              const pct = Math.round((doneCount / totalCount) * 100);
              loaderBar.style.width = `${pct}%`;
              loaderStatus.textContent = `Loading 3D arena & sculptures… ${doneCount} / ${totalCount}`;
              loadedMap.set(entry.slug, gltf);
              state.loadedModels.push(entry.slug);
              resolve();
            },
            undefined,
            (err) => reject(new Error(`Failed loading ${entry.url}: ${err?.message || err}`))
          );
        })
    )
  );

  // ---- Mount Arena ----
  const arenaGltf = loadedMap.get('arena');
  arenaRoot = arenaGltf.scene;
  state.totalTriangles += sanitizeAndRegisterGLB(arenaRoot, { softenEmissive: true });
  worldScene.add(arenaRoot);

  // ---- Mount Central Hero Monolith ----
  {
    const heroGltf = loadedMap.get('hero');
    state.totalTriangles += sanitizeAndRegisterGLB(heroGltf.scene, { softenEmissive: true });
    const { wrapper, normHeight } = normalizeModel(heroGltf.scene, 3.2, 2.55);

    const anchor = new THREE.Group();
    anchor.position.set(0, HERO_DAIS_TOP_Y + 0.04, 0);

    const spinGroup = new THREE.Group();
    spinGroup.add(wrapper);
    anchor.add(spinGroup);

    const hitGeo = new THREE.CylinderGeometry(1.55, 1.55, 2.65, 16);
    const hitMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.position.y = 1.3;
    hitMesh.userData.slug = 'hero';
    anchor.add(hitMesh);
    hitTargets.push(hitMesh);

    const hoverLight = new THREE.PointLight(0x14f195, 0, 8, 1.6);
    hoverLight.position.set(0, normHeight + 0.8, 0);
    anchor.add(hoverLight);

    worldScene.add(anchor);
    const labelEl = createFloatingLabel({ slug: 'hero', name: 'Hero Monolith' });

    worldEntries.set('hero', {
      item: HERO_ITEM,
      anchor,
      spinGroup,
      hoverLight,
      labelEl,
      hitMesh,
      baseY: HERO_DAIS_TOP_Y + 0.04,
      labelY: normHeight + 0.58,
      pos: new THREE.Vector3(0, HERO_DAIS_TOP_Y, 0),
      outDir: new THREE.Vector3(0, 0, 1),
      phase: 0,
    });
  }

  // ---- Mount 8 Project Sculptures on Bob Pedestals + Build 8 Grid Card Scenes ----
  PROJECTS.forEach((p, i) => {
    const gltf = loadedMap.get(p.slug);
    state.totalTriangles += sanitizeAndRegisterGLB(gltf.scene, { softenEmissive: true });

    // Clone for Mode B (3D Grid) BEFORE mutating scale/position for World
    const gridPivot = cloneForGridCard(gltf.scene, p);
    setupGridCardScene(p, gridPivot);

    // Normalize for World pedestal (cap diameter 2.64, neon ring inner diam ~2.30)
    const { wrapper, normHeight } = normalizeModel(gltf.scene, 1.92, 1.98);

    const bobRad = THREE.MathUtils.degToRad(-90 + i * 45);
    const px = PEDESTAL_RADIUS * Math.cos(bobRad);
    const pz = -PEDESTAL_RADIUS * Math.sin(bobRad); // Bob (x, y, z) -> glTF (x, z, -y)
    const outDir = new THREE.Vector3(px, 0, pz).normalize();

    const anchor = new THREE.Group();
    const baseY = PEDESTAL_TOP_Y + 0.08 + (p.extraLift || 0);
    anchor.position.set(px, baseY, pz);
    // Face outward so the front face greets the orbiting/focus camera
    anchor.rotation.y = Math.atan2(px, pz);

    const spinGroup = new THREE.Group();
    if (p.tiltX) {
      wrapper.rotation.x = p.tiltX;
    }
    spinGroup.add(wrapper);
    anchor.add(spinGroup);

    const hitGeo = new THREE.CylinderGeometry(1.28, 1.28, 2.35, 16);
    const hitMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.position.y = 1.05;
    hitMesh.userData.slug = p.slug;
    anchor.add(hitMesh);
    hitTargets.push(hitMesh);

    const hoverLight = new THREE.PointLight(p.accent, 0, 6.5, 1.6);
    hoverLight.position.set(0, normHeight + 0.9, 0.5);
    anchor.add(hoverLight);

    worldScene.add(anchor);
    const labelEl = createFloatingLabel(p);

    worldEntries.set(p.slug, {
      item: p,
      anchor,
      spinGroup,
      hoverLight,
      labelEl,
      hitMesh,
      baseY,
      labelY: normHeight + (p.extraLift ? 0.55 : 0.42),
      pos: new THREE.Vector3(px, PEDESTAL_TOP_Y, pz),
      outDir,
      phase: i * 0.78,
    });
  });

  // Apply current lighting to newly created grid cards
  applyLightingMode(state.lighting);

  // Setup raycasting & interactions
  setupWorldInteractions();

  // Hide loading screen smoothly
  loaderEl.classList.add('is-done');

  // Start single unified render loop
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    if (state.mode === 'world') {
      renderWorldFrame(dt, elapsed);
    } else {
      renderGridFrame(dt, elapsed);
    }
  }
  animate();
}

function setupGridCardScene(item, pivot) {
  const viewportEl = projectsGridEl.querySelector(`.card-viewport[data-slug="${item.slug}"]`);
  if (!viewportEl) return;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x090d19);
  scene.environment = envMap;
  scene.environmentIntensity = 0.78;

  const camera = new THREE.PerspectiveCamera(34, 4 / 3, 0.1, 40);
  camera.position.set(0, 0.85, 3.65);
  camera.lookAt(0, 0.0, 0);

  const hemi = new THREE.HemisphereLight(0xa0c4ff, 0x0a0f1e, 0.55);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xdaf4ff, 2.0);
  key.position.set(-3.2, 4.2, 3.8);
  scene.add(key);

  const rimA = new THREE.PointLight(0x14f195, 16, 14);
  rimA.position.set(3.2, 2.2, -2.5);
  scene.add(rimA);

  const rimB = new THREE.PointLight(0x9945ff, 14, 14);
  rimB.position.set(-3.0, 1.8, -2.8);
  scene.add(rimB);

  scene.add(pivot);

  const cardState = {
    item,
    viewportEl,
    scene,
    camera,
    root: pivot,
    yaw: 0.35,
    pitch: 0.08,
    velYaw: 0,
    velPitch: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    lights: { hemi, key, rimA, rimB },
  };

  // Pointer drag to spin individual card sculpture smoothly
  viewportEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    cardState.dragging = true;
    cardState.lastX = e.clientX;
    cardState.lastY = e.clientY;
    cardState.velYaw = 0;
    cardState.velPitch = 0;
    viewportEl.setPointerCapture?.(e.pointerId);
  });

  viewportEl.addEventListener('pointermove', (e) => {
    if (!cardState.dragging) return;
    const dx = e.clientX - cardState.lastX;
    const dy = e.clientY - cardState.lastY;
    cardState.lastX = e.clientX;
    cardState.lastY = e.clientY;
    cardState.velYaw = dx * 0.012;
    cardState.velPitch = dy * 0.008;
    cardState.yaw += cardState.velYaw;
    cardState.pitch = THREE.MathUtils.clamp(cardState.pitch + cardState.velPitch, -0.55, 0.72);
  });

  const endDrag = () => {
    cardState.dragging = false;
  };
  viewportEl.addEventListener('pointerup', endDrag);
  viewportEl.addEventListener('pointercancel', endDrag);

  gridCards.push(cardState);
}

// =========================================================================
// RENDER LOOPS (WORLD MODE & SINGLE-CONTEXT SCISSOR GRID MODE)
// =========================================================================
const projVec = new THREE.Vector3();

function renderWorldFrame(dt, elapsed) {
  // Smooth wall-clock camera fly-to interpolation
  if (camAnim.active) {
    const t = Math.min((performance.now() - camAnim.startMs) / camAnim.durationMs, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    worldCamera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
    controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
    if (t >= 1) {
      camAnim.active = false;
    }
  }

  controls.autoRotate = state.autoOrbit && !camAnim.active;
  controls.update();

  // Animate bobbing, gentle spin, hover glow, and projected HTML 3D labels
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const topBound = topbarEl.offsetHeight + 14;
  const edgeMargin = vw <= 520 ? 54 : 64;

  worldEntries.forEach((entry, slug) => {
    const isFocused = state.focusedSlug === slug;
    const isHovered = state.hoveredSlug === slug;

    // Gentle hover bobbing + subtle elevation lift on hover/focus
    const bob = Math.sin(elapsed * 1.45 + entry.phase) * 0.048;
    const lift = isFocused ? 0.09 : isHovered ? 0.07 : 0;
    entry.anchor.position.y += (entry.baseY + bob + lift - entry.anchor.position.y) * Math.min(dt * 8, 1);

    // Slow kinetic rotation
    const spinSpeed = slug === 'hero' ? 0.24 : isFocused ? 0.22 : 0.16;
    entry.spinGroup.rotation.y += dt * spinSpeed;

    // Smooth hover/focus accent light glow
    const targetIntensity = isFocused ? 14 : isHovered ? 11 : 0;
    entry.hoverLight.intensity += (targetIntensity - entry.hoverLight.intensity) * Math.min(dt * 8, 1);

    // Project 3D anchor above sculpture to 2D screen label
    projVec.set(entry.pos.x, entry.baseY + entry.labelY, entry.pos.z);
    projVec.project(worldCamera);

    const onScreen = projVec.z > -1 && projVec.z < 1;
    const sx = (projVec.x * 0.5 + 0.5) * vw;
    const sy = (-projVec.y * 0.5 + 0.5) * vh;

    // Keep labels tidy: show floating name labels in Arena overview, hide during close-up HUD inspection
    const hideLabel =
      !onScreen ||
      sx < edgeMargin ||
      sx > vw - edgeMargin ||
      sy < topBound ||
      sy > vh - 96 ||
      state.focusedSlug !== 'overview';

    entry.labelEl.classList.toggle('is-hidden', hideLabel);
    entry.labelEl.classList.toggle('is-active', isFocused);
    entry.labelEl.classList.toggle('is-hovered', isHovered);

    if (!hideLabel) {
      entry.labelEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
    }
  });

  renderer.setScissorTest(false);
  renderer.setViewport(0, 0, vw, vh);
  renderer.setClearAlpha(1);
  renderer.render(worldScene, worldCamera);
}

function renderGridFrame(dt, elapsed) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const headerBottom = topbarEl.offsetHeight;

  renderer.setScissorTest(false);
  renderer.setClearColor(0x000000, 0);
  renderer.clear(true, true, true);
  renderer.setScissorTest(true);

  for (const gc of gridCards) {
    const rect = gc.viewportEl.getBoundingClientRect();
    if (rect.width < 4 || rect.height < 4) continue;
    if (rect.bottom <= headerBottom || rect.top >= vh) continue;

    // Spin inertia when released, gentle idle showcase rotation otherwise
    if (!gc.dragging) {
      gc.yaw += gc.velYaw + dt * 0.34;
      gc.velYaw *= Math.pow(0.06, dt);
      gc.pitch += gc.velPitch;
      gc.velPitch *= Math.pow(0.06, dt);
      gc.pitch = THREE.MathUtils.clamp(gc.pitch, -0.55, 0.72);
    }
    gc.root.rotation.y = gc.yaw;
    gc.root.rotation.x = gc.pitch;
    gc.root.position.y = Math.sin(elapsed * 1.5 + gc.yaw * 0.2) * 0.035;

    // Full card viewport (for correct aspect & centered framing)
    const vpLeft = Math.round(rect.left);
    const vpBottom = Math.round(vh - rect.bottom);
    const vpW = Math.round(rect.width);
    const vpH = Math.round(rect.height);

    // Clip scissor cleanly to visible region below sticky topbar
    const visTop = Math.max(rect.top, headerBottom);
    const visBottom = Math.min(rect.bottom, vh);
    const scH = Math.round(visBottom - visTop);
    if (scH <= 0) continue;
    const scBottom = Math.round(vh - visBottom);

    gc.camera.aspect = vpW / Math.max(vpH, 1);
    gc.camera.updateProjectionMatrix();

    renderer.setViewport(vpLeft, vpBottom, vpW, vpH);
    renderer.setScissor(vpLeft, scBottom, vpW, scH);
    renderer.render(gc.scene, gc.camera);
  }
}

// =========================================================================
// RAYCASTING, POINTER, KEYBOARD & UI EVENTS
// =========================================================================
function setupWorldInteractions() {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downX = 0;
  let downY = 0;

  function castAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, worldCamera);
    const hits = raycaster.intersectObjects(hitTargets, false);
    return hits.length > 0 ? hits[0].object.userData.slug : null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state.mode !== 'world') return;
    downX = e.clientX;
    downY = e.clientY;
  });

  canvas.addEventListener('pointermove', (e) => {
    if (state.mode !== 'world') return;
    const slug = castAt(e.clientX, e.clientY);
    state.hoveredSlug = slug;
    canvas.style.cursor = slug ? 'pointer' : 'grab';
  });

  canvas.addEventListener('pointerup', (e) => {
    if (state.mode !== 'world') return;
    const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
    if (dist > 7) return; // drag orbit, not click
    const slug = castAt(e.clientX, e.clientY);
    if (slug) {
      focusSculpture(slug);
    }
  });
}

function wireUIEvents() {
  brandHome.addEventListener('click', () => {
    setMode('world');
    resetCamera();
  });

  tabWorld.addEventListener('click', () => setMode('world'));
  tabGrid.addEventListener('click', () => setMode('grid'));
  btnViewGrid.addEventListener('click', () => setMode('grid'));
  gridBtnWorld.addEventListener('click', () => setMode('world'));

  btnPrev.addEventListener('click', () => cycleProject(-1));
  btnNext.addEventListener('click', () => cycleProject(1));
  btnCloseHud.addEventListener('click', () => resetCamera());
  btnReset.addEventListener('click', () => resetCamera());

  const toggleOrbit = () => {
    state.autoOrbit = !state.autoOrbit;
    syncControlButtons();
  };
  const toggleWireframe = () => applyWireframeState(!state.wireframe);
  const toggleLighting = () => applyLightingMode(state.lighting === 'neon' ? 'studio' : 'neon');

  btnOrbit.addEventListener('click', toggleOrbit);
  btnWireframe.addEventListener('click', toggleWireframe);
  gridBtnWireframe.addEventListener('click', toggleWireframe);
  btnLighting.addEventListener('click', toggleLighting);
  gridBtnLighting.addEventListener('click', toggleLighting);

  overviewControls.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const act = btn.dataset.action;
    if (act === 'orbit') toggleOrbit();
    else if (act === 'wireframe') toggleWireframe();
    else if (act === 'lighting') toggleLighting();
    else if (act === 'reset') resetCamera();
  });

  // About modal
  const openAbout = () => {
    aboutModal.hidden = false;
    btnCloseAbout.focus();
  };
  const closeAbout = () => {
    aboutModal.hidden = true;
  };
  btnAbout.addEventListener('click', openAbout);
  btnCloseAbout.addEventListener('click', closeAbout);
  aboutModal.addEventListener('click', (e) => {
    if (e.target === aboutModal) closeAbout();
  });

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (!aboutModal.hidden) {
      if (e.key === 'Escape') closeAbout();
      return;
    }
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      cycleProject(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      cycleProject(-1);
    } else if (e.key === 'Escape' && state.mode === 'world' && state.focusedSlug !== 'overview') {
      resetCamera();
    }
  });

  // Resize handler
  window.addEventListener('resize', () => {
    if (!renderer || !worldCamera) return;
    const w = window.innerWidth;
    const h = Math.max(window.innerHeight, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    worldCamera.aspect = w / h;
    worldCamera.updateProjectionMatrix();
  });
}

function activateFallback() {
  state.webglOk = false;
  document.body.classList.add('no-webgl');
  loaderEl.classList.add('is-done');
  fallbackBanner.hidden = false;
  setMode('grid');
}

// =========================================================================
// DEBUG / VERIFICATION API (non-intrusive read-only inspection)
// =========================================================================
window.__PORTFOLIO_3D__ = {
  getState: () => ({
    mode: state.mode,
    focusedSlug: state.focusedSlug,
    autoOrbit: state.autoOrbit,
    wireframe: state.wireframe,
    lighting: state.lighting,
    webglOk: state.webglOk,
    loadedModels: [...state.loadedModels],
    totalTriangles: state.totalTriangles,
    rendererContexts: renderer ? 1 : 0,
    gridCardCount: gridCards.length,
  }),
  getScreenPointOf: (slug) => {
    const entry = worldEntries.get(slug);
    if (!entry || !worldCamera) return null;
    const v = new THREE.Vector3(entry.pos.x, entry.baseY + 0.85, entry.pos.z).project(worldCamera);
    return {
      x: (v.x * 0.5 + 0.5) * window.innerWidth,
      y: (-v.y * 0.5 + 0.5) * window.innerHeight,
      inFront: v.z > -1 && v.z < 1,
    };
  },
};

// =========================================================================
// BOOTSTRAP
// =========================================================================
buildDock();
buildGridCardsDOM();
wireUIEvents();
syncControlButtons();
initThree().catch((err) => {
  console.error('3D initialization failed:', err);
  activateFallback();
});
