import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function createModernController(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
  camera.position.set(6.4, 4.4, 10.6);
  camera.lookAt(0, -0.15, 0);

  scene.add(new THREE.HemisphereLight(0xf6fbff, 0x7b93ab, 2.4));
  const key = new THREE.DirectionalLight(0xffffff, 3.6);
  key.position.set(-4, 8, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.03;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xbbe0ff, 1.8);
  rim.position.set(5, 3, -5);
  scene.add(rim);

  const mat = {
    pedestal: new THREE.MeshStandardMaterial({ color: 0xd4e0ec, roughness: 0.72, metalness: 0.05 }),
    chassis: new THREE.MeshStandardMaterial({ color: 0xdfe7ef, roughness: 0.45, metalness: 0.18 }),
    panel: new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.38, metalness: 0.12 }),
    pcb: new THREE.MeshStandardMaterial({ color: 0x1c5d63, roughness: 0.48, metalness: 0.25 }),
    heatsink: new THREE.MeshStandardMaterial({ color: 0x8ea2b5, roughness: 0.28, metalness: 0.78 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xc27a48, roughness: 0.32, metalness: 0.75 }),
    acrylic: new THREE.MeshPhysicalMaterial({
      color: 0xdcebf7,
      transparent: true,
      opacity: 0.36,
      roughness: 0.12,
      metalness: 0.05,
    }),
    dark: new THREE.MeshStandardMaterial({ color: 0x162536, roughness: 0.55, metalness: 0.2 }),
    knob: new THREE.MeshStandardMaterial({ color: 0xb8c7d6, roughness: 0.3, metalness: 0.65 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xc79e4a, roughness: 0.3, metalness: 0.8 }),
    red: new THREE.MeshStandardMaterial({ color: 0xb5443c, roughness: 0.45, metalness: 0.2 }),
  };

  const root = new THREE.Group();
  scene.add(root);

  // Pedestal base
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.65, 0.28, 64), mat.pedestal);
  pedestal.position.y = -1.35;
  pedestal.receiveShadow = true;
  root.add(pedestal);

  const unit = new THREE.Group();
  root.add(unit);

  const box = (w, h, d, material, r = 0.06) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // Main aluminum/polymer enclosure
  const baseBody = box(4.2, 1.35, 3.1, mat.chassis, 0.12);
  baseBody.position.set(0, -0.5, 0);
  unit.add(baseBody);

  // Front angled/clean faceplate
  const face = box(3.96, 1.12, 0.12, mat.panel, 0.06);
  face.position.set(0, -0.5, 1.54);
  unit.add(face);

  // OLED telemetry screen
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 320;
  screenCanvas.height = 180;
  const sctx = screenCanvas.getContext('2d');
  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissive: new THREE.Color(0x1f5b96),
    emissiveMap: screenTex,
    emissiveIntensity: 0.85,
    roughness: 0.25,
  });

  const bezel = box(1.52, 0.88, 0.08, mat.dark, 0.04);
  bezel.position.set(-0.22, -0.46, 1.58);
  unit.add(bezel);

  const oled = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.74), screenMat);
  oled.position.set(-0.22, -0.46, 1.625);
  unit.add(oled);

  // Rotary encoders on left
  [-0.24, -0.68].forEach((yPos) => {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.22, 32), mat.knob);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(-1.38, yPos, 1.66);
    knob.castShadow = true;
    unit.add(knob);
  });

  // Banana jacks & USB-C port on bottom right
  const jackPositions = [
    { x: 0.88, m: mat.red },
    { x: 1.24, m: mat.dark },
    { x: 1.58, m: mat.gold },
  ];
  jackPositions.forEach(({ x, m }) => {
    const jack = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.18, 24), m);
    jack.rotation.x = Math.PI / 2;
    jack.position.set(x, -0.72, 1.64);
    unit.add(jack);
  });

  // Status LEDs on right
  const ledMat = new THREE.MeshStandardMaterial({
    color: 0x4ca8ff,
    emissive: 0x3898ff,
    emissiveIntensity: 1.4,
  });
  const statusLed = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), ledMat);
  statusLed.position.set(1.56, -0.22, 1.61);
  unit.add(statusLed);

  // Exposed upper PCB deck
  const pcb = box(3.6, 0.1, 2.55, mat.pcb, 0.02);
  pcb.position.set(0, 0.28, -0.05);
  unit.add(pcb);

  // Heatsink fins
  for (let i = 0; i < 6; i++) {
    const fin = box(0.07, 0.45, 0.78, mat.heatsink, 0.01);
    fin.position.set(-0.65 + i * 0.14, 0.54, -0.58);
    unit.add(fin);
  }

  // Toroidal copper inductors
  [
    { x: -1.18, z: 0.45 },
    { x: 1.12, z: -0.35 },
  ].forEach(({ x, z }) => {
    const toroid = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.09, 16, 36), mat.copper);
    toroid.position.set(x, 0.54, z);
    toroid.rotation.y = Math.PI / 4;
    toroid.castShadow = true;
    unit.add(toroid);
  });

  // Filter capacitors
  [-0.1, 0.28, 0.66].forEach((x) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.46, 24), mat.heatsink);
    cap.position.set(x, 0.55, 0.55);
    cap.castShadow = true;
    unit.add(cap);
  });

  // Translucent acrylic top plate + 4 standoffs
  [
    [-1.65, -1.15],
    [1.65, -1.15],
    [-1.65, 1.05],
    [1.65, 1.05],
  ].forEach(([x, z]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.84, 16), mat.knob);
    post.position.set(x, 0.6, z);
    unit.add(post);
  });

  const acrylicTop = box(3.7, 0.08, 2.6, mat.acrylic, 0.03);
  acrylicTop.position.set(0, 1.02, -0.05);
  unit.add(acrylicTop);

  const state = {
    power: true,
    voltage: 12.0,
    mode: 'PWM',
    rotY: -0.38,
    rotX: 0.1,
    targetRotY: -0.38,
    targetRotX: 0.1,
    dragging: false,
    lastX: 0,
    lastY: 0,
  };

  function drawScreen() {
    sctx.fillStyle = state.power ? '#0b1929' : '#080e16';
    sctx.fillRect(0, 0, 320, 180);
    if (!state.power) {
      sctx.fillStyle = '#3c5166';
      sctx.font = 'bold 20px monospace';
      sctx.fillText('STANDBY // OFF', 68, 98);
      screenTex.needsUpdate = true;
      return;
    }

    const current = (state.voltage * 0.22).toFixed(2);
    const watts = (state.voltage * Number(current)).toFixed(1);

    sctx.fillStyle = '#6eb8ff';
    sctx.font = 'bold 14px monospace';
    sctx.fillText(`CH1 ${state.mode}`, 16, 26);
    sctx.fillStyle = '#4de09d';
    sctx.fillText('ACTIVE', 246, 26);

    sctx.fillStyle = '#eef6ff';
    sctx.font = 'bold 34px monospace';
    sctx.fillText(`${state.voltage.toFixed(1)} V`, 16, 74);

    sctx.fillStyle = '#9ec7ee';
    sctx.font = '18px monospace';
    sctx.fillText(`${current} A  |  ${watts} W`, 16, 108);

    // Mini waveform on OLED
    sctx.strokeStyle = '#53b6ff';
    sctx.lineWidth = 2.5;
    sctx.beginPath();
    for (let x = 16; x <= 304; x += 4) {
      const t = (x - 16) / 288;
      let y = 148;
      if (state.mode === 'DC') y = 146 + Math.sin(t * 18) * 1.5;
      else if (state.mode === 'PWM') y = (Math.floor(t * 6) % 2 === 0) ? 132 : 162;
      else y = 147 + Math.sin(t * 32) * 10 + Math.cos(t * 14) * 5;
      if (x === 16) sctx.moveTo(x, y);
      else sctx.lineTo(x, y);
    }
    sctx.stroke();
    screenTex.needsUpdate = true;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(200, Math.floor(rect.width));
    const h = Math.max(200, Math.floor(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  canvas.addEventListener('pointerdown', (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.targetRotY += dx * 0.01;
    state.targetRotX = Math.max(-0.35, Math.min(0.45, state.targetRotX + dy * 0.008));
  });

  window.addEventListener('pointerup', () => {
    state.dragging = false;
  });

  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') state.targetRotY -= 0.16;
    if (e.key === 'ArrowRight') state.targetRotY += 0.16;
    if (e.key === 'ArrowUp') state.targetRotX = Math.max(-0.35, state.targetRotX - 0.1);
    if (e.key === 'ArrowDown') state.targetRotX = Math.min(0.45, state.targetRotX + 0.1);
  });

  window.addEventListener('resize', resize);
  resize();
  drawScreen();

  let rafId = 0;
  const clock = new THREE.Clock();
  function animate() {
    rafId = requestAnimationFrame(animate);
    const dt = clock.getDelta();
    if (!state.dragging) {
      state.targetRotY += dt * 0.16;
    }
    state.rotY += (state.targetRotY - state.rotY) * 0.12;
    state.rotX += (state.targetRotX - state.rotX) * 0.12;
    root.rotation.y = state.rotY;
    root.rotation.x = state.rotX;
    renderer.render(scene, camera);
  }
  animate();

  return {
    setVoltage(v) {
      state.voltage = v;
      drawScreen();
    },
    setMode(m) {
      state.mode = m;
      drawScreen();
    },
    setPower(on) {
      state.power = on;
      ledMat.emissiveIntensity = on ? 1.4 : 0.05;
      screenMat.emissiveIntensity = on ? 0.85 : 0.1;
      drawScreen();
    },
    resetView() {
      state.targetRotY = -0.38;
      state.targetRotX = 0.1;
    },
    destroy() {
      cancelAnimationFrame(rafId);
      renderer.dispose();
    },
  };
}
