import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import { profile } from './content.js';
import { initLightbox } from './lightbox.js';
import './style.css';
import './edition.css';
import './responsive.css';
import './bench.css';

document.querySelector('#bench-app').innerHTML = `
  <header class="site-header bench-header">
    <a class="brand" href="/index.html" aria-label="RetroForge home">
      <img src="/images/retroforge-logo.png" alt="RetroForge Lab Logo" class="brand-logo-img" />
      <span>retroforge<small>THE BENCH DOSSIER // SHAOOR AHMAD</small></span>
    </a>
    <a href="/index.html" class="nav-back-notebook" title="Return to Main Notebook">
      <span class="back-arrow">←</span>
      <span>The Notebook</span>
    </a>
    <nav class="desktop-nav bench-internal-nav" aria-label="Bench navigation">
      <a href="#bench-apparatus">Apparatus & Gear</a>
      <a href="#radio-restorations">Vintage Radios</a>
      <a href="#why-radios">Why Radios</a>
      <a href="#mw-sw">MW vs SW</a>
      <a href="/modern.html">Ongoing Projects ↗</a>
    </nav>
    <a href="/index.html#contact" class="nav-contact">Contact <span>05</span></a>
  </header>

  <main>
    <!-- Bench Hero -->
    <section class="bench-hero section-shell" id="top">
      <div class="bench-hero-tag">
        <span class="dot"></span>
        <span>RETROFORGE BENCH RECORD // REV. 06</span>
      </div>

      <h1>The Workbench.</h1>
      <p class="bench-hero-lead">
        What sits on the bench, how it is powered, and why vintage superheterodynes matter. 
        Here is the hardware setup: a salvaged and repaired car cassette battery eliminator delivering a rigid <strong>19.0V DC @ 2.0 Amps</strong> primary power rail, LM2596 buck regulation, why vintage analog radios are worth rescuing, the atmospheric physics of Medium Wave and Short Wave, and active radio teardown dossiers.
      </p>

      <div class="bench-nav-strip">
        <a href="#power-setup" class="bench-nav-pill"><span>01</span> 19V 2A Power Rail</a>
        <a href="#radio-restorations" class="bench-nav-pill highlight-pill"><span>02</span> Radios Overview</a>
        <a href="#murphy-dossier" class="bench-nav-pill"><span>03</span> Murphy Mini Master</a>
        <a href="#philips-dossier" class="bench-nav-pill"><span>04</span> Philips 15A313L</a>
        <a href="#philips-minor-dossier" class="bench-nav-pill highlight-pill"><span>05</span> Philips Minor 297 <small class="pill-new">NEW</small></a>
        <a href="#why-radios" class="bench-nav-pill"><span>06</span> Why Vintage Radios?</a>
        <a href="#mw-sw" class="bench-nav-pill"><span>07</span> What is MW & SW?</a>
        <a href="/index.html" class="bench-nav-pill return-pill">← Return to Main Notebook</a>
      </div>
    </section>

    <!-- 01: Bench Apparatus & Power Instrumentation -->
    <section class="section-shell chapter" id="bench-apparatus" style="padding-top:60px;padding-bottom:70px">
      <div class="section-kicker">
        <span>01 / BENCH APPARATUS & POWER INSTRUMENTATION</span>
        <span>SALVAGED POWER RAILS & BUCK REGULATORS</span>
      </div>

      <div class="section-heading" style="padding-bottom:10px">
        <h2 style="font-size:clamp(40px,5.2vw,70px);color:#373f2c">
          Apparatus on the Bench.
        </h2>
        <p class="section-aside" style="max-width:340px">
          Core workbench power supply apparatus rebuilt and regulated at RetroForge. Click the card to expand its full build log.
        </p>
      </div>

      <div class="apparatus-stack">

        <!-- CARD 01: Salvaged 19V 2A Power Rail -->
        <article class="apparatus-card" id="power-setup">
          <div class="apparatus-header-strip">
            <span class="apparatus-kicker">APPARATUS 01 // SALVAGED PRIMARY POWER RAIL</span>
            <span class="apparatus-badge badge-active">19.0V DC UNLOADED → 6V / 12V @ 2.0A</span>
          </div>

          <div class="apparatus-summary">
            <div class="summary-media">
              <img src="/images/prestige-eliminator-chassis-cased.jpg" alt="Original Prestige Car Cassette Battery Eliminator 2 Amps" loading="lazy" />
              <div class="summary-media-tag">PLATE 01 // PRESTIGE 2A ELIMINATOR CHASSIS</div>
            </div>

            <div class="summary-content">
              <h3>Prestige Car Cassette Battery Eliminator (19V DC Salvage → 6V & 12V 2A Bench Supply)</h3>
              <p>
                Rescued from a scrap market junk bin: an authentic <strong>Original Prestige Car Cassette Battery Eliminator (2 Amps)</strong> with steel casing, pilot lamp, fuse holder, and 6V / 12V selector toggle. Opened it up to find the <strong>transformer secondary disconnected and wired straight past both the switch and the fuse</strong> — causing <strong>no 6V or 12V output</strong> and a raw <strong>19.0V DC</strong> unloaded reading. Fixing the secondary wiring restored safe 6V / 12V selection.
              </p>

              <div class="summary-chips">
                <span class="summary-chip">INPUT: <strong>230V AC Mains (50 Hz)</strong></span>
                <span class="summary-chip">FOUND FAULT: <strong>Switch &amp; Fuse Bypassed</strong></span>
                <span class="summary-chip">RAW OUTPUT: <strong>19.0V DC (Unloaded Peak)</strong></span>
                <span class="summary-chip">STATUS: <strong>Secondary Fixed · 6V / 12V Restored</strong></span>
              </div>

              <button type="button" class="dossier-toggle-btn" aria-expanded="false">
                <span class="toggle-symbol">＋</span>
                <span class="btn-label">Open Fault Palettes, 19V Math &amp; Photos</span>
              </button>
            </div>
          </div>

          <!-- Expanded Content: 19V 2A Power Supply -->
          <div class="apparatus-expanded-drawer">
            <div class="guide-header-title">
              <span class="step-eyebrow">TEARDOWN PALETTES // FIRST DOUBT, BYPASS FAULT &amp; FIX</span>
              <h4>What I Found Inside &amp; How It Clicked</h4>
            </div>

            <div class="fault-palettes-grid" style="margin-bottom:26px">
              <div class="fault-palette-card">
                <span class="palette-badge danger">FAULT 01 // BYPASSED PROTECTION</span>
                <h5>Secondary Disconnected — Bypassed Switch &amp; Fuse</h5>
                <p>
                  Inside the steel enclosure, the transformer secondary was disconnected from its proper path and directly wired past <strong>both the 6V/12V selector switch and the fuse</strong>. That defeated the fuse protection entirely and caused <strong>no proper 6V or 12V output</strong>.
                </p>
                <div class="palette-outcome">
                  <strong>FIX:</strong> Secondary wiring corrected through both the fuse and selector switch.
                </div>
              </div>

              <div class="fault-palette-card">
                <span class="palette-badge olive">FIRST DOUBT // REAL LEARNING</span>
                <h5>"How Is Just a Capacitor Making DC?"</h5>
                <p>
                  At first glance I only spotted the big filter capacitor and genuinely wondered <em>how a single capacitor could turn AC into DC</em>. Tracing deeper under the wiring revealed the <strong>rectifier diode circuit soldered directly in line</strong> — converting AC to pulsing DC first, while the capacitor simply smooths and holds the peak voltage.
                </p>
                <div class="palette-outcome">
                  <strong>AHA MOMENT:</strong> Diodes rectify AC → DC; capacitor smooths it to peak voltage.
                </div>
              </div>
            </div>

            <!-- Bench Diagnostics Q&A Cards -->
            <div class="guide-header-title">
              <span class="step-eyebrow">BENCH DIAGNOSTICS & FAULT LOG // SHORT Q&A CARDS</span>
              <h4>Why It Shows 19V & The 6V / 12V Bench Conversion</h4>
            </div>

            <div class="bench-qa-grid">
              <!-- Q&A Card 1 -->
              <div class="bench-qa-card">
                <div>
                  <span class="qa-kicker">QUESTION 01 // VOLTAGE ANOMALY</span>
                  <h5 class="qa-question">Why does the 12V output measure ~19V DC on the multimeter?</h5>
                  <p class="qa-answer">
                    <strong>AC Peak vs. RMS Math:</strong> The transformer secondary outputs ~14.5V AC RMS unloaded. When rectified by a diode bridge into a smoothing capacitor with no load connected, the capacitor charges to the absolute <strong>peak AC voltage</strong> minus two diode forward drops:
                  </p>
                  <div class="qa-formula">
                    V<sub>DC(no load)</sub> = (V<sub>AC RMS</sub> × √2) − (2 × V<sub>diode</sub>)<br/>
                    (14.5V × 1.414) − 1.4V ≈ <strong>19.1V DC</strong>
                  </div>
                  <p class="qa-answer">
                    Because a digital multimeter draws practically zero current (10MΩ input impedance), the capacitor holds this maximum 19V peak without discharging.
                  </p>
                </div>
                <div class="qa-verdict">
                  <strong>ROOT CAUSE:</strong> Mathematical peak AC charging on an unloaded capacitor.
                </div>
              </div>

              <!-- Q&A Card 2 -->
              <div class="bench-qa-card">
                <div>
                  <span class="qa-kicker">QUESTION 02 // SWITCH BYPASS FAULT</span>
                  <h5 class="qa-question">Why was the secondary bypassing the 6V and 12V switch?</h5>
                  <p class="qa-answer">
                    The transformer has multi-tapped secondary windings: a 0V Common return, an intermediate ~7V AC tap (for 6V mode), and an outer ~14.5V AC tap (for 12V mode).
                  </p>
                  <p class="qa-answer" style="margin-top:6px;">
                    Inside this chassis, a previous repair or factory miswire had the secondary wires <strong>soldered directly onto the bridge rectifier AC pins</strong>. This completely bypassed the front-panel 6V/12V SPDT toggle switch, permanently locking the supply to the full 14.5V AC winding.
                  </p>
                </div>
                <div class="qa-verdict">
                  <strong>FOUND FAULT:</strong> Switch bypassed; high tap hardwired straight to rectifier.
                </div>
              </div>

              <!-- Q&A Card 3 -->
              <div class="bench-qa-card">
                <div>
                  <span class="qa-kicker">QUESTION 03 // TRANSFORMER WINDING SPECS</span>
                  <h5 class="qa-question">Why was the transformer wound to ~14.5V AC instead of 12V?</h5>
                  <p class="qa-answer">
                    <strong>1. Transformer Regulation Droop:</strong> Small laminated iron-core transformers have high internal winding resistance. Under a full 2.0 Amp continuous load, output voltage sags by 15% to 20%.
                  </p>
                  <p class="qa-answer" style="margin-top:6px;">
                    <strong>2. Car Alternator Standard:</strong> An automobile electrical system runs at <strong>13.8V to 14.4V</strong> when running. Manufacturers wound the transformer hot so that under a heavy 2A cassette motor load, it settled right at ~13V DC.
                  </p>
                </div>
                <div class="qa-verdict">
                  <strong>DESIGN INTENT:</strong> Wound high to compensate for 2A sag & match 14V car rails.
                </div>
              </div>

              <!-- Q&A Card 4 -->
              <div class="bench-qa-card">
                <div>
                  <span class="qa-kicker">QUESTION 04 // BENCH CAUTION</span>
                  <h5 class="qa-question">Can I use this raw eliminator directly as a bench power supply?</h5>
                  <p class="qa-answer">
                    <strong style="color:#b2351c;">NO — Never connect modern circuits without active regulation!</strong>
                    This is an <em>unregulated linear supply</em>. Vintage car cassette players had rugged analog motors and amplifier ICs that easily tolerated wide 9V–16V voltage swings.
                  </p>
                  <p class="qa-answer" style="margin-top:6px;">
                    Connecting delicate 5V, 6V, or 12V modern electronics (microcontrollers, ESP32, sensors, ICs) to an unregulated 19V rail will <strong>instantly blow them up</strong>. It also has severe 100 Hz ripple under load.
                  </p>
                </div>
                <div class="qa-verdict" style="color:#b2351c;">
                  <strong>DANGER:</strong> Raw 19V rail will destroy modern 6V/12V solid-state gear.
                </div>
              </div>

              <!-- Q&A Card 5 -->
              <div class="bench-qa-card">
                <div>
                  <span class="qa-kicker">QUESTION 05 // BENCH CONVERSION</span>
                  <h5 class="qa-question">How do I turn this into a safe 6V and 12V 2A bench supply?</h5>
                  <p class="qa-answer">
                    <strong>1. Rewire Taps to Switch:</strong> Connect the 0V Common wire to bridge AC pin 1. Wire the 6V (~7V AC) and 12V (~14.5V AC) taps to the toggle switch outer lugs, and route the center lug to bridge AC pin 2.<br/>
                    <strong>2. Replace Capacitor:</strong> Swap the dried vintage capacitor with a fresh 2200µF–4700µF 35V low-ESR electrolytic.<br/>
                    <strong>3. Add Regulation:</strong> Add an <strong>LM2596/XL4015 buck converter</strong> or an <strong>LM350 (3A)</strong> linear regulator with heatsink for stable, ripple-free 6.0V & 12.0V @ 2.0A.
                  </p>
                </div>
                <div class="qa-verdict" style="color:#3e6328;">
                  <strong>SOLUTION:</strong> Rewire switch + Recap + Add buck/linear regulator.
                </div>
              </div>
            </div>

            <!-- Build Log Steps Grid -->
            <div class="guide-header-title">
              <span class="step-eyebrow">WORKBENCH BUILD LOG // FOUR-STAGE RECONSTRUCTION</span>
              <h4>Complete Step-by-Step Rebuild Guide</h4>
            </div>

            <div class="guide-steps-grid">
              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 01 // SCRAP SALVAGE & TEARDOWN</span>
                  <h5>Junk Bin Recovery & Isolation Check</h5>
                  <p>
                    Rescued an abandoned automotive battery eliminator from a local Chor Bazaar scrap bin. Cracked open the riveted enclosure, removed corroded wiring, cleaned grease and dust, and isolated the internal mains step-down transformer. Tested core insulation resistance with a multimeter before applying voltage.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>BENCH CHECK:</strong> Primary to secondary resistance verified >20MΩ.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 02 // PCB TRACE REPAIR & RECAPPING</span>
                  <h5>Reflowing Joints & Upgrading Filter Caps</h5>
                  <p>
                    Found two fractured PCB copper traces caused by mechanical shock. Bridged them with 22AWG tinned copper bus wire and reflowed dull, oxidized joints. Desoldered dried 1000µF filter capacitors and replaced them with low-ESR 105°C rated electrolytics to eliminate 100 Hz mains hum.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>REPLACED:</strong> 1000µF/25V → Low-ESR 2200µF/35V reservoir electrolytic.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 03 // VOLTAGE REGULATION</span>
                  <h5>LM2596 Multi-Turn Buck Module</h5>
                  <p>
                    Wired a high-efficiency switching buck converter downstream of the 19V rail. Desoldered the tiny onboard single-turn SMD trimmer and wired an external 10-turn precision cermet potentiometer. This allows smooth, drift-free trimming to exact vintage target voltages (6.0V for Murphy, 9.0V for Philips) with zero thermal heatsink waste.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>TRIM RANGE:</strong> 1.25V to 18.0V DC with 10mV resolution.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 04 // 2.0A LOAD & RIPPLE VERIFICATION</span>
                  <h5>Continuous 2 Amp Burn-in Load Test</h5>
                  <p>
                    Connected a 10-Ohm 50W ceramic dummy power resistor across the 19V rail to draw a full continuous 1.9–2.0 Amp current load for 45 minutes. Output voltage remained rigid at 19.0V DC with zero thermal runaway, and oscilloscope probe verified ripple voltage under 15mV RMS.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>DUTY RATING:</strong> Verified stable 19.0V DC @ 2.0 Amps continuous.
                </div>
              </div>
            </div>

            <!-- Photographic Plates Gallery -->
            <div class="expanded-photo-gallery">
              <figure class="expanded-photo-plate">
                <img src="/images/prestige-eliminator-chassis-cased.jpg" alt="Original Prestige Car Cassette Battery Eliminator 2 Amps front faceplate" loading="lazy" />
                <figcaption>PLATE 01A: Original Prestige Car Cassette Battery Eliminator with 2 Amps rating, pilot lamp, 2A fuse holder, and 6V / 12V selector toggle switch.</figcaption>
              </figure>
              <figure class="expanded-photo-plate">
                <img src="/images/prestige-eliminator-open-chassis.jpg" alt="Open chassis showing transformer, switches, and wiring" loading="lazy" />
                <figcaption>PLATE 01B: Chassis interior teardown showing the heavy laminated iron step-down transformer, secondary winding taps, and front chassis controls.</figcaption>
              </figure>
              <figure class="expanded-photo-plate">
                <img src="/images/prestige-eliminator-internal-wiring.jpg" alt="Top-down view of secondary wires directly connected to bridge bypassing switch" loading="lazy" />
                <figcaption>PLATE 01C: Top-down wiring detail showing transformer secondary leads directly soldered to the bridge rectifier, completely bypassing the 6V / 12V switch.</figcaption>
              </figure>
            </div>

            <table class="dossier-specs-table">
              <tr>
                <td>APPARATUS</td>
                <td>Original Prestige Car Cassette Battery Eliminator (2 AMPS)</td>
              </tr>
              <tr>
                <td>INPUT</td>
                <td>230V AC Mains (50 Hz Step-Down Transformer)</td>
              </tr>
              <tr>
                <td>SECONDARY VOLTAGE</td>
                <td>Multi-tapped Secondary: ~7V AC (6V Tap) / ~14.5V AC (12V Tap)</td>
              </tr>
              <tr>
                <td>NO-LOAD OUTPUT</td>
                <td>19.0V – 19.2V DC Peak (Across Unloaded Smoothing Filter Capacitor)</td>
              </tr>
              <tr>
                <td>DISCOVERED FAULT</td>
                <td>Secondary directly soldered to Bridge Rectifier, bypassing 6V/12V selector switch</td>
              </tr>
              <tr>
                <td>BENCH REGULATION</td>
                <td>LM2596 / XL4015 DC-DC Buck Step-Down with Precision Multiturn Potentiometer</td>
              </tr>
              <tr>
                <td>SAFE BENCH OUTPUTS</td>
                <td>Clean, regulated 6.0V DC and 12.0V DC @ 2.0 Amps Continuous (&lt; 15mV Ripple)</td>
              </tr>
              <tr>
                <td>STATUS</td>
                <td>Diagnosed, Rewired & Upgraded for Benchtop Power Rail Duties</td>
              </tr>
            </table>

            <div class="drawer-collapse-bar">
              <button type="button" class="btn-collapse-drawer">▲ Collapse Guide</button>
            </div>
          </div>
        </article>

      </div>
    </section>

    <!-- 02: Vintage Radio Restorations & Teardowns -->
    <section class="section-shell chapter" id="radio-restorations" style="padding-top:60px;padding-bottom:70px">
      <div class="section-kicker">
        <span>02 / VINTAGE RADIO RESTORATIONS & TEARDOWNS</span>
        <span>HISTORIC INDIAN SUPERHETERODYNE RECEIVERS, TEARDOWNS & IF ALIGNMENTS</span>
      </div>

      <div class="section-heading" style="padding-bottom:10px">
        <h2 style="font-size:clamp(40px,5.2vw,70px);color:#373f2c">
          Radios on the Bench.
        </h2>
        <p class="section-aside" style="max-width:340px">
          Rescued from scrap markets and junk stalls — teardown archives, IF alignments, stage decoupling diagnostics, and preservation records. Click any radio card to open its dossier.
        </p>
      </div>

      <div class="apparatus-stack">

        <!-- RADIO 01: Murphy Mini Master 4 -->
        <article class="apparatus-card" id="murphy-dossier">
          <div class="apparatus-header-strip">
            <span class="apparatus-kicker">RADIO 01 // 1968 GERMANIUM SUPERHET · SECOND FIND</span>
            <span class="apparatus-badge badge-diag">DIAGNOSING CONTINUOUS NOISE</span>
          </div>

          <div class="apparatus-summary">
            <div class="summary-media">
              <img src="/images/murphy-mini-master-4-front.jpg" alt="Murphy Mini Master 4 Front Dial" loading="lazy" />
              <div class="summary-media-tag">PLATE 03 // MURPHY MINI MASTER 4 DIAL</div>
            </div>

            <div class="summary-content">
              <h3>Murphy Mini Master 4 (1968 Sinus Chassis)</h3>
              <p>
                My <strong>second radio — and probably the best find so far</strong>. A classic late-1960s Indian transistor portable manufactured under licence from Murphy Radio UK, featuring discrete Germanium stages and the Sinus 3Ω driver. Arrived with <strong>damaged power cables and signs of a previous failed repair attempt</strong> where someone tried to remove and re-solder the leads. Power cables have been replaced and tested using a pair of <strong>Hyper D cells (R20P UM-1U 1.5V D-Battery)</strong>. Current status: powers up, but outputs <strong>continuous noise</strong> — currently tracing the root cause through the diagnostic checklist below.
              </p>

              <div class="summary-chips">
                <span class="summary-chip">MILESTONE: <strong>2nd Radio · Best Find</strong></span>
                <span class="summary-chip">BANDS: <strong>MW (200–550m) &amp; SW (16–60m)</strong></span>
                <span class="summary-chip">CELLS: <strong>Hyper D · R20P UM-1U 1.5V (×2)</strong></span>
                <span class="summary-chip">STATUS: <strong>Continuous Noise</strong></span>
              </div>

              <button type="button" class="dossier-toggle-btn" aria-expanded="false">
                <span class="toggle-symbol">＋</span>
                <span class="btn-label">Open Intake Log, Battery Notes &amp; Possible Problems</span>
              </button>
            </div>
          </div>

          <!-- Expanded Content: Murphy Mini Master 4 -->
          <div class="apparatus-expanded-drawer">
            <div class="guide-header-title">
              <span class="step-eyebrow">FIND &amp; POWER LOG // COMPLETED BENCH WORK</span>
              <h4>Cable Repair, Battery Spec &amp; Current Symptom</h4>
            </div>

            <div class="fault-palettes-grid">
              <div class="fault-palette-card">
                <span class="palette-badge olive">FIND 01 // BEST PICK</span>
                <h5>Second Radio &amp; Probably the Best Find</h5>
                <p>
                  Rescued with its classic Murphy India Sinus chassis, dial scale, and leather carrying case intact — easily the standout piece in the collection so far and a huge leap in build quality over modern disposable electronics.
                </p>
                <div class="palette-outcome">
                  <strong>STATUS:</strong> Preserved chassis; active restoration in progress.
                </div>
              </div>

              <div class="fault-palette-card">
                <span class="palette-badge">REPAIR 01 // POWER CABLES</span>
                <h5>Damaged Cables &amp; Prior Repair Attempt</h5>
                <p>
                  The power cables arrived damaged, and somebody had clearly tried to remove and repair the wiring before it reached the bench. Removed the compromised leads and installed fresh replacement wires for the power cable path.
                </p>
                <div class="palette-outcome">
                  <strong>RESULT:</strong> Power cable wires changed and cleanly re-terminated.
                </div>
              </div>

              <div class="fault-palette-card">
                <span class="palette-badge">POWER 01 // BATTERY CELL SPEC</span>
                <h5>Hyper D Battery (R20P UM-1U 1.5V) — Pack of 2</h5>
                <p>
                  Uses large D-size cells — <strong>Hyper D Battery (R20P UM-1U 1.5V, commonly used in radios, LPG geysers, and torch lights), pack of 2</strong> — to power the portable receiver directly off clean DC without mains ripple.
                </p>
                <div class="palette-outcome">
                  <strong>POWER:</strong> Clean DC battery test confirmed — isolating internal audio/RF noise.
                </div>
              </div>

              <div class="fault-palette-card">
                <span class="palette-badge danger">SYMPTOM // ACTIVE FAULT</span>
                <h5>Continuous Noise After Power-Up</h5>
                <p>
                  After fitting the D cells and replacing the damaged power cable wires, the radio powers on and produces steady rough buzzing/static noise from the speaker rather than clean station audio.
                </p>
                <div class="palette-outcome">
                  <strong>NEXT STEP:</strong> Isolate stage-by-stage (speaker → audio → IF → RF/oscillator).
                </div>
              </div>
            </div>

            <div class="guide-header-title" style="margin-top:26px">
              <span class="step-eyebrow">DIAGNOSTIC PALETTES // POSSIBLE CAUSES TO CHECK</span>
              <h4>Possible Problems Behind the Noise</h4>
            </div>

            <div class="learning-palettes-grid">
              <div class="learning-palette-card">
                <span class="palette-badge">CHECK 01 // CAPACITORS</span>
                <h5>Dried Electrolytic Filter &amp; Decoupling Caps</h5>
                <p>
                  55+ year old electrolytics lose capacitance and spike in ESR. Poor decoupling between the audio driver and RF/IF stages lets supply bounce feed back into the speaker as a constant rough rasp, hum, or low-frequency motorboating sound.
                </p>
              </div>

              <div class="learning-palette-card">
                <span class="palette-badge">CHECK 02 // CONTACTS &amp; POT</span>
                <h5>Oxidized Band Switch &amp; Dirty Volume Pot</h5>
                <p>
                  Heavy oxidation inside the MW/SW band selector, wiper track of the volume control, or corroded tuning-gang wiper fingers creates continuous static hash and crackling across the background noise floor.
                </p>
              </div>

              <div class="learning-palette-card">
                <span class="palette-badge">CHECK 03 // GERMANIUM &amp; JOINTS</span>
                <h5>Leaky Germanium Transistors or Cold Solder</h5>
                <p>
                  Vintage germanium transistors drift or develop leakage current with age, generating persistent hiss/rumble even with no signal. Cold or cracked solder joints — especially around areas touched during the earlier failed repair — can also buzz intermittently.
                </p>
              </div>

              <div class="learning-palette-card">
                <span class="palette-badge">CHECK 04 // SPEAKER &amp; EMI</span>
                <h5>Voice Coil Rub, Battery Contacts or Ambient EMI</h5>
                <p>
                  Debris or cone warp inside the Sinus 3Ω speaker causes a raspy rattle; tarnished D-cell spring contacts cause voltage sag under load peaks; and nearby SMPS phone chargers or LED bulbs pump heavy broadband hash straight into the MW ferrite rod aerial.
                </p>
              </div>
            </div>

            <div class="expanded-photo-gallery">
              <figure class="expanded-photo-plate">
                <img src="/images/murphy-mini-master-4-front.jpg" alt="Murphy Mini Master 4 Front Dial" loading="lazy" />
                <figcaption>PLATE 03: Murphy Mini Master 4 front tuning scale showing Medium Wave (200–550m) and Short Wave (16–60m) logging dial inside original restored leather protective case.</figcaption>
              </figure>
              <figure class="expanded-photo-plate">
                <img src="/images/murphy-sinus-internal-chassis.jpg" alt="Murphy Sinus Internal Chassis" loading="lazy" />
                <figcaption>PLATE 04: Sinus chassis teardown showing 3Ω Alnico speaker, ferrite loopstick aerial, shielded IF cans, and Germanium transistors.</figcaption>
              </figure>
            </div>

            <table class="dossier-specs-table">
              <tr>
                <td>MODEL</td>
                <td>Murphy Mini Master 4 (1968)</td>
              </tr>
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
                <td>Tested Good & Stable (6.0V DC bench rail)</td>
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
                <td>Internal High-Q Ferrite Rod (MW) + External Long-Wire Tap (SW)</td>
              </tr>
            </table>

            <div class="drawer-collapse-bar">
              <button type="button" class="btn-collapse-drawer">▲ Collapse Guide</button>
            </div>
          </div>
        </article>

        <!-- RADIO 02: Philips 15A313L -->
        <article class="apparatus-card" id="philips-dossier">
          <div class="apparatus-header-strip">
            <span class="apparatus-kicker">RADIO 02 // FIRST RADIO &amp; FIRST TEARDOWN (1982)</span>
            <span class="apparatus-badge badge-active">WORKING · TUNING RESTORED</span>
          </div>

          <div class="apparatus-summary">
            <div class="summary-media">
              <img src="/images/philips-philetta-front.jpg" alt="Philips 15A313L Philetta Front Panel" loading="lazy" />
              <div class="summary-media-tag">PLATE 05 // FIRST RADIO TEARDOWN</div>
            </div>

            <div class="summary-content">
              <h3>Philips 15A313L Philetta Multi-Band Radio</h3>
              <p>
                My <strong>very first radio and first full teardown</strong> — an early-1980s dual-power portable superhet featuring an internal 230V AC mains transformer, DC battery bay, and auxiliary IC daughterboard. Opened up with four stacked faults: a cardboard piece jamming the tuning line, a damaged power wire, a broken volume pot/on-off switch with zero connections left, and a disconnected tuning PCB gauge / variable capacitor. Tracing power and back-tracing the pot directly from the IC brought tuning back to life — and an accidental shock on live 220V mains cemented why bench safety always comes first.
              </p>

              <div class="summary-chips">
                <span class="summary-chip">MILESTONE: <strong>First Radio &amp; First Teardown</strong></span>
                <span class="summary-chip">BANDS: <strong>MW / SW1 / SW2 / FM</strong></span>
                <span class="summary-chip">POWER: <strong>230V AC Mains + DC Battery Bay</strong></span>
                <span class="summary-chip">STATUS: <strong>Working · Tuning Going Fine</strong></span>
              </div>

              <button type="button" class="dossier-toggle-btn" aria-expanded="false">
                <span class="toggle-symbol">＋</span>
                <span class="btn-label">Open Fault Palettes, Learnings &amp; Photos</span>
              </button>
            </div>
          </div>

          <!-- Expanded Content: Philips 15A313L -->
          <div class="apparatus-expanded-drawer">
            <div class="guide-header-title">
              <span class="step-eyebrow">FAULT PALETTES // DIAGNOSED ON FIRST TEARDOWN</span>
              <h4>Four Physical &amp; Electrical Faults Found Inside</h4>
            </div>

            <div class="fault-palettes-grid">
              <div class="fault-palette-card">
                <span class="palette-badge">FAULT 01 // MECHANICAL</span>
                <h5>Cardboard Restricting Tuning Line</h5>
                <p>
                  A stray piece of cardboard was lodged inside the enclosure, physically blocking and restricting the tuning dial line so the indicator could not travel smoothly across the scale. Clearing the obstruction restored free mechanical travel along the tuning path.
                </p>
                <div class="palette-outcome">
                  <strong>RESULT:</strong> Obstruction cleared — smooth full-scale tuning travel restored.
                </div>
              </div>

              <div class="fault-palette-card">
                <span class="palette-badge">FAULT 02 // POWER PATH</span>
                <h5>Damaged Mains / Power Wire</h5>
                <p>
                  The power wire was visibly damaged with compromised insulation and broken continuity, preventing safe power delivery. Tracing the entire power path from entry through the transformer and switching nodes identified the exact breaks that had to be repaired and insulated.
                </p>
                <div class="palette-outcome">
                  <strong>RESULT:</strong> Power path traced end-to-end, repaired, and properly re-insulated.
                </div>
              </div>

              <div class="fault-palette-card">
                <span class="palette-badge">FAULT 03 // AUDIO &amp; SWITCH</span>
                <h5>Broken Volume Pot &amp; On/Off Switch (No Connections)</h5>
                <p>
                  The rotary volume potentiometer with the integrated on/off switch was damaged and left with no connections attached at all. With no schematic on hand, the only way forward was back-tracing the PCB tracks straight from the IC to identify the signal input, variable wiper output, ground leg, and power switch path.
                </p>
                <div class="palette-outcome">
                  <strong>RESULT:</strong> Reconstructed pinout by back-tracing PCB tracks straight to the IC.
                </div>
              </div>

              <div class="fault-palette-card">
                <span class="palette-badge">FAULT 04 // RF FRONT-END</span>
                <h5>Disconnected Tuning PCB Gauge / Variable Cap</h5>
                <p>
                  The tuning PCB gauge / variable capacitor assembly was disconnected from the receiver circuit, preventing station selection and frequency tuning altogether. Re-establishing its proper connections restored front-end tuning response.
                </p>
                <div class="palette-outcome">
                  <strong>RESULT:</strong> Reconnected — tuning is now going fine and the radio works.
                </div>
              </div>
            </div>

            <div class="guide-header-title" style="margin-top:26px">
              <span class="step-eyebrow">KEY LEARNINGS // FIRST-PRINCIPLES BENCH TAKEAWAYS</span>
              <h4>What My First Radio Taught Me</h4>
            </div>

            <div class="learning-palettes-grid">
              <div class="learning-palette-card">
                <span class="palette-badge olive">LEARNING 01 // REVERSE TRACING</span>
                <h5>Back-Tracing the Power Path &amp; Volume Pot to the IC</h5>
                <p>
                  Working without a manual forced me to read the physical copper board like a map. Tracing backward from the IC pins revealed exactly how a voltage-divider volume pot works in practice — audio signal enters one end, the opposite leg references ground, and the center wiper feeds a controlled fraction into the IC input. Following each wire systematically made an intimidating mess of disconnected leads logical.
                </p>
              </div>

              <div class="learning-palette-card">
                <span class="palette-badge olive">LEARNING 02 // GROUNDING</span>
                <h5>Understanding the Grounding Concept</h5>
                <p>
                  This teardown made grounding click in the real world rather than on a textbook slide. Seeing how the power section, volume pot reference leg, and signal stages all depend on a shared return path explained why floating or broken ground connections stop a circuit from behaving reliably.
                </p>
              </div>

              <div class="learning-palette-card safety-incident-palette">
                <span class="palette-badge danger">SAFETY INCIDENT // LIVE 220V SHOCK</span>
                <h5>Shocked While Powering on Live 220V Mains</h5>
                <p>
                  While testing the open chassis directly on live 220V mains, I received an electrical shock. It was a sobering first-hand reminder that vintage mains receivers have exposed primary terminals, aged insulation, and zero forgiveness for a single slip. That exact experience is why RetroForge never touches live 220V casually — always unplug before probing, insulate every exposed joint, use one-hand discipline, and power unknown mains sets through a <strong>Series Tester Board (Dim Bulb Limiter)</strong>.
                </p>
              </div>

              <div class="learning-palette-card working-palette">
                <span class="palette-badge olive">MILESTONE // WORKING RESULT</span>
                <h5>From First Teardown to Working Tuning</h5>
                <p>
                  After clearing the cardboard jam, tracing and repairing the power wire, mapping the volume pot back to the IC, and reconnecting the tuning PCB gauge / variable capacitor, <strong>the tuning is going fine and the radio is working</strong> — the exact spark that kicked off RetroForge.
                </p>
              </div>
            </div>

            <div class="expanded-photo-gallery">
              <figure class="expanded-photo-plate">
                <img src="/images/philips-philetta-front.jpg" alt="Philips Philetta Front Panel" loading="lazy" />
                <figcaption>PLATE 05: Restored Philips Philetta front panel with SW1/SW2/MW vertical scale, flywheel tuning dial, and aluminum carry handle.</figcaption>
              </figure>
              <figure class="expanded-photo-plate">
                <img src="/images/philips-radio-teardown-open.jpg" alt="Philips 15A313L Teardown Open" loading="lazy" />
                <figcaption>PLATE 06: Philips 15A313L split clamshell teardown showing rear mains transformer, battery bay, and front PCB assembly.</figcaption>
              </figure>
              <figure class="expanded-photo-plate">
                <img src="/images/philips-radio-rf-pcb-detail.jpg" alt="Philips 15A313L PCB Detail" loading="lazy" />
                <figcaption>PLATE 07: Detailed view of Philips 15A313L PCB showing ferrite rod aerial, local oscillator coils, ceramic filter, and audio daughterboard.</figcaption>
              </figure>
            </div>

            <table class="dossier-specs-table">
              <tr>
                <td>MODEL</td>
                <td>Philips 15A313L Multi-Band Receiver (1982)</td>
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
              <tr>
                <td>STATUS</td>
                <td>Fully Repaired, Aligned & In Active Bench Service</td>
              </tr>
            </table>

            <div class="drawer-collapse-bar">
              <button type="button" class="btn-collapse-drawer">▲ Collapse Guide</button>
            </div>
          </div>
        </article>

        <!-- RADIO 03: Philips Minor 297 Two-Band Mains Receiver -->
        <article class="apparatus-card" id="philips-minor-dossier">
          <div class="apparatus-header-strip">
            <span class="apparatus-kicker">RADIO 03 // 1970S 2-BAND MAINS SUPERHETERODYNE</span>
            <span class="apparatus-badge badge-intake">PHYSICAL INSPECTION COMPLETE · AWAITING POWER TEST</span>
          </div>

          <div class="apparatus-summary">
            <div class="summary-media">
              <img src="/images/philips-minor-297-front.jpg" alt="Philips Minor 297 Two-Band Mains Receiver front faceplate" loading="lazy" />
              <div class="summary-media-tag">PLATE 06 // PHILIPS MINOR 297 INSPECTED</div>
            </div>

            <div class="summary-content">
              <h3>Philips Minor 297 Two-Band Mains Receiver (c. 1970s)</h3>
              <p>
                Recently acquired from a vintage scrap seller: an authentic <strong>Philips Minor 297</strong> two-band mains radio manufactured in India circa the mid-to-late 1970s. Initial <strong>physical inspection is complete</strong>; the unit remains unpowered pending internal opening and safety isolation testing. Featuring a 230V AC mains-powered superheterodyne architecture with Medium Wave (MW) and Short Wave (SW) bands, horizontal acoustic loudspeaker grille, and front-panel analog controls for Volume/Power, Band selection, and Station tuning. Below is the intake dossier, historical context, anticipated internal architecture, and the non-destructive bench protocol prepared for testing.
              </p>

              <div class="summary-chips">
                <span class="summary-chip">ORIGIN: <strong>Philips India Ltd. (c. 1970s)</strong></span>
                <span class="summary-chip">CIRCUIT: <strong>2-Band Superheterodyne (MW/SW)</strong></span>
                <span class="summary-chip">POWER: <strong>230V AC Mains Operation</strong></span>
                <span class="summary-chip">STATUS: <strong>Physical Inspection Complete</strong></span>
              </div>

              <button type="button" class="dossier-toggle-btn" aria-expanded="false">
                <span class="toggle-symbol">＋</span>
                <span class="btn-label">Open Complete Step-by-Step Guide & Photos</span>
              </button>
            </div>
          </div>

          <!-- Expanded Content: Philips Minor 297 -->
          <div class="apparatus-expanded-drawer">
            <div class="guide-header-title">
              <span class="step-eyebrow">ACQUISITION & INTAKE LOG // NON-DESTRUCTIVE PRESERVATION PROTOCOL</span>
              <h4>Chassis Intake, Historical Analysis & Bench Preparation Guide</h4>
            </div>

            <div class="guide-steps-grid">
              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 01 // VINTAGE INTAKE & VISUAL SURVEY</span>
                  <h5>Scrap Acquisition & External Inspection</h5>
                  <p>
                    Recovered from a local scrap dealer with complete original chassis casing, intact front knobs (Volume/Power, Band Selector, Tuning), and unbroken dial glass. Heavy surface grime and dust indicative of decades of storage. Inspection confirms original mains cord attached. Cabinet joints intact with no structural fractures.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>CONDITION:</strong> 100% complete original exterior; intact knobs and dial scale.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 02 // PRE-OPENING SAFETY & ISOLATION CHECKS</span>
                  <h5>Cold Resistance & Mains Isolation Testing</h5>
                  <p>
                    Critical rule of vintage restoration: never plug an untested 50-year-old radio directly into wall power. Degraded paper capacitors, filter electrolytics, or insulation breakdown in the 230V step-down transformer will short out violently. Before popping the back cover, a digital multimeter is used to test primary winding cold resistance and check for &gt;20MΩ isolation to any exposed chassis metal.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>SAFETY RULE:</strong> Mandatory cold resistance & isolation test before applying voltage.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 03 // SERIES TESTER BOARD INITIAL ENERGIZATION</span>
                  <h5>Dim Bulb Current Limiting First Power-Up</h5>
                  <p>
                    When ready for its first turn-on, the Philips Minor 297 will be connected exclusively through the RetroForge Series Tester Board (Dim Bulb Limiter) loaded with a 40W tungsten lamp. If internal filter capacitors or transformer windings have shorted, the tungsten filament glows bright, harmlessly absorbing all fault current and preventing fire or blown components.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>MAINS DEFENSE:</strong> Power strictly clamped through Series Tester Board tungsten ballast.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 04 // ANTICIPATED CIRCUITRY & ALIGNMENT ROADMAP</span>
                  <h5>RF Front-End, 455 kHz IF & Audio Driver Inspection</h5>
                  <p>
                    Once opened, the chassis will be surveyed: cleaning decades of settled dust, inspecting the internal ferrite rod antenna for cracked cores, tracing the local oscillator coils, checking for dried can electrolytics, and assessing the discrete transistor line-up (typically BEL/Philips silicon or germanium transistors) and 455 kHz IF transformers before RF signal generator alignment.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>ARCHITECTURE:</strong> Superhet 2-band receiver with internal ferrite aerial & 455 kHz IF.
                </div>
              </div>
            </div>

            <div class="expanded-photo-gallery">
              <figure class="expanded-photo-plate">
                <img src="/images/philips-minor-297-front.jpg" alt="Philips Minor 297 Two-Band Mains Receiver front faceplate intake photo" loading="lazy" />
                <figcaption>PLATE 06: Philips Minor 297 Two-Band Mains Receiver — Authentic uncleaned intake photo showing horizontal acoustic speaker grille, dial display, power lamp, and rotary controls.</figcaption>
              </figure>
            </div>

            <table class="dossier-specs-table">
              <tr>
                <td>MODEL</td>
                <td>Philips Minor 297 (Model 15RB297 / 2-Band Mains Receiver)</td>
              </tr>
              <tr>
                <td>MANUFACTURER</td>
                <td>Philips India Ltd. (Peico Electronics & Electricals Ltd.)</td>
              </tr>
              <tr>
                <td>ERA</td>
                <td>Circa mid-to-late 1970s (1975–1979)</td>
              </tr>
              <tr>
                <td>WAVEBANDS</td>
                <td>Medium Wave (MW 525–1605 kHz) & Short Wave (SW ~16–49m / 6–18 MHz)</td>
              </tr>
              <tr>
                <td>MAINS POWER</td>
                <td>230V AC Mains Operation (50 Hz Internal Step-Down Transformer)</td>
              </tr>
              <tr>
                <td>CONTROLS</td>
                <td>Power Indicator Lamp, Combined Off/Volume Switch, Band Selector, Flywheel Tuning</td>
              </tr>
              <tr>
                <td>AERIAL SYSTEM</td>
                <td>Internal High-Q Ferrite Rod (MW) + Rear External Antenna & Earth Terminals (SW)</td>
              </tr>
              <tr>
                <td>LOUDSPEAKER</td>
                <td>Internal High-Compliance Permanent Magnet Dynamic Loudspeaker</td>
              </tr>
              <tr>
                <td>STATUS</td>
                <td>Acquired from Scrap · Unopened & Intact · Awaiting Isolation & Series Test</td>
              </tr>
            </table>

            <div class="drawer-collapse-bar">
              <button type="button" class="btn-collapse-drawer">▲ Collapse Guide</button>
            </div>
          </div>
        </article>

        <!-- RADIO 04: Intake Queue — Radios to Come -->
        <article class="apparatus-card" id="radios-to-come-dossier">
          <div class="apparatus-header-strip">
            <span class="apparatus-kicker">RADIO 04 // INTAKE BATCH · RADIOS TO COME</span>
            <span class="apparatus-badge badge-queue">PRE-TEARDOWN QUEUE · B&amp;W ARCHIVE</span>
          </div>

          <div class="apparatus-summary">
            <div class="summary-media media-bw">
              <img src="/images/radios-to-come-batch.jpg" alt="Vintage radio intake batch awaiting teardown: Philips Tiger, Bahadur Deluxe, 155 Cassette Recorder, and Champion" class="img-bw" loading="lazy" />
              <div class="summary-media-tag">PLATE 07 // RADIOS TO COME (B&amp;W LOG)</div>
            </div>

            <div class="summary-content">
              <h3>Radios to Come (Awaiting Teardown &amp; Analysis)</h3>
              <p>
                Four authentic vintage units recently rescued from scrap street stalls and junk bins. These receivers are <strong>yet to be opened, torn down, or electrically analyzed</strong> on the bench. Per RetroForge lab convention, they are catalogued here in <strong>black and white</strong> to signify their untested, pre-diagnostic state — awaiting cold isolation testing and safe series limiter power-up before component teardown dossiers are documented.
              </p>

              <!-- Names and Tentative Years as requested -->
              <div class="queue-models-grid">
                <div class="queue-model-card">
                  <div class="queue-model-header">
                    <span class="queue-model-name">Philips Tiger</span>
                    <span class="queue-model-year">c. 1970s – 1980s</span>
                  </div>
                  <span class="queue-model-type">Medium Wave Portable Transistor Radio</span>
                </div>
                <div class="queue-model-card">
                  <div class="queue-model-header">
                    <span class="queue-model-name">Philips Bahadur / Bahadur Deluxe</span>
                    <span class="queue-model-year">c. 1970s – 1980s</span>
                  </div>
                  <span class="queue-model-type">Two-Band MW/SW Portable Transistor Radio</span>
                </div>
                <div class="queue-model-card">
                  <div class="queue-model-header">
                    <span class="queue-model-name">Philips 155 Cassette Recorder</span>
                    <span class="queue-model-year">c. late 1970s – 1980s</span>
                  </div>
                  <span class="queue-model-type">Electronic Auto Stop Radio Cassette Deck</span>
                </div>
                <div class="queue-model-card">
                  <div class="queue-model-header">
                    <span class="queue-model-name">Philips Champion</span>
                    <span class="queue-model-year">c. 1980s – 1990s</span>
                  </div>
                  <span class="queue-model-type">Multi-Band MW / FM / SW Portable Receiver</span>
                </div>
              </div>

              <div class="summary-chips">
                <span class="summary-chip">INTAKE: <strong>4 Vintage Rescues</strong></span>
                <span class="summary-chip">STATUS: <strong>Yet to be Opened &amp; Analyzed</strong></span>
                <span class="summary-chip">LOG: <strong>Black &amp; White Archive Plate</strong></span>
                <span class="summary-chip">NEXT: <strong>Series Tester Board Isolation</strong></span>
              </div>

              <button type="button" class="dossier-toggle-btn" aria-expanded="false">
                <span class="toggle-symbol">＋</span>
                <span class="btn-label">Open Complete Step-by-Step Guide & Photos</span>
              </button>
            </div>
          </div>

          <!-- Expanded Content: Radios to Come -->
          <div class="apparatus-expanded-drawer">
            <div class="guide-header-title">
              <span class="step-eyebrow">PRE-DIAGNOSTIC ARCHIVE // INTAKE PROTOCOL</span>
              <h4>Batch Intake Protocol &amp; Upcoming Teardown Roadmap</h4>
            </div>

            <div class="guide-steps-grid">
              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">PROTOCOL 01 // WHY BLACK &amp; WHITE?</span>
                  <h5>Visual Representation of Untested Circuitry</h5>
                  <p>
                    Units photographed in black and white denote hardware whose internal health, transformer insulation, and electrolytic status remain completely unknown. Until a chassis is safely opened, cleared of decades of scrap dust, and cold-checked on the bench, it remains in monochrome.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>LAB CONVENTION:</strong> Monochrome photography signifies pre-diagnostic status.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">PROTOCOL 02 // CASSETTE &amp; TRANSISTOR INTAKE</span>
                  <h5>Mechanical Transport vs. Superhet RF Stages</h5>
                  <p>
                    This batch splits into two technical disciplines: the Philips 155 requires mechanical tape transport servicing (belt replacement, capstan pinch-roller resurfacing, and inductive head demagnetizing); while the Tiger, Bahadur, and Champion portable radios require RF front-end tracking, 455 kHz IF alignment, and recapping dried electrolytics.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>DUAL ROADMAP:</strong> Audio transport mechanics + superheterodyne RF stages.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">PROTOCOL 03 // MANDATORY BENCH ISOLATION</span>
                  <h5>Current-Clamped Initial Power-Up</h5>
                  <p>
                    None of these receivers will ever be connected directly to unbuffered 230V mains. The mains-capable models will first undergo DC coil resistance tests and chassis leakage verification, followed by powered testing strictly clamped through the RetroForge Series Tester Board loaded with a 40W tungsten lamp.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>MAINS DEFENSE:</strong> First energization strictly via Series Tester current limiter.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">PROTOCOL 04 // SCHEMATIC RECONSTRUCTION</span>
                  <h5>Tracing Discrete Layouts From First Principles</h5>
                  <p>
                    Because factory service documentation for vintage Indian-assembled consumer portables is rarely archived, each PCB layout, transistor pinout, and IF transformer lead will be traced and hand-drafted into the RetroForge notebook during teardown.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>DOCUMENTATION:</strong> Component tracing and notebook schematic capture.
                </div>
              </div>
            </div>

            <div class="expanded-photo-gallery">
              <figure class="expanded-photo-plate media-bw">
                <img src="/images/radios-to-come-batch.jpg" alt="Philips Tiger, Bahadur Deluxe, 155 Cassette Recorder, and Champion awaiting teardowns" class="img-bw" loading="lazy" />
                <figcaption>PLATE 07: Intake batch of 4 vintage rescues awaiting teardowns — Philips Tiger (c. 1970s–80s), Philips Bahadur Deluxe (c. 1970s–80s), Philips 155 Cassette Recorder (c. late 1970s–80s), and Philips Champion (c. 1980s–90s) in black and white pre-teardown log.</figcaption>
              </figure>
            </div>

            <table class="dossier-specs-table">
              <tr>
                <td>INTAKE BATCH</td>
                <td>4 Discarded Vintage Portable Radios &amp; Cassette Decks</td>
              </tr>
              <tr>
                <td>MODELS IN QUEUE</td>
                <td>Philips Tiger · Philips Bahadur Deluxe · Philips 155 Cassette Recorder · Philips Champion</td>
              </tr>
              <tr>
                <td>TENTATIVE DATES</td>
                <td>Circa 1970s – 1990s (Manufactured in India by Philips)</td>
              </tr>
              <tr>
                <td>STATUS</td>
                <td>Intact &amp; Unopened · Awaiting Cold Isolation &amp; Series Tester Power Diagnostics</td>
              </tr>
            </table>

            <div class="drawer-collapse-bar">
              <button type="button" class="btn-collapse-drawer">▲ Collapse Guide</button>
            </div>
          </div>
        </article>

      </div>
    </section>

    <!-- 03: Why Vintage Radios? -->
    <section class="section-shell chapter" id="why-radios" style="padding-top:60px;padding-bottom:70px;background:#ece8d8;border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
      <div class="section-kicker">
        <span>03 / PHILOSOPHY & CRAFT</span>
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

    <!-- 04: What is MW and SW? -->
    <section class="section-shell chapter" id="mw-sw" style="padding-top:60px;padding-bottom:70px">
      <div class="section-kicker">
        <span>04 / ELECTROMAGNETIC PHYSICS</span>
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
              <strong>Skip Zones & Multi-Hop:</strong> A single "hop" can bridge 2,000 to 4,000 km. The signal strikes the earth or ocean, reflects back up to the ionosphere, and bounces again. Through multiple hops, a 100-watt transmitter in London or Tashkent can be received on a portable radio thousands of kilometers away.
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
  </main>

  <footer class="site-footer" style="padding:40px 72px 30px;background:#eeeadb">
    <a class="footer-brand" href="/index.html">
      <img src="/images/retroforge-logo.png" alt="RetroForge Lab Logo" class="footer-logo-img" />
      <span>retroforge</span>
    </a>
    <span>SHAOOR AHMAD // ELECTRONICS & RADIO RESTORATION</span>
    <a class="back-top" href="#top">BACK TO TOP</a>
    <div class="demo-notice">
      RetroForge Bench Record · Shaoor Ahmad · B.Tech Electronics & Telecommunication (VIIT) · Documentation over polish.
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

// Expandable Apparatus Cards Logic
document.querySelectorAll('.dossier-toggle-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const card = this.closest('.apparatus-card');
    if (!card) return;
    const isExpanded = card.classList.toggle('is-expanded');
    this.setAttribute('aria-expanded', String(isExpanded));
    const label = this.querySelector('.btn-label');
    const symbol = this.querySelector('.toggle-symbol');
    if (label) label.textContent = isExpanded ? 'Collapse Guide' : 'Open Complete Step-by-Step Guide & Photos';
    if (symbol) symbol.textContent = isExpanded ? '−' : '＋';
    if (isExpanded) {
      toast('Opened full step-by-step guide & photos');
    }
  });
});

// Collapse button inside drawer
document.querySelectorAll('.btn-collapse-drawer').forEach(btn => {
  btn.addEventListener('click', function () {
    const card = this.closest('.apparatus-card');
    if (!card) return;
    card.classList.remove('is-expanded');
    const toggleBtn = card.querySelector('.dossier-toggle-btn');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      const label = toggleBtn.querySelector('.btn-label');
      const symbol = toggleBtn.querySelector('.toggle-symbol');
      if (label) label.textContent = 'Open Complete Step-by-Step Guide & Photos';
      if (symbol) symbol.textContent = '＋';
    }
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});

// Enable click-to-enlarge full-image lightbox for all gallery & dossier plates
initLightbox('.expanded-photo-plate img, .dossier-photo-plate img');

// Clicking media preview thumbnail also toggles expansion
document.querySelectorAll('.summary-media').forEach(media => {
  media.addEventListener('click', function () {
    const card = this.closest('.apparatus-card');
    if (!card) return;
    const toggleBtn = card.querySelector('.dossier-toggle-btn');
    if (toggleBtn) toggleBtn.click();
  });
});

// Smooth anchor scrolling & auto-expand when linking to apparatus
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const hash = this.getAttribute('href');
    const target = document.querySelector(hash);
    if (target) {
      e.preventDefault();
      // If target is an apparatus card or inside one, auto-expand it
      const card = target.classList.contains('apparatus-card') ? target : target.closest('.apparatus-card');
      if (card && !card.classList.contains('is-expanded')) {
        const toggleBtn = card.querySelector('.dossier-toggle-btn');
        if (toggleBtn) toggleBtn.click();
      }
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
