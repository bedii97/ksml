import * as THREE from 'three';

/**
 * Three.js ambient hero centerpiece.
 *
 * An abstract, sculptural torus-knot ribbon rendered with an iridescent,
 * brushed-gold physical material — symbolising precision, clarity of vision
 * and aesthetic harmony. The mesh follows subtle pointer/scroll parallax,
 * adapts its lighting to the active theme, pauses offscreen and caps the
 * pixel ratio for mobile battery/performance.
 */
export function initHeroScene(canvas: HTMLCanvasElement): () => void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 8.5);

  const isDark = () => document.documentElement.classList.contains('dark');

  /* ----------------------------- materials ----------------------------- */
  const ribbonMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(isDark() ? '#d4b475' : '#b5945b'),
    metalness: 0.82,
    roughness: 0.28,
    clearcoat: 0.7,
    clearcoatRoughness: 0.22,
    iridescence: 1.0,
    iridescenceIOR: 1.35,
    iridescenceThicknessRange: [180, 720],
    envMapIntensity: 1.1,
  });

  const wireMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#d4b475'),
    wireframe: true,
    transparent: true,
    opacity: 0.07,
  });

  /* ------------------------------ meshes ------------------------------ */
  const group = new THREE.Group();
  const knotGeo = new THREE.TorusKnotGeometry(1.55, 0.48, 260, 42);
  const knot = new THREE.Mesh(knotGeo, ribbonMat);
  const wire = new THREE.Mesh(new THREE.TorusKnotGeometry(1.8, 0.56, 180, 24), wireMat);
  group.add(knot, wire);
  scene.add(group);

  /* ------------------------------- lights ------------------------------ */
  const ambient = new THREE.AmbientLight(0xffffff, 0.55);
  const key = new THREE.PointLight(0xffe2bd, 42, 60, 2);
  key.position.set(4, 3, 6);
  const rim = new THREE.PointLight(0x7f9cff, 30, 60, 2);
  rim.position.set(-5, -2, 3);
  const fill = new THREE.PointLight(0xd4b475, 18, 50, 2);
  fill.position.set(0, 4, -4);
  scene.add(ambient, key, rim, fill);

  /* ------------------------------ particles ---------------------------- */
  const count = 140;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 3 + Math.random() * 3.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: new THREE.Color('#d4b475'),
    size: 0.02,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  /* ------------------------------ theming ------------------------------ */
  function applyTheme() {
    const dark = isDark();
    ribbonMat.color.set(dark ? '#d4b475' : '#b5945b');
    ribbonMat.envMapIntensity = dark ? 1.35 : 0.9;
    ambient.intensity = dark ? 0.4 : 0.7;
    key.intensity = dark ? 52 : 34;
    rim.intensity = dark ? 38 : 22;
    fill.intensity = dark ? 20 : 12;
    pMat.opacity = dark ? 0.6 : 0.45;
  }
  applyTheme();
  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });

  /* ------------------------------ resize ------------------------------- */
  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  /* ------------------------------ parallax ----------------------------- */
  let mx = 0;
  let my = 0;
  let tx = 0;
  let ty = 0;
  const onPointerMove = (e: PointerEvent) => {
    mx = (e.clientX / window.innerWidth) * 2 - 1;
    my = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  /* ------------------------------- render ------------------------------ */
  let raf = 0;
  let running = false;

  function tick(t: number) {
    tx += (mx - tx) * 0.05;
    ty += (my - ty) * 0.05;

    const sy = window.scrollY || 0;
    const scroll = Math.min(sy / (window.innerHeight * 1.25), 1);

    group.rotation.x = ty * 0.35 + scroll * 0.7 + t * 0.00006;
    group.rotation.y = tx * 0.65 + t * 0.00016;
    knot.rotation.z = t * 0.00004;
    particles.rotation.y = -t * 0.00003;
    particles.rotation.x = ty * 0.1;

    camera.position.z = 8.5 - scroll * 1.6;
    camera.position.y = ty * 0.3 - scroll * 0.7;
    camera.position.x = tx * 0.4;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(tick);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  /* Pause rendering when the canvas scrolls offscreen. */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => (en.isIntersecting ? start() : stop())),
    { threshold: 0 },
  );
  io.observe(canvas);

  if (prefersReduced) {
    resize();
    renderer.render(scene, camera);
  } else {
    start();
  }

  /* ------------------------------ cleanup ------------------------------ */
  return () => {
    stop();
    io.disconnect();
    themeObserver.disconnect();
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointerMove);
    knotGeo.dispose();
    wire.geometry.dispose();
    pGeo.dispose();
    ribbonMat.dispose();
    wireMat.dispose();
    pMat.dispose();
    renderer.dispose();
  };
}
