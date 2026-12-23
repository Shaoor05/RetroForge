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
      issue: 'ISSUE 01 // ESP32-C3 BROWNOUT & BURNOUT RESET',
      detail:
        'Excessive transient current draw from the MG90 servos during leg actuation dragged down the supply rail and triggered ESP32-C3 brownout/burnout instability.',
      fix: 'FIX: Attached dual 470µF electrolytic filter capacitors across the VIN rails to absorb servo inrush spikes.',
    },
    {
      issue: 'ISSUE 02 // WI-FI CONNECTION FAILURE',
      detail:
        'Onboard ESP32-C3 Wi-Fi AP failed to initialize or hold a stable link at default transmit power under load.',
      fix: 'FIX: Reduced Wi-Fi TX power (5–8.5 dBm via WiFi.setTxPower), stabilizing AP startup and web control.',
    },
    {
      issue: 'FIRMWARE 03 // STAGGERED SERVO ATTACH & IN-RUSH CONTROL',
      detail:
        'Attaching all 4 MG90 servos simultaneously causes a combined startup current surge. Staggering attach() + HOME homing by 250 ms per leg eliminates boot brownouts.',
      fix: 'LEARNED: Staggered 250 ms servo initialization + 50 Hz hardware PWM timer allocation.',
    },
    {
      issue: 'FIRMWARE 04 // COSINE EASE-IN/OUT & NON-BLOCKING HTTP',
      detail:
        'Implemented 66 Hz cosine gait interpolation (0.5 * (1 - cos(t * PI))) with server.handleClient() inside moveSmooth() so torque ramps gently and STOP commands stay responsive mid-step.',
      fix: 'LEARNED: Cosine trajectory smoothing + 1k/2k divider on 5V HC-SR04 ECHO to protect 3.3V GPIO.',
    },
  ],
  tags: ['ESP32-C3', 'MG90 Servos', 'HC-SR04', '470µF VIN Decoupling', 'Wi-Fi 8 dBm', '3D-Printed Chassis'],
};

const ongoingProjects = [];

const labStack = [
  {
    index: 'STACK // 01',
    title: 'Embedded & Firmware',
    text: 'Bare-metal C/C++, hardware timers, ADC/DMA pipelines, I2C/SPI/UART peripheral bring-up, and deterministic control loops.',
  },
  {
    index: 'STACK // 02',
    title: 'PCB & Power Design',
    text: 'KiCad schematic capture, multi-layer mixed-signal layout, synchronous buck converters, and low-noise linear post-regulation.',
  },
  {
    index: 'STACK // 03',
    title: 'Signal & Bench Test',
    text: '100 MHz Tektronix TBS1102C oscilloscope probing, FFT harmonic analysis, dummy-load thermal soak tests, and logic tracing.',
  },
  {
    index: 'STACK // 04',
    title: 'Telemetry & Tooling',
    text: 'Python data capture, browser-based WebGL/Canvas instrument interfaces, and structured engineering documentation.',
  },
];

document.querySelector('#modern-app').innerHTML = `
  <header class="modern-header">
    <div class="modern-header-inner">
      <a class="modern-brand" href="/index.html" aria-label="RetroForge home">
        <img src="/images/retroforge-logo.png" alt="RetroForge Lab Logo" class="modern-brand-logo" />
        <span class="modern-brand-text">retroforge<small>MODERN WORKS // ${profile.name.toUpperCase()}</small></span>
      </a>

      <nav class="modern-pill-nav" aria-label="Modern Works navigation">
        <a href="#about">About</a>
        <a href="#ongoing">Ongoing</a>
        <a href="#stack">Lab &amp; Stack</a>
        <a href="/index.html">The Notebook</a>
        <a href="/bench.html" class="nav-workbench-cta">
          <span class="nav-cta-dot" aria-hidden="true"></span>
          <span>THE BENCH ↗</span>
        </a>
      </nav>

      <a href="/index.html#contact" class="modern-contact-link">Contact / Collab <span>04</span></a>
      <button type="button" class="modern-menu-toggle" aria-expanded="false" aria-label="Open menu">Menu</button>
    </div>

    <nav class="modern-mobile-nav" aria-label="Mobile navigation">
      <a href="#about">About Modern Works</a>
      <a href="#ongoing">Ongoing Projects</a>
      <a href="#stack">Lab &amp; Stack</a>
      <a href="/index.html">← The Notebook (Main)</a>
      <a href="/bench.html">The Bench Dossier ↗</a>
    </nav>
  </header>

  <main class="modern-shell">
    <section class="modern-hero" id="about" aria-labelledby="modern-hero-title">
      <div>
        <div class="hero-eyebrow-pill">
          <span>⚙</span>
          <span>MODERN PROJECTS &amp; EXPERIMENTAL LAB // ${profile.name.toUpperCase()}</span>
        </div>

        <h1 class="modern-hero-title" id="modern-hero-title">
          Built on the<br />
          <span class="modern-underline-wrap">modern workbench.<svg class="modern-underline-svg" viewBox="0 0 420 18" preserveAspectRatio="none" aria-hidden="true"><path d="M4 11 C80 3, 180 15, 290 7 C345 4, 385 11, 416 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></span>
        </h1>

        <div class="dossier-hero-card">
          <span class="bracket tl" aria-hidden="true"></span>
          <span class="bracket tr" aria-hidden="true"></span>
          <span class="bracket bl" aria-hidden="true"></span>
          <span class="bracket br" aria-hidden="true"></span>

          <div class="dossier-card-meta">
            <span>DOSSIER NO. 04 // MODERN WORKS</span>
            <span>VIIT · EMBEDDED SYSTEMS &amp; ACTIVE BUILDS</span>
          </div>

          <div class="dossier-card-body">
            <p>
              <strong>RetroForge Modern Works</strong> is the active engineering wing of ${profile.name} — dedicated to <strong>ongoing modern hardware prototypes, embedded systems, custom PCBs, and signal telemetry</strong> rather than vintage salvage.
            </p>
            <p>
              Exploring the intersection of physical electronics and intelligent firmware: programmable power controllers, mixed-signal board layouts, FFT instrumentation, and real-time bench telemetry experiments.
            </p>
          </div>

          <div class="dossier-pill-row">
            <span class="dossier-pill">✦ EMBEDDED</span>
            <span class="dossier-pill">⚙ HARDWARE</span>
            <span class="dossier-pill">❖ FIRMWARE</span>
            <span class="dossier-pill">⚡ TELEMETRY</span>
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
        <span>01 / ACTIVE WORKBENCH TRACKS</span>
        <span>ONGOING EMBEDDED, PCB &amp; TELEMETRY BUILDS</span>
      </div>

      <div class="modern-section-head">
        <h2>Ongoing Projects.</h2>
        <p>Current modern hardware, robotics, and firmware builds actively in development at RetroForge — separate from the vintage radio restoration archive.</p>
      </div>

      <article class="featured-project-card">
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

          <div class="debug-log-box">
            <div class="debug-log-header">BENCH LEARNINGS // HARDWARE &amp; RF DEBUG LOG</div>
            ${featuredProject.learnings
              .map(
                (item) => `
              <div class="debug-entry">
                <span class="debug-entry-title">${item.issue}</span>
                <p>${item.detail}</p>
                <span class="debug-fix-badge">${item.fix}</span>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="ongoing-tags">
            ${featuredProject.tags.map((t) => `<span>${t}</span>`).join('')}
          </div>
        </div>
      </article>

      ${
        ongoingProjects.length
          ? `<div class="ongoing-grid">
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

    <section class="modern-section" id="stack" style="border-bottom:0">
      <div class="modern-kicker">
        <span>02 / LAB &amp; STACK</span>
        <span>TOOLS, ECAD &amp; MEASUREMENT WORKFLOW</span>
      </div>

      <div class="modern-section-head">
        <h2>Modern Workbench Stack.</h2>
        <p>The hardware design, firmware, and test instrumentation workflow behind ongoing RetroForge builds.</p>
      </div>

      <div class="stack-grid">
        ${labStack
          .map(
            (item) => `
          <div class="stack-card">
            <span class="stack-index">${item.index}</span>
            <h3>${item.title}</h3>
            <p>${item.text}</p>
          </div>
        `
          )
          .join('')}
      </div>
    </section>
  </main>

  <footer class="modern-footer">
    <a class="modern-footer-brand" href="/index.html">
      <img src="/images/retroforge-logo.png" alt="RetroForge Lab Logo" />
      <span>retroforge</span>
    </a>
    <span>${profile.name.toUpperCase()} // MODERN WORKS &amp; ONGOING LAB</span>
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
