const heroImg = document.getElementById('hero-img');
const viewerEl = document.getElementById('hero-3d');
const hintEl = document.getElementById('stage-hint');
const modeButtons = document.querySelectorAll('.mode-btn');

let viewerReady = false;
let viewerLoading = false;
let resizeViewer = null;
let setAnimating = null;

async function initViewer() {
  if (viewerReady || viewerLoading) return;
  viewerLoading = true;
  hintEl.textContent = 'Loading GLB…';

  try {
    const [THREE, { GLTFLoader }, { OrbitControls }, { RoomEnvironment }] = await Promise.all([
      import('./vendor/three/three.module.min.js'),
      import('./vendor/three/GLTFLoader.js'),
      import('./vendor/three/OrbitControls.js'),
      import('./vendor/three/RoomEnvironment.js'),
    ]);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    viewerEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.7;

    const camera = new THREE.PerspectiveCamera(34, 4 / 3, 0.1, 100);
    camera.position.set(3.35, 2.55, 5.15);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 9.0;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.4;
    controls.target.set(0, 1.15, 0);
    controls.update();

    const key = new THREE.DirectionalLight(0xd9f5ff, 2.2);
    key.position.set(-3.4, 4.4, 3.8);
    scene.add(key);

    const fill = new THREE.PointLight(0x9945ff, 18, 16);
    fill.position.set(3.8, 2.5, 2.4);
    scene.add(fill);

    const rim = new THREE.PointLight(0x14f195, 22, 16);
    rim.position.set(0.4, 3.2, -3.8);
    scene.add(rim);

    resizeViewer = () => {
      const w = viewerEl.clientWidth || 640;
      const h = viewerEl.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resizeViewer();
    window.addEventListener('resize', resizeViewer);

    const loader = new GLTFLoader();
    await new Promise((resolve, reject) => {
      loader.load(
        './models/hero-artifact.glb',
        (gltf) => {
          scene.add(gltf.scene);
          resolve();
        },
        undefined,
        reject
      );
    });

    let active = true;
    let rafId = 0;
    const tick = () => {
      if (!active) return;
      rafId = requestAnimationFrame(tick);
      controls.update();
      renderer.render(scene, camera);
    };
    setAnimating = (on) => {
      active = on;
      if (on) {
        resizeViewer();
        tick();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };

    viewerReady = true;
    hintEl.textContent = 'Drag to orbit · Scroll to zoom';
    tick();
  } catch (err) {
    console.error('Failed to load Bob GLB viewer:', err);
    hintEl.textContent = '3D unavailable · Showing render';
    switchMode('render');
  } finally {
    viewerLoading = false;
  }
}

function switchMode(mode) {
  modeButtons.forEach((btn) => {
    const on = btn.dataset.mode === mode;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-selected', String(on));
  });

  if (mode === 'glb') {
    viewerEl.hidden = false;
    heroImg.style.visibility = 'hidden';
    if (!viewerReady) {
      initViewer();
    } else {
      hintEl.textContent = 'Drag to orbit · Scroll to zoom';
      setAnimating?.(true);
    }
  } else {
    viewerEl.hidden = true;
    heroImg.style.visibility = 'visible';
    hintEl.textContent = 'Rendered with Bob';
    setAnimating?.(false);
  }
}

modeButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchMode(btn.dataset.mode));
});
