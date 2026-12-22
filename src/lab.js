import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import '@fontsource/ibm-plex-mono/700.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import './lab.css';
import { profile } from './content.js';

const diagrams = {
  battery: `
    <svg viewBox="0 0 360 150" fill="none" aria-hidden="true">
      <rect x="14" y="42" width="84" height="66" rx="3" stroke="currentColor" stroke-width="1.4"/>
      <text x="56" y="70" text-anchor="middle" fill="#d48a54" font-family="monospace" font-size="9">4S PACK</text>
      <text x="56" y="86" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="8">LOAD BANK</text>
      <path d="M98 75h42" stroke="#7cc47f" stroke-width="1.4" stroke-dasharray="4 3"/>
      <rect x="140" y="34" width="82" height="82" rx="3" stroke="currentColor" stroke-width="1.4"/>
      <text x="181" y="68" text-anchor="middle" fill="#efeadd" font-family="monospace" font-size="9">ESP32</text>
      <text x="181" y="84" text-anchor="middle" fill="#7cc47f" font-family="monospace" font-size="7.5">SAFETY FSM</text>
      <path d="M222 75h40" stroke="#d48a54" stroke-width="1.4" stroke-dasharray="4 3"/>
      <rect x="262" y="42" width="84" height="66" rx="3" stroke="currentColor" stroke-width="1.4"/>
      <text x="304" y="70" text-anchor="middle" fill="#d48a54" font-family="monospace" font-size="9">RPI 5</text>
      <text x="304" y="86" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="7.5">ML FORECAST</text>
      <text x="180" y="136" text-anchor="middle" fill="#7c866e" font-family="monospace" font-size="7.5">BLOCK OVERVIEW // SCHEMATICS SEALED</text>
    </svg>`,
  wifi: `
    <svg viewBox="0 0 360 150" fill="none" aria-hidden="true">
      <circle cx="96" cy="76" r="14" stroke="#d48a54" stroke-width="1.5"/>
      <path d="M122 50a36 36 0 0 1 0 52M138 34a58 58 0 0 1 0 84" stroke="#7cc47f" stroke-width="1.3" opacity="0.85"/>
      <text x="96" y="80" text-anchor="middle" fill="#efeadd" font-family="monospace" font-size="8">S3</text>
      <rect x="176" y="38" width="160" height="76" rx="3" stroke="currentColor" stroke-width="1.3"/>
      <path d="M188 92h18l8-28 10 38 12-46 10 36 10-16 14 22 10-12 20 6h22" stroke="#7cc47f" stroke-width="1.4"/>
      <text x="256" y="54" text-anchor="middle" fill="#d48a54" font-family="monospace" font-size="8">2.4 GHz FRAME STREAM</text>
      <text x="180" y="136" text-anchor="middle" fill="#7c866e" font-family="monospace" font-size="7.5">DIAGNOSTIC OVERVIEW // FIRMWARE REDACTED</text>
    </svg>`,
  robodog: `
    <svg viewBox="0 0 360 150" fill="none" aria-hidden="true">
      <rect x="108" y="48" width="144" height="32" rx="4" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="236" cy="64" r="5" fill="#7cc47f"/>
      <path d="M126 80l-16 26 14 20M152 80l-12 26 16 20M208 80l14 26-14 20M234 80l16 26-12 20" stroke="#d48a54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="110" cy="106" r="4" fill="#171c14" stroke="#efeadd" stroke-width="1.2"/>
      <circle cx="140" cy="106" r="4" fill="#171c14" stroke="#efeadd" stroke-width="1.2"/>
      <circle cx="222" cy="106" r="4" fill="#171c14" stroke="#efeadd" stroke-width="1.2"/>
      <circle cx="250" cy="106" r="4" fill="#171c14" stroke="#efeadd" stroke-width="1.2"/>
      <text x="180" y="34" text-anchor="middle" fill="#d48a54" font-family="monospace" font-size="8.5">QUADRUPED KINEMATICS // MULTI-DOF</text>
      <text x="180" y="142" text-anchor="middle" fill="#7c866e" font-family="monospace" font-size="7.5">MECHANICAL &amp; CONTROL INTERNALS WITHHELD</text>
    </svg>`,
};

const modernProjects = [
  {
    id: 'smart-battery',
    code: 'LAB-01',
    category: 'embedded',
    domain: 'EMBEDDED SYSTEMS · EDGE ML · POWER',
    title: 'Smart Battery Characterisation & Load Response Prediction',
    status: 'PRIVATE R&D',
    statusType: 'sealed',
    summary:
      'Dual-layer hardware and edge-compute platform built to test Li-ion packs under controlled multi-mode loads and forecast dynamic voltage and thermal response in real time.',
    visualType: 'diagram',
    diagramKey: 'battery',
    stamp: 'HIGH-LEVEL BRIEF',
    specs: [
      { k: 'Architecture', v: 'Real-time MCU + Edge Linux' },
      { k: 'Safety Layer', v: 'Autonomous HW interlocks' },
      { k: 'Schematics / Code', v: 'RESTRICTED', redacted: true },
    ],
    tags: ['ESP32', 'Raspberry Pi 5', 'ML Forecasting', 'Power Electronics'],
    highlights: [
      'Separates safety-critical real-time load control from edge inference and live telemetry UI.',
      'Validates predictive modeling against physics-based baselines without data leakage across test runs.',
      'Full circuit schematics, resistor math, firmware, and repository access are intentionally kept private.',
    ],
  },
  {
    id: 'wifi-s3',
    code: 'LAB-02',
    domain: 'WIRELESS RF · DIAGNOSTICS · EMBEDDED',
    category: 'embedded',
    title: 'Wi-Fi Packet Analyzer (ESP32-S3)',
    status: 'RESEARCH ONLY',
    statusType: 'sealed',
    summary:
      'Compact wireless diagnostic instrument powered by the ESP32-S3 for authorized network inspection, channel activity observation, and real-time packet behavior analysis.',
    visualType: 'diagram',
    diagramKey: 'wifi',
    stamp: 'DISCLOSURE LIMITED',
    specs: [
      { k: 'Platform', v: 'ESP32-S3 (2.4 GHz RF)' },
      { k: 'Focus', v: 'Authorized Lab Diagnostics' },
      { k: 'Firmware / Logic', v: 'WITHHELD', redacted: true },
    ],
    tags: ['ESP32-S3', 'Wi-Fi RF', 'Packet Inspection', 'Diagnostics'],
    highlights: [
      'Designed strictly for educational protocol debugging and bench-level wireless diagnostics.',
      'Explores low-overhead frame parsing and live telemetry presentation on constrained hardware.',
      'Implementation details and firmware source are not publicly disclosed.',
    ],
  },
  {
    id: 'robo-dog',
    code: 'LAB-03',
    category: 'robotics',
    domain: 'ROBOTICS · KINEMATICS · EMBEDDED CONTROL',
    title: 'Quadruped Robotics Platform (Robo Dog)',
    status: 'ACTIVE BUILD',
    statusType: 'active',
    summary:
      'Ongoing multi-DOF quadruped build exploring leg kinematics, coordinated gait timing, actuator control, power distribution, and onboard sensor integration.',
    visualType: 'diagram',
    diagramKey: 'robodog',
    stamp: 'WORK IN PROGRESS',
    specs: [
      { k: 'Architecture', v: 'Multi-DOF Quadruped' },
      { k: 'Stage', v: 'Integration & Tuning' },
      { k: 'CAD / Control', v: 'INTERNAL ONLY', redacted: true },
    ],
    tags: ['Robotics', 'Gait Control', 'Power Bus', 'Embedded Systems'],
    highlights: [
      'Focuses on reliable mechanical linkage geometry, power stability under simultaneous servo loads, and smooth motion sequencing.',
      'Built iteratively with bench validation before untethered testing.',
      'Wiring maps, CAD assemblies, and control tuning parameters remain private.',
    ],
  },
  {
    id: 'bytevision-finishing',
    code: 'LAB-04',
    category: 'fabrication',
    domain: 'BYTEVISION · 3D MODELLING & SURFACE FINISHING',
    title: 'ByteVision — 3D Modelling & Enclosure Finishing',
    status: 'NDA / PROPRIETARY',
    statusType: 'sealed',
    summary:
      'Mechanical prototyping and finishing workflow for ByteVision hardware — spanning CAD/3D enclosure modelling, bracket preparation, sanding, priming, and protective spray coating.',
    visualType: 'photo',
    image: '/images/shaoor-spray-painting-chassis.jpg',
    imageAlt: 'Shaoor Ahmad wearing respirator and protective gloves while spray-coating hardware brackets',
    stamp: 'COATING & PPE LOG',
    specs: [
      { k: 'Scope', v: '3D CAD + Surface Finishing' },
      { k: 'Workflow', v: 'Prep → Prime → Coat (PPE)' },
      { k: 'ByteVision Files', v: 'PROPRIETARY', redacted: true },
    ],
    tags: ['ByteVision', '3D Modelling', 'Enclosure Design', 'Spray Finishing'],
    highlights: [
      'Pairs dimensional 3D CAD modelling with real-world mechanical prep and durable surface coatings.',
      'Performed with proper respirator and glove safety workflow on dedicated bench drop sheets.',
      'Client/product geometry, CAD files, and internal specifications are confidential.',
    ],
  },
];

let activeFilter = 'all';

function renderCard(p) {
  return `
    <article class="lab-card" data-category="${p.category}" data-id="${p.id}">
      <div class="lab-card-top">
        <span class="lab-card-id">${p.code} // R&amp;D INDEX</span>
        <span class="lab-status-badge ${p.statusType}">
          <span class="lab-live-dot" style="${p.statusType === 'sealed' ? 'background:#d48a54;box-shadow:0 0 0 4px rgba(212,138,84,.16);animation:none' : ''}"></span>
          ${p.status}
        </span>
      </div>

      <div class="lab-visual">
        ${
          p.visualType === 'photo'
            ? `<img src="${p.image}" alt="${p.imageAlt}" loading="lazy" />`
            : `<div class="lab-schematic">${diagrams[p.diagramKey]}</div>`
        }
        <span class="lab-visual-stamp">${p.stamp}</span>
      </div>

      <div class="lab-card-body">
        <span class="lab-card-domain">${p.domain}</span>
        <h2>${p.title}</h2>
        <p class="lab-card-summary">${p.summary}</p>

        <div class="lab-redacted-box">
          ${p.specs
            .map(
              (s) => `
              <div class="lab-redacted-row">
                <span class="k">${s.k}</span>
                <span class="v">${s.redacted ? `<span class="redacted-pill">${s.v}</span>` : s.v}</span>
              </div>`
            )
            .join('')}
        </div>

        <div class="lab-tags">
          ${p.tags.map((t) => `<span>${t}</span>`).join('')}
        </div>

        <div class="lab-brief-panel" aria-hidden="true">
          <strong>High-Level Scope:</strong>
          <ul>
            ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>

        <div class="lab-card-actions">
          <button class="lab-btn toggle-brief-btn" type="button" aria-expanded="false">
            View Brief Scope ↓
          </button>
          <a
            class="lab-btn lab-btn-copper"
            href="mailto:${profile.email}?subject=${encodeURIComponent(`Private Brief Request — ${p.title}`)}"
          >
            Request Private Walkthrough ↗
          </a>
        </div>
      </div>
    </article>
  `;
}

document.querySelector('#lab-app').innerHTML = `
  <header class="lab-header">
    <div class="lab-header-inner">
      <a class="lab-brand" href="/lab.html" aria-label="RetroForge Modern Lab">
        <img src="/images/retroforge-logo.png" alt="RetroForge Logo" />
        <span>retroforge<small>Modern Lab // Active R&amp;D</small></span>
      </a>
      <nav class="lab-nav" aria-label="Lab navigation">
        <a href="/" class="lab-nav-link">← Vintage Notebook</a>
        <a href="/bench.html" class="lab-nav-link">The Bench ↗</a>
        <a href="mailto:${profile.email}?subject=${encodeURIComponent('Modern Lab Inquiry — RetroForge')}" class="lab-nav-link primary">Inquire</a>
      </nav>
    </div>
  </header>

  <main class="lab-shell">
    <section class="lab-hero">
      <div class="lab-kicker">
        <span class="lab-live-dot" aria-hidden="true"></span>
        <span>NIGHT BENCH // MODERN R&amp;D INDEX</span>
      </div>
      <h1>Modern builds, <em>kept brief.</em></h1>
      <p class="lab-hero-lead">
        The contemporary counterpart to RetroForge’s vintage archive — covering embedded systems, wireless RF diagnostics, quadruped robotics, and 3D enclosure fabrication.
      </p>
      <div class="lab-nda-bar" role="note">
        <span class="lab-nda-icon">RESTRICTED</span>
        <p>
          <strong>Intentional Non-Disclosure:</strong> Schematics, firmware, CAD assemblies, source repositories, and proprietary ByteVision details are withheld from public view. High-level engineering briefs are shown here — recruiters and collaborators can request a private walkthrough directly.
        </p>
      </div>
    </section>

    <div class="lab-toolbar">
      <div class="lab-filter-group" role="tablist" aria-label="Filter modern projects">
        <button class="lab-filter-btn active" data-filter="all" type="button">All Builds (04)</button>
        <button class="lab-filter-btn" data-filter="embedded" type="button">Embedded &amp; RF</button>
        <button class="lab-filter-btn" data-filter="robotics" type="button">Robotics</button>
        <button class="lab-filter-btn" data-filter="fabrication" type="button">ByteVision · 3D &amp; Coat</button>
      </div>
      <span class="lab-count" id="lab-count">SHOWING 04 / 04 SEALED BRIEFS</span>
    </div>

    <section class="lab-grid" id="lab-grid" aria-label="Modern R&D project briefs">
      ${modernProjects.map(renderCard).join('')}
    </section>

    <footer class="lab-footer">
      <span>RETROFORGE MODERN LAB // ${profile.name.toUpperCase()}</span>
      <span>
        <a href="/">Main Archive</a> ·
        <a href="/bench.html">The Bench</a> ·
        <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </span>
    </footer>
  </main>
`;

const grid = document.querySelector('#lab-grid');
const countLabel = document.querySelector('#lab-count');

function bindCardToggles() {
  grid.querySelectorAll('.toggle-brief-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.lab-card');
      const panel = card.querySelector('.lab-brief-panel');
      const expanded = card.classList.toggle('expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      panel.setAttribute('aria-hidden', String(!expanded));
      btn.textContent = expanded ? 'Hide Brief Scope ↑' : 'View Brief Scope ↓';
    });
  });
}

bindCardToggles();

document.querySelectorAll('.lab-filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll('.lab-filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
    const filtered =
      activeFilter === 'all' ? modernProjects : modernProjects.filter((p) => p.category === activeFilter);
    grid.innerHTML = filtered.map(renderCard).join('');
    countLabel.textContent = `SHOWING ${String(filtered.length).padStart(2, '0')} / ${String(modernProjects.length).padStart(2, '0')} SEALED BRIEFS`;
    bindCardToggles();
  });
});
