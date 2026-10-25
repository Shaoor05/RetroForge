import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import { profile } from './content.js';
import './style.css';
import './edition.css';
import './responsive.css';
import './bench.css';

document.querySelector('#bench-app').innerHTML = `
  <header class="site-header bench-header">
    <a class="brand" href="/index.html" aria-label="RetroForge home">
      <span class="brand-monogram">RF</span>
      <span>retroforge<small>THE BENCH DOSSIER // SHAOOR AHMAD</small></span>
    </a>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a href="/index.html">← The Notebook</a>
      <a href="#power-setup">Power & Tools</a>
      <a href="#why-radios">Why Vintage Radios</a>
      <a href="#mw-sw">What is MW & SW</a>
      <a href="#bench-radios">Radio Dossiers</a>
    </nav>
    <a href="/index.html#contact" class="nav-contact">Contact <span>05</span></a>
  </header>

  <main>
    <!-- Bench Hero -->
    <section class="bench-hero section-shell" id="top">
      <div class="bench-hero-tag">
        <span class="dot"></span>
        <span>RETROFORGE BENCH RECORD // REV. 04</span>
        <span>·</span>
        <span>PUNE / MUMBAI</span>
      </div>

      <h1>The Workbench.</h1>
      <p class="bench-hero-lead">
        What sits on the bench, how it is powered, and why vintage superheterodynes matter. 
        Here is the hardware setup: a salvaged and repaired car cassette battery eliminator acting as the primary 19V DC power rail, LM2596 buck regulation, why vintage analog radios are worth rescuing, the atmospheric physics of Medium Wave and Short Wave, and active radio teardown dossiers.
      </p>

      <div class="bench-nav-strip">
        <a href="#power-setup" class="bench-nav-pill"><span>01</span> Power & LM2596 Buck</a>
        <a href="#why-radios" class="bench-nav-pill"><span>02</span> Why Vintage Radios?</a>
        <a href="#mw-sw" class="bench-nav-pill"><span>03</span> What is MW & SW?</a>
        <a href="#murphy-dossier" class="bench-nav-pill"><span>04</span> Murphy Mini Master 4</a>
        <a href="#philips-dossier" class="bench-nav-pill"><span>05</span> Philips 15A313L</a>
        <a href="/index.html" class="bench-nav-pill" style="border-color:#8e9c74;background:#566442;color:#f7f4e6">← Return to Main Notebook</a>
      </div>
    </section>

    <!-- 01: Power Supply & Instrumentation -->
    <section class="section-shell chapter" id="power-setup" style="padding-top:60px;padding-bottom:70px">
      <div class="section-kicker">
        <span>01 / BENCH POWER & APPARATUS</span>
        <span>SALVAGED 19V UNIT + LM2596 REGULATION</span>
      </div>

      <div class="power-schematic-card">
        <span class="eyebrow" style="color:#778561">PRIMARY POWER ARCHITECTURE // SCRAP RECONSTRUCTION</span>
        <h2 style="font-size:38px;margin-top:6px;margin-bottom:12px;color:#39412e">
          From Junk to Regulated Bench Power
        </h2>
        <p style="font-size:13px;max-width:740px;line-height:1.9;color:#5a624d">
          Commercial bench power supplies are expensive and often unnecessarily complex for vintage battery-operated radios. 
          At RetroForge, the core power rail comes from a <strong>car cassette battery eliminator rescued from a junk pile</strong>. 
          The unit had broken traces and dried decoupling caps, but once repaired and rebuilt, it produces an impeccably clean, stable <strong>19.0V DC rail</strong>. To feed delicate Germanium transistor stages without blowing them, an <strong>LM2596 DC-DC step-down buck converter</strong> steps the 19V rail down with precision multiturn trim adjustment.
        </p>

        <div class="power-flow-grid">
          <div class="power-stage-box">
            <div>
              <span class="stage-num">STAGE 01 // SALVAGED MAINS PSU</span>
              <h3>19V Car Cassette Eliminator</h3>
              <p>
                Rescued from scrap. Repaired broken PCB traces, reflowed oxidized joints, and renewed filter electrolytics. Delivers a rigid 19.0V DC output under load.
              </p>
            </div>
            <div class="power-stage-specs">
              <strong>INPUT:</strong> 230V AC Mains Step-Down<br/>
              <strong>OUTPUT:</strong> 19.0V DC (Tested Stable)<br/>
              <strong>DUTY:</strong> Primary Bench Rail
            </div>
          </div>

          <div class="power-stage-box">
            <div>
              <span class="stage-num">STAGE 02 // VOLTAGE REGULATION</span>
              <h3>LM2596 Step-Down Buck</h3>
              <p>
                High-efficiency switching buck module wired to a precision 10-turn cermet potentiometer. Steps 19V down to exact test voltages without thermal dissipation waste.
              </p>
            </div>
            <div class="power-stage-specs">
              <strong>INPUT:</strong> 19.0V DC Rail<br/>
              <strong>OUTPUT:</strong> 1.25V – 18V Variable<br/>
              <strong>TARGETS:</strong> 6.0V (Murphy), 9.0V (Philips)
            </div>
          </div>

          <div class="power-stage-box">
            <div>
              <span class="stage-num">STAGE 03 // BENCH BENCHMARKS</span>
              <h3>Diagnostic Gear</h3>
              <p>
                Equipped with Hakko-compatible temperature-controlled soldering, high-purity copper desoldering wick, digital multimeter, 455 kHz RF signal injector, and 99% IPA.
              </p>
            </div>
            <div class="power-stage-specs">
              <strong>DESOLDERING:</strong> Copper Braid + Rosin Flux<br/>
              <strong>SAFETY:</strong> Fume Extraction<br/>
              <strong>CLEANER:</strong> 99% Isopropyl Alcohol
            </div>
          </div>
        </div>

        <!-- Image Placeholder Box -->
        <div class="image-placeholder-card">
          <svg class="blueprint-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="2 2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
          <h4>Bench Photo Documentation Coming Soon</h4>
          <p>
            Photographs of the repaired 19V car cassette battery eliminator power supply, LM2596 step-down buck module, and test harness will be documented here once workbench lighting and photography are finalized.
          </p>
        </div>
      </div>
    </section>

    <!-- 02: Why Vintage Radios? -->
    <section class="section-shell chapter" id="why-radios" style="padding-top:60px;padding-bottom:70px;background:#ece8d8;border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
      <div class="section-kicker">
        <span>02 / PHILOSOPHY & CRAFT</span>
        <span>WHY RESTORE VINTAGE RADIOS?</span>
      </div>

      <div class="section-heading" style="padding-bottom:10px">
        <h2 style="font-size:clamp(42px,5.5vw,72px);color:#373f2c">
          Why Vintage Radios?
        </h2>
        <p class="section-aside" style="max-width:320px">
          Before silicon black boxes, circuits were physical architecture.
        </p>
      </div>

      <div class="why-radios-grid">
        <div class="why-radio-card">
          <span class="badge">01 // SUPERHETERODYNE ARCHITECTURE</span>
          <h3>An Analog Mathematical Marvel</h3>
          <p>
            The superheterodyne circuit — invented by Edwin Armstrong in 1918 — is one of the most brilliant engineering achievements in human history. Instead of attempting to amplify a raw, fluctuating radio frequency directly across an entire band, the superhet mixes the incoming RF signal with an internally generated local oscillator (LO) frequency inside a mixer stage.
          </p>
          <p style="margin-top:10px">
            The mathematical product of these two frequencies always produces a constant Intermediate Frequency (IF) — classically <strong>455 kHz</strong> for AM. All tuning selectivity, amplification, and filtering are perfected at this single fixed frequency, making the receiver extraordinarily sensitive and sharp.
          </p>
        </div>

        <div class="why-radio-card">
          <span class="badge">02 // COMPONENT-LEVEL VISIBILITY</span>
          <h3>Before the Silicon Black Box</h3>
          <p>
            Modern electronics are hermetically sealed silicon dies containing hundreds of millions of transistors that cannot be probed, repaired, or understood with physical senses. If a modern phone breaks, you throw away the logic board.
          </p>
          <p style="margin-top:10px">
            In a 1968 Murphy or a 1982 Philips, every single stage is laid out bare on phenolic paper PCB: individual discrete Germanium transistors (OC, AC, AF series), ferrite loopstick rods, multi-gang air capacitors, and hand-tuned transformer cans. You can place an oscilloscope probe on the base of a transistor and physically observe a radio wave being modulated into sound.
          </p>
        </div>

        <div class="why-radio-card">
          <span class="badge">03 // TRUE REPAIRABILITY & LONGEVITY</span>
          <h3>Built to Outlive Their Creators</h3>
          <p>
            Vintage electronics were not engineered for planned obsolescence. They were designed with screw-down chassis, discrete through-hole solder lugs, and serviceable switches. When a 50-year-old radio fails, it is almost never because the radio is "dead" — it is usually a single dried electrolytic capacitor, a cracked solder trace, or carbon deposits on the volume wiper.
          </p>
          <p style="margin-top:10px">
            Replacing those passive components returns the set to its original 1960s sensitivity. Fixing them is an honest dialogue with physics: once recapped and aligned, they will run for another half-century.
          </p>
        </div>

        <div class="why-radio-card">
          <span class="badge">04 // ACOUSTIC WARMTH & TACTILITY</span>
          <h3>Real Cabinets & Weighted Flywheels</h3>
          <p>
            Modern speakers rely on digital signal processing (DSP) to force tiny plastic capsules to sound artificially loud. Vintage radios, by contrast, use heavy 3-Ohm or 4-Ohm tropic-proof Alnico permanent-magnet drivers mounted inside solid wooden or thick Bakelite enclosures.
          </p>
          <p style="margin-top:10px">
            The sound has depth, resonance, and body. Furthermore, turning a weighted flywheel tuning knob with a braided dial cord and watching a pointer glide across a calibrated glass scale provides a tactile connection to the electromagnetic spectrum that no touchscreen will ever replicate.
          </p>
        </div>
      </div>
    </section>

    <!-- 03: What is MW and SW? -->
    <section class="section-shell chapter" id="mw-sw" style="padding-top:60px;padding-bottom:70px">
      <div class="section-kicker">
        <span>03 / ELECTROMAGNETIC PHYSICS</span>
        <span>WHAT IS MEDIUM WAVE (MW) & SHORT WAVE (SW)?</span>
      </div>

      <div class="section-heading" style="padding-bottom:10px">
        <h2 style="font-size:clamp(42px,5.5vw,72px);color:#373f2c">
          The Physics of MW & SW.
        </h2>
        <p class="section-aside" style="max-width:320px">
          How radio waves travel through soil, sky, and the upper atmosphere.
        </p>
      </div>

      <div class="spectrum-container">
        <!-- Medium Wave -->
        <div class="spectrum-card">
          <div class="spectrum-header">
            <span class="spectrum-tag">BAND 01 // LOCAL & REGIONAL GROUNDWAVE</span>
            <h3>Medium Wave (MW)</h3>
          </div>

          <div class="spectrum-metrics">
            <div class="metric-item">
              <span>FREQUENCY SPECTRUM</span>
              <strong>530 kHz – 1605 kHz</strong>
            </div>
            <div class="metric-item">
              <span>WAVELENGTH (λ)</span>
              <strong>550m – 187m</strong>
            </div>
          </div>

          <div class="spectrum-body">
            <p>
              <strong>What it is:</strong> Medium Wave is the traditional home of AM (Amplitude Modulation) commercial and domestic broadcasting. In countries like India, the UK, and Europe, MW has historically been the primary vehicle for public news, regional commentary, and local music.
            </p>
            <p>
              <strong>Propagation Physics:</strong> During daylight hours, MW signals propagate primarily as <em>groundwaves</em> — radio waves that cling to the curvature of the earth's surface. High absorption in the sun-ionized D-layer of the ionosphere prevents daytime skywave bounce, limiting range to 50–150 miles.
            </p>
            <p>
              <strong>Nighttime Transformation:</strong> When the sun sets, the D-layer rapidly recombines and dissipates. MW signals are suddenly able to travel upward and refract off the higher E and F layers of the ionosphere, bouncing back to earth hundreds or thousands of miles away. This produces the enchanting experience of late-night AM DXing: tuning past faint distant city stations, hearing slow carrier fading (QSB), and enjoying warm atmospheric static.
            </p>
            <p>
              <strong>The Aerial:</strong> Receivers capture MW using an internal <strong>ferrite rod antenna</strong> (loopstick). This wound coil interacts with the <em>magnetic</em> component of the electromagnetic wave, giving the radio directional nulling properties — rotating the radio physically tunes out interference.
            </p>
          </div>

          <div class="spectrum-footer-note">
            RETROFORGE BENCH NOTE: The Murphy Mini Master 4 features a dedicated 200–550m Medium Wave dial with high-Q ferrite rod aerial.
          </div>
        </div>

        <!-- Short Wave -->
        <div class="spectrum-card">
          <div class="spectrum-header">
            <span class="spectrum-tag">BAND 02 // GLOBAL SKYWAVE IONOSPHERIC SKIP</span>
            <h3>Short Wave (SW)</h3>
          </div>

          <div class="spectrum-metrics">
            <div class="metric-item">
              <span>FREQUENCY SPECTRUM</span>
              <strong>3.0 MHz – 30.0 MHz</strong>
            </div>
            <div class="metric-item">
              <span>WAVELENGTH (λ)</span>
              <strong>100m – 10m</strong>
            </div>
          </div>

          <div class="spectrum-body">
            <p>
              <strong>What it is:</strong> Short Wave encompasses the high-frequency spectrum capable of global, trans-oceanic broadcast without satellites, cables, or internet. Used by international stations (BBC World Service, All India Radio, Radio France Internationale, Voice of America) and amateur radio operators.
            </p>
            <p>
              <strong>Propagation Physics:</strong> SW does not depend on groundwave propagation. Instead, high-frequency electromagnetic waves shoot skyward into the ionosphere. In the F1 and F2 layers (150 to 400 km altitude), intense solar radiation creates dense free-electron clouds that act as a colossal natural mirror, refracting the radio waves back downward.
            </p>
            <p>
              <strong>Skip Zones & Multi-Hop:</strong> A single "hop" can bridge 2,000 to 4,000 km. The signal strikes the earth or ocean, reflects back up to the ionosphere, and bounces again. Through multiple hops, a 100-watt transmitter in London or Tashkent can be received on a portable radio in Pune or Mumbai.
            </p>
            <p>
              <strong>The Tuning Experience:</strong> Short Wave is an organic, living medium. You hear the Doppler shift of fading signals, eerie heterodyne whistle tones, Morse code (CW) chirps, time standard station ticks (WWV), and foreign languages fading in and out through atmospheric storm fronts.
            </p>
          </div>

          <div class="spectrum-footer-note">
            RETROFORGE BENCH NOTE: Short Wave reception requires a telescopic whip or external copper long-wire antenna tapped into the RF input coil.
          </div>
        </div>
      </div>
    </section>

    <!-- 04: The Radios on the Bench Dossiers -->
    <section class="section-shell chapter" id="bench-radios" style="padding-top:60px;padding-bottom:80px">
      <div class="section-kicker">
        <span>04 / APPARATUS DOSSIERS</span>
        <span>BENCH STATUS & DIAGNOSTICS</span>
      </div>

      <div class="section-heading" style="padding-bottom:10px">
        <h2 style="font-size:clamp(42px,5.5vw,72px);color:#373f2c">
          Radios on the Bench.
        </h2>
        <p class="section-aside" style="max-width:320px">
          Diagnostic logs, failure modes, and restoration status.
        </p>
      </div>

      <div class="radio-dossier-list">
        <!-- 01: Murphy Mini Master 4 -->
        <article class="radio-dossier-card" id="murphy-dossier">
          <div class="dossier-photos">
            <figure class="dossier-photo-plate">
              <img src="/images/murphy-mini-master-4-front.jpg" alt="Murphy Mini Master 4 Front Dial" loading="lazy" />
              <figcaption>PLATE 01: Murphy Mini Master 4 front tuning glass (MW 200–550m & SW 16–60m) inside original leather case.</figcaption>
            </figure>
            <figure class="dossier-photo-plate">
              <img src="/images/murphy-sinus-internal-chassis.jpg" alt="Murphy Sinus Internal Chassis" loading="lazy" />
              <figcaption>PLATE 02: Sinus chassis teardown showing 3Ω Alnico speaker, ferrite loopstick aerial, shielded IF cans, and Germanium transistors.</figcaption>
            </figure>
          </div>

          <div class="dossier-info">
            <span class="eyebrow">APPARATUS 01 // 1968 GERMANIUM SUPERHET</span>
            <h2>Murphy Mini Master 4</h2>
            <p style="font-size:13px;line-height:1.85;color:#5a634e">
              A classic late-1960s Indian transistor portable manufactured under licence from Murphy Radio UK. Features a discrete Germanium transistor complement, air-spaced tuning capacitor, and the famous high-efficiency Sinus driver.
            </p>

            <div class="dossier-status-alert">
              <strong>BENCH STATUS & DIAGNOSTIC FINDINGS:</strong>
              The power supply section tests clean and stable on the bench (delivering solid 6.0V DC with zero rail sag). However, the chassis exhibits <em>filtering problems</em>: degraded electrolytic decoupling capacitors are causing DC bias drift across the intermediate frequency stages, introducing background hum and killing the local oscillator on SW. Currently systematically checking and recapping filter electrolytic stages.
            </div>

            <table class="dossier-specs-table">
              <tr>
                <td>CHASSIS</td>
                <td>Murphy India Sinus Transistor Superheterodyne</td>
              </tr>
              <tr>
                <td>BANDS</td>
                <td>Medium Wave (MW 200–550m) & Short Wave (SW 16–60m)</td>
              </tr>
              <tr>
                <td>POWER SUPPLY</td>
                <td>Tested Good & Stable (6.0V DC rail)</td>
              </tr>
              <tr>
                <td>FILTERING STATUS</td>
                <td>Filtering problems diagnosed; replacing degraded decoupling electrolytics</td>
              </tr>
              <tr>
                <td>LOUDSPEAKER</td>
                <td>Murphy India Sinus 3-Ohm Tropic Proof Alnico Driver</td>
              </tr>
              <tr>
                <td>IF FREQUENCY</td>
                <td>455 kHz Intermediate Frequency Transformer Cans</td>
              </tr>
              <tr>
                <td>AERIAL SYSTEM</td>
                <td>Internal High-Q Ferrite Rod (MW) + External Wire Tap (SW)</td>
              </tr>
            </table>

            <ul class="dossier-notes-list">
              <li>Power supply section confirmed healthy under resistive bench load.</li>
              <li>Cleaning the air-dielectric tuning gang plates with contact cleaner and compressed air.</li>
              <li>Peaking the 455 kHz IF transformers with RF signal generator once filtering caps are renewed.</li>
            </ul>
          </div>
        </article>

        <!-- 02: Philips 15A313L -->
        <article class="radio-dossier-card" id="philips-dossier">
          <div class="dossier-photos">
            <figure class="dossier-photo-plate">
              <img src="/images/philips-radio-teardown-open.jpg" alt="Philips 15A313L Teardown Open" loading="lazy" />
              <figcaption>PLATE 03: Philips 15A313L split clamshell teardown showing rear mains transformer, battery bay, and front PCB assembly.</figcaption>
            </figure>
            <figure class="dossier-photo-plate">
              <img src="/images/philips-radio-rf-pcb-detail.jpg" alt="Philips 15A313L PCB Detail" loading="lazy" />
              <figcaption>PLATE 04: Detailed view of Philips 15A313L PCB showing ferrite rod aerial, local oscillator coils, ceramic filter, and audio daughterboard.</figcaption>
            </figure>
          </div>

          <div class="dossier-info">
            <span class="eyebrow">APPARATUS 02 // 1982 PORTABLE SUPERHET</span>
            <h2>Philips 15A313L Multi-Band</h2>
            <p style="font-size:13px;line-height:1.85;color:#5a634e">
              The <strong>Philips 15A313L</strong> is an early-1980s dual-power portable superhet receiver featuring an integrated 230V AC mains step-down transformer and internal DC battery bay, with an auxiliary IC daughterboard and multi-band RF front-end.
            </p>

            <div class="dossier-status-alert">
              <strong>BENCH STATUS & REPAIRED FAULTS:</strong>
              Arrived dead on AC mains. The clamshell hinge had fatigued and severed the secondary leads from the rear power transformer. When run on battery, the set suffered violent "motorboating" audio oscillation. Both faults have been resolved: the hinge harness was resoldered and heat-shrunk with a stress-relief loop, and the open-circuit audio feedback capacitor was replaced to stabilize the rail.
            </div>

            <table class="dossier-specs-table">
              <tr>
                <td>MODEL</td>
                <td>Philips 15A313L Multi-Band Receiver</td>
              </tr>
              <tr>
                <td>CHASSIS</td>
                <td>Philips Dual-Power Portable Superheterodyne</td>
              </tr>
              <tr>
                <td>POWER SUPPLY</td>
                <td>Internal 230V AC Mains Step-Down Transformer + DC Battery Bay</td>
              </tr>
              <tr>
                <td>REPAIR SUMMARY</td>
                <td>Resoldered fractured hinge transformer leads; replaced motorboating bypass cap</td>
              </tr>
              <tr>
                <td>CIRCUITRY</td>
                <td>Discrete RF Front-End + Monolithic Audio/IF IC Sub-Board</td>
              </tr>
              <tr>
                <td>LOUDSPEAKER</td>
                <td>Permanent Magnet Dynamic 4-Ohm Loudspeaker</td>
              </tr>
              <tr>
                <td>AERIAL</td>
                <td>Ferrite Loopstick (MW) + Telescopic Rod (SW/FM)</td>
              </tr>
            </table>

            <ul class="dossier-notes-list">
              <li>Harness between clamshell halves reinforced with flexible stranded wire to prevent future fatigue.</li>
              <li>Rebuilt feedback decoupling loop to permanently eliminate rail motorboating oscillation.</li>
              <li>Aligned multi-band RF coils across MW and SW bands for sharp station selectivity.</li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  </main>

  <footer class="site-footer" style="padding:40px 72px 30px;background:#eeeadb">
    <a class="footer-brand" href="/index.html">retroforge</a>
    <span>SHAOOR AHMAD // ELECTRONICS & RADIO RESTORATION</span>
    <a class="back-top" href="#top">BACK TO TOP</a>
    <div class="demo-notice">
      RetroForge Bench Record · Fourth-Year B.Tech Electronics & Telecommunication · Documentation over polish.
    </div>
  </footer>

  <div class="toast" role="status" aria-live="polite"></div>
`;

const toast = message => {
  const el = document.querySelector('.toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('visible');
  clearTimeout(el.hideTimer);
  el.hideTimer = setTimeout(() => el.classList.remove('visible'), 2600);
};

// Smooth anchor scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
