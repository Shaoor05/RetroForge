import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import { profile } from './content.js';
import { createModernController } from './modern-scene.js';
import './modern.css';

document.body.classList.add('modern-body');

const featuredProject = {
  code: 'MOD-01 // ACTIVE BUILD',
  status: 'IN PROGRESS · BENCH VERIFIED',
  title: 'Quadrupedal Walking Robot (ESP32-C3)',
  image: '/images/quadruped-robot-esp32c3.jpg',
  imageAlt: 'Portable Quadrupedal Walking Robot with 3D-printed orange enclosure, HC-SR04 ultrasonic eyes, ESP32-C3 PCB, and dual 470uF filter capacitors',
  summary:
    'A compact 3D-printed quadrupedal walking robot driven by an ESP32-C3 controller, four MG90 micro servos, and a front-mounted HC-SR04 ultrasonic rangefinder for obstacle sensing.',
  specs: [
    { label: 'CONTROLLER', value: 'ESP32-C3 + Ribbon Signal Harness' },
    { label: 'ACTUATORS', value: '4× MG90 Micro Servos (Quadruped)' },
    { label: 'SENSORS', value: 'HC-SR04 Ultrasonic Rangefinder' },
    { label: 'POWER BUFFER', value: 'Dual 470µF Caps on VIN Rails' },
  ],
  learnings: [
    {
      badge: 'FAULT 01 // SERVO BROWNOUT',
      badgeType: 'danger',
      title: 'ESP32-C3 Burnout & Reset Under MG90 Load',
      body: 'Excessive transient current draw from the four MG90 servos during leg actuation pulled down the supply rail, triggering ESP32-C3 brownout resets and burnout risk.',
      outcomeLabel: 'FIX:',
      outcomeText: 'Attached dual 470µF electrolytic filter capacitors across the VIN rails to buffer inrush spikes.',
    },
    {
      badge: 'FIX 02 // WI-FI TX POWER',
      badgeType: 'olive',
      title: 'Wi-Fi Not Working at Default Transmit Power',
      body: 'The onboard ESP32-C3 Wi-Fi AP failed to initialize or hold a stable connection at default TX power when servos were wired.',
      outcomeLabel: 'FIX:',
      outcomeText: 'Switched Wi-Fi TX power to 8 dBm (5–8.5 dBm via WiFi.setTxPower), restoring reliable AP control.',
    },
    {
      badge: 'FIRMWARE 03 // STARTUP SURGE',
      badgeType: 'olive',
      title: 'Staggered Servo Attach to Tame Boot Current',
      body: 'Attaching all four servos at once causes a combined locked-rotor surge. Staggering servo.attach() and homing by 250 ms per leg keeps startup smooth.',
      outcomeLabel: 'LEARNED:',
      outcomeText: '250 ms staggered initialization + dedicated 50 Hz ESP32PWM timers across pins 4–7.',
    },
    {
      badge: 'FIRMWARE 04 // SMOOTH GAIT & GPIO',
      badgeType: 'default',
      title: 'Cosine Easing & 3.3V Ultrasonic Divider',
      body: 'Using 66 Hz cosine ease-in/out interpolation with server.handleClient() inside moveSmooth() reduces torque jerk while keeping STOP commands responsive.',
      outcomeLabel: 'AHA MOMENT:',
      outcomeText: 'Smooth ramps cut mechanical current spikes; 1k + 2k divider protects 3.3V ECHO GPIO from 5V.',
    },
  ],
  tags: ['ESP32-C3', 'MG90 Servos', 'HC-SR04', '470µF VIN Decoupling', 'Wi-Fi 8 dBm', '3D-Printed Chassis'],
};

const ongoingProjects = [];

document.querySelector('#modern-app').innerHTML = `
  <header class="modern-header">
    <div class="modern-header-inner">
      <a class="modern-brand" href="/index.html" aria-label="RetroForge home">
        <img src="/images/retroforge-logo.png" alt="RetroForge Lab Logo" class="modern-brand-logo" />
        <span class="modern-brand-text">retroforge<small>ONGOING PROJECTS // ${profile.name.toUpperCase()}</small></span>
      </a>

      <nav class="modern-pill-nav" aria-label="Projects navigation">
        <a href="#about">Overview</a>
        <a href="#ongoing">Projects</a>
        <a href="#learnings">Learnings</a>
        <a href="/index.html">The Notebook</a>
        <a href="/bench.html" class="nav-workbench-cta">
          <span class="nav-cta-dot" aria-hidden="true"></span>
          <span>THE BENCH ↗</span>
        </a>
      </nav>

      <a href="/index.html#contact" class="modern-contact-link">Contact <span>04</span></a>
      <button type="button" class="modern-menu-toggle" aria-expanded="false" aria-label="Open menu">Menu</button>
    </div>

    <nav class="modern-mobile-nav" aria-label="Mobile navigation">
      <a href="#about">Overview</a>
      <a href="#ongoing">Ongoing Projects</a>
      <a href="#learnings">Bench Learnings</a>
      <a href="/index.html">← The Notebook (Main)</a>
      <a href="/bench.html">The Bench Dossier ↗</a>
    </nav>
  </header>

  <main class="modern-shell">
    <section class="modern-hero" id="about" aria-labelledby="modern-hero-title">
      <div>
        <div class="hero-eyebrow-pill">
          <span>⚙</span>
          <span>ONGOING PROJECTS &amp; BENCH LEARNINGS // ${profile.name.toUpperCase()}</span>
        </div>

        <h1 class="modern-hero-title" id="modern-hero-title">
          Built on the<br />
          <span class="modern-underline-wrap">workbench.<svg class="modern-underline-svg" viewBox="0 0 420 18" preserveAspectRatio="none" aria-hidden="true"><path d="M4 11 C80 3, 180 15, 290 7 C345 4, 385 11, 416 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></span>
        </h1>

        <div class="dossier-hero-card">
          <span class="bracket tl" aria-hidden="true"></span>
          <span class="bracket tr" aria-hidden="true"></span>
          <span class="bracket bl" aria-hidden="true"></span>
          <span class="bracket br" aria-hidden="true"></span>

          <div class="dossier-card-meta">
            <span>DOSSIER NO. 04 // ONGOING PROJECTS</span>
            <span>VIIT · EMBEDDED &amp; HARDWARE BUILDS</span>
          </div>

          <div class="dossier-card-body">
            <p>
              <strong>RetroForge</strong> ongoing builds by ${profile.name} — a simple, open record of <strong>current hardware, robotics, and microcontroller projects</strong> alongside the real faults and fixes learned along the way.
            </p>
            <p>
              Focused on what actually happens on the bench: servo brownouts, power-rail decoupling, Wi-Fi TX tuning, and embedded firmware iteration.
            </p>
          </div>

          <div class="dossier-pill-row">
            <span class="dossier-pill">ESP32-C3</span>
            <span class="dossier-pill">SERVOS &amp; GAIT</span>
            <span class="dossier-pill">POWER RAILS</span>
            <span class="dossier-pill">FIRMWARE</span>
          </div>
        </div>

        <div class="hero-cta-row">
          <a href="#ongoing" class="btn-modern-primary">View Ongoing Projects <span>↓</span></a>
          <a href="/bench.html" class="btn-modern-secondary">Vintage Bench Dossier ↗</a>
        </div>
      </div>

      <div class="stage-column">
        <div class="stage-top-meta">
          <span>FIG. 04 / EMBEDDED MULTI-RAIL POWER CONTROLLER</span>
          <span>EP-01 // EXPERIMENTAL</span>
        </div>
        <div class="stage-sub-meta">ROTATE THE 3D MODEL / MONITOR POWER TELEMETRY</div>

        <div class="stage-canvas-wrap">
          <canvas id="modern-instrument-canvas" tabindex="0" role="img" aria-label="Interactive 3D Multi-Rail Power Controller. Drag or use arrow keys to rotate."></canvas>
        </div>

        <div class="telemetry-console">
          <div class="telemetry-top-row">
            <span class="telemetry-status">
              <span class="telemetry-led" id="telemetry-led"></span>
              <span id="telemetry-status-text">OUTPUT: OPERATIONAL</span>
            </span>
            <button type="button" class="telemetry-power-btn" id="telemetry-power-btn" aria-pressed="true">[ POWER: ACTIVE ]</button>
          </div>

          <div class="telemetry-controls-grid">
            <div class="voltage-slider-group">
              <label for="voltage-slider">
                <span>VOLTAGE REGULATION</span>
                <span class="voltage-readout" id="voltage-readout">12.0 V <small style="font-weight:400;color:#667b90">3.0A Max</small></span>
              </label>
              <input id="voltage-slider" type="range" min="3.3" max="24.0" step="0.1" value="12.0" />
            </div>

            <div class="mode-pills" role="group" aria-label="Output mode">
              <button type="button" class="mode-pill-btn" data-mode="DC">DC</button>
              <button type="button" class="mode-pill-btn active" data-mode="PWM">PWM</button>
              <button type="button" class="mode-pill-btn" data-mode="RIPPLE">RIPPLE</button>
            </div>

            <canvas id="mini-scope-canvas" class="mini-scope-canvas" width="128" height="44" aria-label="Live waveform preview"></canvas>
          </div>

          <div class="telemetry-bottom-row">
            <span>DRAG TO ROTATE / ARROW KEYS</span>
            <button type="button" class="reset-3d-btn" id="reset-3d-btn">[ RESET VIEW ]</button>
          </div>
        </div>
      </div>
    </section>

    <section class="modern-section" id="ongoing">
      <div class="modern-kicker">
        <span>01 / ONGOING PROJECTS</span>
        <span>ACTIVE HARDWARE &amp; FIRMWARE BUILDS</span>
      </div>

      <div class="modern-section-head">
        <h2>Ongoing Projects.</h2>
        <p>Current builds actively in progress at RetroForge — separate from the vintage radio restoration archive.</p>
      </div>

      <div class="featured-project-wrap" id="learnings">
        <article class="featured-project-card" style="margin-bottom:0">
          <div class="featured-project-media">
            <img src="${featuredProject.image}" alt="${featuredProject.imageAlt}" loading="lazy" />
          </div>

          <div class="featured-project-body">
            <div class="ongoing-card-top">
              <span class="ongoing-code">${featuredProject.code}</span>
              <span class="ongoing-status">${featuredProject.status}</span>
            </div>

            <h3>${featuredProject.title}</h3>
            <p>${featuredProject.summary}</p>

            <div class="ongoing-specs">
              ${featuredProject.specs
                .map(
                  (s) => `
                <div class="ongoing-spec-item">
                  <span>${s.label}</span>
                  <strong>${s.value}</strong>
                </div>
              `
                )
                .join('')}
            </div>

            <div class="ongoing-tags">
              ${featuredProject.tags.map((t) => `<span>${t}</span>`).join('')}
            </div>

            <button type="button" class="project-toggle-btn" id="project-toggle-btn" aria-expanded="false">
              <span class="toggle-symbol">＋</span>
              <span class="btn-label">Open Bench Learnings &amp; Debug Palettes</span>
            </button>
          </div>
        </article>

        <div class="project-collapsible-drawer">
          <div class="learning-palettes-head">
            <span class="learning-palettes-kicker">BENCH PALETTES // FAULTS, FIXES &amp; HOW IT CLICKED</span>
            <h3>What Failed &amp; How It Clicked</h3>
          </div>

          <div class="fault-palettes-grid">
            ${featuredProject.learnings
              .map(
                (item) => `
              <div class="fault-palette-card">
                <span class="palette-badge ${item.badgeType === 'danger' ? 'danger' : item.badgeType === 'olive' ? 'olive' : ''}">${item.badge}</span>
                <h5>${item.title}</h5>
                <p>${item.body}</p>
                <div class="palette-outcome">
                  <strong>${item.outcomeLabel}</strong> ${item.outcomeText}
                </div>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="drawer-collapse-row">
            <button type="button" class="btn-collapse-palettes" id="btn-collapse-palettes">▲ Collapse Learnings</button>
          </div>
        </div>
      </div>

      ${
        ongoingProjects.length
          ? `<div class="ongoing-grid" style="margin-top:26px">
        ${ongoingProjects
          .map(
            (proj) => `
          <article class="ongoing-card">
            <div class="ongoing-card-top">
              <span class="ongoing-code">${proj.code}</span>
              <span class="ongoing-status">${proj.status}</span>
            </div>
            <h3>${proj.title}</h3>
            <p>${proj.summary}</p>
            <div class="ongoing-specs">
              ${proj.specs
                .map(
                  (s) => `
                <div class="ongoing-spec-item">
                  <span>${s.label}</span>
                  <strong>${s.value}</strong>
                </div>
              `
                )
                .join('')}
            </div>
            <div class="ongoing-tags">
              ${proj.tags.map((t) => `<span>${t}</span>`).join('')}
            </div>
          </article>
        `
          )
          .join('')}
      </div>`
          : ''
      }
    </section>
  </main>

  <footer class="modern-footer">
    <a class="modern-footer-brand" href="/index.html">
      <img src="/images/retroforge-logo.png" alt="RetroForge Lab Logo" />
      <span>retroforge</span>
    </a>
    <span>${profile.name.toUpperCase()} // ONGOING PROJECTS &amp; BENCH LEARNINGS</span>
    <div class="modern-footer-links">
      <a href="/index.html">The Notebook</a>
      <a href="/bench.html">The Bench (Vintage)</a>
      <a href="/index.html#contact">Contact</a>
    </div>
  </footer>
`;

// Mobile menu toggle
const menuBtn = document.querySelector('.modern-menu-toggle');
const mobileNav = document.querySelector('.modern-mobile-nav');
if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// 3D Controller & Live Telemetry Scope
const canvas3d = document.getElementById('modern-instrument-canvas');
const controller = canvas3d ? createModernController(canvas3d) : null;

const voltageSlider = document.getElementById('voltage-slider');
const voltageReadout = document.getElementById('voltage-readout');
const powerBtn = document.getElementById('telemetry-power-btn');
const ledEl = document.getElementById('telemetry-led');
const statusText = document.getElementById('telemetry-status-text');
const resetBtn = document.getElementById('reset-3d-btn');
const modeButtons = document.querySelectorAll('.mode-pill-btn');
const miniScope = document.getElementById('mini-scope-canvas');
const scopeCtx = miniScope ? miniScope.getContext('2d') : null;

let powerActive = true;
let activeMode = 'PWM';
let activeVoltage = 12.0;
let phase = 0;

if (voltageSlider) {
  voltageSlider.addEventListener('input', (e) => {
    activeVoltage = parseFloat(e.target.value);
    if (voltageReadout) {
      voltageReadout.innerHTML = `${activeVoltage.toFixed(1)} V <small style="font-weight:400;color:#667b90">3.0A Max</small>`;
    }
    if (controller) controller.setVoltage(activeVoltage);
  });
}

if (powerBtn) {
  powerBtn.addEventListener('click', () => {
    powerActive = !powerActive;
    powerBtn.setAttribute('aria-pressed', String(powerActive));
    powerBtn.textContent = powerActive ? '[ POWER: ACTIVE ]' : '[ POWER: STANDBY ]';
    if (ledEl) ledEl.classList.toggle('off', !powerActive);
    if (statusText) statusText.textContent = powerActive ? 'OUTPUT: OPERATIONAL' : 'OUTPUT: STANDBY';
    if (controller) controller.setPower(powerActive);
  });
}

modeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    modeButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeMode = btn.dataset.mode || 'PWM';
    if (controller) controller.setMode(activeMode);
  });
});

if (resetBtn && controller) {
  resetBtn.addEventListener('click', () => controller.resetView());
}

function drawMiniScope() {
  if (scopeCtx && miniScope) {
    const w = miniScope.width;
    const h = miniScope.height;
    scopeCtx.clearRect(0, 0, w, h);

    // Subtle grid
    scopeCtx.strokeStyle = 'rgba(54, 95, 135, 0.14)';
    scopeCtx.lineWidth = 1;
    scopeCtx.beginPath();
    scopeCtx.moveTo(0, h / 2);
    scopeCtx.lineTo(w, h / 2);
    scopeCtx.stroke();

    scopeCtx.strokeStyle = powerActive ? '#2d6ea8' : '#94a6b8';
    scopeCtx.lineWidth = 1.75;
    scopeCtx.beginPath();
    const amp = powerActive ? Math.max(4, Math.min(15, (activeVoltage / 24) * 15)) : 0.5;
    for (let x = 0; x <= w; x += 2) {
      const t = (x / w) * Math.PI * 4 + phase;
      let y = h / 2;
      if (powerActive) {
        if (activeMode === 'DC') {
          y = h / 2 - amp * 0.45 + Math.sin(t * 2) * 1.2;
        } else if (activeMode === 'PWM') {
          const duty = Math.min(0.85, Math.max(0.15, activeVoltage / 26));
          const cyc = ((t / (Math.PI * 2)) % 1 + 1) % 1;
          y = cyc < duty ? h / 2 - amp : h / 2 + amp * 0.7;
        } else {
          y = h / 2 + Math.sin(t * 1.6) * (amp * 0.75) + Math.cos(t * 3.4) * (amp * 0.25);
        }
      }
      if (x === 0) scopeCtx.moveTo(x, y);
      else scopeCtx.lineTo(x, y);
    }
    scopeCtx.stroke();
    phase += 0.06;
  }
  requestAnimationFrame(drawMiniScope);
}
drawMiniScope();

// Collapsible Ongoing Project Drawer
const projectWrap = document.querySelector('.featured-project-wrap');
const projectToggleBtn = document.getElementById('project-toggle-btn');
const collapsePalettesBtn = document.getElementById('btn-collapse-palettes');

function setProjectExpanded(expanded) {
  if (!projectWrap || !projectToggleBtn) return;
  projectWrap.classList.toggle('is-expanded', expanded);
  projectToggleBtn.setAttribute('aria-expanded', String(expanded));
  const label = projectToggleBtn.querySelector('.btn-label');
  const symbol = projectToggleBtn.querySelector('.toggle-symbol');
  if (label) label.textContent = expanded ? 'Hide Bench Learnings & Debug Palettes' : 'Open Bench Learnings & Debug Palettes';
  if (symbol) symbol.textContent = expanded ? '−' : '＋';
}

if (projectToggleBtn && projectWrap) {
  projectToggleBtn.addEventListener('click', () => {
    setProjectExpanded(!projectWrap.classList.contains('is-expanded'));
  });
}

if (collapsePalettesBtn && projectWrap) {
  collapsePalettesBtn.addEventListener('click', () => {
    setProjectExpanded(false);
    projectWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
