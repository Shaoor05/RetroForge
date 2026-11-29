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
    </nav>
    <a href="/index.html#contact" class="nav-contact">Contact <span>05</span></a>
  </header>

  <main>
    <!-- Bench Hero -->
    <section class="bench-hero section-shell" id="top">
      <div class="bench-hero-tag">
        <span class="dot"></span>
        <span>RETROFORGE BENCH RECORD // REV. 06</span>
        <span>·</span>
        <span>PUNE / MUMBAI</span>
      </div>

      <h1>The Workbench.</h1>
      <p class="bench-hero-lead">
        What sits on the bench, how it is powered, and why vintage superheterodynes matter. 
        Here is the hardware setup: a salvaged and repaired car cassette battery eliminator delivering a rigid <strong>19.0V DC @ 2.0 Amps</strong> primary power rail, the custom current-limiting <strong>Series Tester Board (Dim Bulb Tester)</strong> to safely resurrect vintage gear without smoke, LM2596 buck regulation, why vintage analog radios are worth rescuing, the atmospheric physics of Medium Wave and Short Wave, and active radio teardown dossiers.
      </p>

      <div class="bench-nav-strip">
        <a href="#power-setup" class="bench-nav-pill"><span>01</span> 19V 2A Power Rail</a>
        <a href="#series-tester" class="bench-nav-pill"><span>02</span> Series Tester Board</a>
        <a href="#radio-restorations" class="bench-nav-pill highlight-pill"><span>03</span> Radios Overview</a>
        <a href="#murphy-dossier" class="bench-nav-pill"><span>04</span> Murphy Mini Master</a>
        <a href="#philips-dossier" class="bench-nav-pill"><span>05</span> Philips 15A313L</a>
        <a href="#philips-minor-dossier" class="bench-nav-pill highlight-pill"><span>06</span> Philips Minor 297 <small class="pill-new">NEW</small></a>
        <a href="#why-radios" class="bench-nav-pill"><span>07</span> Why Vintage Radios?</a>
        <a href="#mw-sw" class="bench-nav-pill"><span>08</span> What is MW & SW?</a>
        <a href="/index.html" class="bench-nav-pill return-pill">← Return to Main Notebook</a>
      </div>
    </section>

    <!-- 01: Bench Apparatus & Power Instrumentation -->
    <section class="section-shell chapter" id="bench-apparatus" style="padding-top:60px;padding-bottom:70px">
      <div class="section-kicker">
        <span>01 / BENCH APPARATUS & POWER INSTRUMENTATION</span>
        <span>SALVAGED POWER RAILS, BUCK REGULATORS & MAINS LIMITING GEAR</span>
      </div>

      <div class="section-heading" style="padding-bottom:10px">
        <h2 style="font-size:clamp(40px,5.2vw,70px);color:#373f2c">
          Apparatus on the Bench.
        </h2>
        <p class="section-aside" style="max-width:340px">
          Core workbench power supplies and mains fault protection gear fabricated and rebuilt at RetroForge. Click either card to expand its full build log.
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
                Rescued from a scrap market junk bin: an authentic <strong>Original Prestige Car Cassette Battery Eliminator (2 Amps)</strong> with steel casing, pilot lamp, fuse holder, and 6V / 12V selector toggle. During initial bench testing, the secondary was delivering a high <strong>19.0V DC</strong> unloaded because the transformer secondary was wired directly to the diode bridge, completely bypassing the 6V / 12V selector switch. Below is the full diagnostic investigation, the mathematical explanation of the 19V peak, and the step-by-step rebuild into a regulated 6V & 12V 2A bench power supply.
              </p>

              <div class="summary-chips">
                <span class="summary-chip">INPUT: <strong>230V AC Mains (50 Hz)</strong></span>
                <span class="summary-chip">RAW OUTPUT: <strong>19.0V DC (Unloaded Peak)</strong></span>
                <span class="summary-chip">SWITCH: <strong>6V / 12V Selector</strong></span>
                <span class="summary-chip">BENCH TARGET: <strong>Clean 6.0V & 12.0V @ 2.0A</strong></span>
              </div>

              <button type="button" class="dossier-toggle-btn" aria-expanded="false">
                <span class="toggle-symbol">＋</span>
                <span class="btn-label">Open Complete Step-by-Step Guide & Photos</span>
              </button>
            </div>
          </div>

          <!-- Expanded Content: 19V 2A Power Supply -->
          <div class="apparatus-expanded-drawer">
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

        <!-- CARD 02: Custom Series Tester Board -->
        <article class="apparatus-card" id="series-tester">
          <div class="apparatus-header-strip">
            <span class="apparatus-kicker">APPARATUS 02 // MAINS FAULT PROTECTION</span>
            <span class="apparatus-badge badge-active">FABRICATED & IN ACTIVE SERVICE</span>
          </div>

          <div class="apparatus-summary">
            <div class="summary-media">
              <img src="/images/shaoor-soldering-bench.jpg" alt="Series Tester Board Assembly Bench" loading="lazy" />
              <div class="summary-media-tag">PLATE 02 // SERIES CURRENT LIMITER APPARATUS</div>
            </div>

            <div class="summary-content">
              <h3>Series Tester Board (Dim Bulb Current Limiter)</h3>
              <p>
                The non-negotiable first line of defense before any vintage radio meets 230V mains. When pulling 40- to 60-year-old electronics from scrap, dried filter capacitors and shorted transformer windings will pull tens of amps instantly if connected directly to mains. A series test lamp uses <strong>cold-tungsten positive temperature coefficient (PTC) physics</strong> to harmlessly absorb dead shorts, automatically clamping fault current to safe levels and preventing blown transformers, burnt traces, and fires.
              </p>

              <div class="summary-chips">
                <span class="summary-chip">INPUT: <strong>230V AC Mains</strong></span>
                <span class="summary-chip">BALLAST: <strong>40W / 60W / 100W Tungsten</strong></span>
                <span class="summary-chip">FUSE: <strong>2A Fast-Blow Ceramic</strong></span>
                <span class="summary-chip">BYPASS: <strong>Guarded Toggle Switch</strong></span>
              </div>

              <button type="button" class="dossier-toggle-btn" aria-expanded="false">
                <span class="toggle-symbol">＋</span>
                <span class="btn-label">Open Complete Step-by-Step Guide & Photos</span>
              </button>
            </div>
          </div>

          <!-- Expanded Content: Series Tester Board -->
          <div class="apparatus-expanded-drawer">
            <div class="guide-header-title">
              <span class="step-eyebrow">WORKBENCH BUILD LOG // FABRICATION & SAFETY PROCEDURES</span>
              <h4>Complete Step-by-Step Fabrication Guide</h4>
            </div>

            <div class="guide-steps-grid">
              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 01 // SUBSTRATE PREPARATION</span>
                  <h5>Seasoned Hardwood Board Machining</h5>
                  <p>
                    Selected a 1-inch thick solid seasoned teakwood baseboard (320mm × 210mm). Timber provides complete electrical insulation from grounded ESD work mats, substantial mechanical mass that stays planted when plugging heavy cords, and natural heat tolerance. Counterbored mounting holes and routed rear wire channels.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>SAFETY BASE:</strong> Non-conductive hardwood with 4 rubber vibration pads.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 02 // HARDWARE MOUNTING</span>
                  <h5>Porcelain Batten Socket & Shuttered Outlet</h5>
                  <p>
                    Mounted a heavy-duty glazed ceramic B22 batten holder (rated 250V/6A). Standard plastic sockets blister and melt when 100W bulbs stay lit under sustained fault conditions; porcelain handles 250°C heat continuously. Installed a safety-shuttered universal 3-pin AC outlet to accept plugs from any vintage radio.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>THERMAL LIMIT:</strong> Ceramic holder withstands continuous 100W/150W bulb heat.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 03 // SERIES CURRENT WIRING</span>
                  <h5>Live Series Loop & 2A Cartridge Fuse</h5>
                  <p>
                    Live mains wire passes first through a panel-mounted 2A fast-acting ceramic cartridge fuse, into the DPST master power switch, and directly into the ceramic lamp holder. The lamp is wired strictly in <em>series</em> with the Live terminal of the output socket. Neutral passes through the switch to the socket, and Earth is solidly bonded.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>WIRE SPEC:</strong> 1.5 sq mm fire-retardant copper with dual-wall heat-shrink tubing.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 04 // BYPASS SAFETY SWITCH</span>
                  <h5>Guarded Full-Mains Toggle Interlock</h5>
                  <p>
                    Wired a heavy-duty SPST toggle switch in parallel across the ceramic bulb socket, protected with an aircraft-style flip guard. In the normal down position, all current must traverse the tungsten bulb. Once the radio is proven free of shorts and idling stably, flipping the guard allows switching to direct unthrottled 230V mains for RF alignment.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>INTERLOCK:</strong> Flip-guard prevents accidental switching into full mains mode.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 05 // CONTINUITY & COLD RESISTANCE TEST</span>
                  <h5>Bench Verification Before First Power-On</h5>
                  <p>
                    Conducted full multimeter continuity checks before plugging into AC mains: confirmed 0.00Ω ground continuity to the Earth pin, verified cold filament resistance (~40Ω with a 100W bulb inserted), and confirmed infinite (&gt;50MΩ) insulation resistance between Live/Neutral and the mounting chassis.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>VERIFICATION:</strong> Ground continuity 0.00Ω; zero leakage to chassis.
                </div>
              </div>
            </div>

            <!-- Optical Diagnostics Telemetry -->
            <div style="margin-top:20px;margin-bottom:28px">
              <span class="step-eyebrow">OPTICAL TELEMETRY // HOW TO READ THE FILAMENT</span>
              <h5 style="font-size:22px;color:#3b432e;margin-top:4px;margin-bottom:14px">Filament Glow Diagnostic States</h5>

              <div class="glow-diagnostic-grid">
                <div class="glow-card alert-ok">
                  <div class="glow-indicator-head">
                    <span class="glow-bulb-icon"></span>
                    <h4>Bright Flash → Dims Down to Faint Ember or Off</h4>
                  </div>
                  <p><strong>DIAGNOSIS: EXCELLENT / HEALTHY INRUSH.</strong> The initial flash is normal capacitive charging current filling the power supply reservoir electrolytics. As capacitors reach full DC potential, current drops to quiescent idle. Radio is ready for testing.</p>
                </div>

                <div class="glow-card alert-short">
                  <div class="glow-indicator-head">
                    <span class="glow-bulb-icon"></span>
                    <h4>Blinding 100% Full Brightness (Sustained)</h4>
                  </div>
                  <p><strong>DIAGNOSIS: CATASTROPHIC DEAD SHORT.</strong> The power transformer primary is shorted, the rectifier diodes are punctured, or the main filter capacitor is dead short to ground. Shut down immediately! The series tester saved the radio from total destruction.</p>
                </div>

                <div class="glow-card">
                  <div class="glow-indicator-head">
                    <span class="glow-bulb-icon" style="background:#ff9500;box-shadow:0 0 8px #ff950066"></span>
                    <h4>Continuous Gentle Dull Orange Glow</h4>
                  </div>
                  <p><strong>DIAGNOSIS: NORMAL OPERATING LOAD.</strong> Expected when testing high-tube-count sets or class-A audio stages that draw steady idling current. The filament drops slight voltage, confirming active power draw.</p>
                </div>

                <div class="glow-card alert-pulsing">
                  <div class="glow-indicator-head">
                    <span class="glow-bulb-icon"></span>
                    <h4>Rhythmic Pulsing / Blinking Filament</h4>
                  </div>
                  <p><strong>DIAGNOSIS: MOTORBOATING OR CYCLING PROTECTION.</strong> Common in radios with open-circuit feedback decoupling capacitors (like the Philips 15A313L before repair), causing low-frequency rail oscillation or SMPS hiccup restart cycles.</p>
                </div>
              </div>
            </div>

            <div class="expanded-photo-gallery">
              <figure class="expanded-photo-plate">
                <img src="/images/shaoor-soldering-bench.jpg" alt="Shaoor at the bench wiring series safety gear" loading="lazy" />
                <figcaption>PLATE 02: Point-to-point wiring, dual-wall heat-shrink application, and continuity verification on the RetroForge series test board.</figcaption>
              </figure>
            </div>

            <table class="dossier-specs-table">
              <tr>
                <td>BASEBOARD</td>
                <td>Seasoned Solid Teak / Dense Hardwood (320 × 210 × 25 mm)</td>
              </tr>
              <tr>
                <td>LAMP HOLDER</td>
                <td>Glazed Industrial Porcelain B22 Batten Socket (250V / 6A Continuous Heat)</td>
              </tr>
              <tr>
                <td>BULB COMPLEMENT</td>
                <td>Genuine Tungsten Filament Incandescent Bulbs: 40W (170mA), 60W (260mA), 100W (435mA)</td>
              </tr>
              <tr>
                <td>OUTPUT OUTLET</td>
                <td>Heavy-Duty Shuttered 3-Pin Universal AC Socket with Phosphor Bronze Contacts</td>
              </tr>
              <tr>
                <td>PRIMARY FUSE</td>
                <td>5 × 20 mm Fast-Acting Ceramic Cartridge Fuse (2.0A / 250V)</td>
              </tr>
              <tr>
                <td>BYPASS INTERLOCK</td>
                <td>250V / 15A SPST Toggle Switch with Aircraft Safety Flip-Cover</td>
              </tr>
              <tr>
                <td>WIRING</td>
                <td>1.5 sq mm Fire-Retardant Copper with Dual-Wall Adhesive Polyolefin Sleeving</td>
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
            <span class="apparatus-kicker">RADIO 01 // 1968 GERMANIUM SUPERHET</span>
            <span class="apparatus-badge badge-diag">DIAGNOSING FILTERING STAGES</span>
          </div>

          <div class="apparatus-summary">
            <div class="summary-media">
              <img src="/images/murphy-mini-master-4-front.jpg" alt="Murphy Mini Master 4 Front Dial" loading="lazy" />
              <div class="summary-media-tag">PLATE 03 // MURPHY MINI MASTER 4 DIAL</div>
            </div>

            <div class="summary-content">
              <h3>Murphy Mini Master 4 (1968 Sinus Chassis)</h3>
              <p>
                A classic late-1960s Indian transistor portable manufactured under licence from Murphy Radio UK. Features a discrete Germanium transistor complement, air-spaced tuning gang capacitor, and the famous high-efficiency Sinus driver. The power supply section tests clean and stable on the bench (delivering solid 6.0V DC with zero rail sag), but degraded decoupling electrolytics are causing DC bias drift, background hum, and suppressing the local oscillator on SW. Currently systematically recapping intermediate filtering stages.
              </p>

              <div class="summary-chips">
                <span class="summary-chip">CHASSIS: <strong>Murphy India Sinus</strong></span>
                <span class="summary-chip">BANDS: <strong>MW (200–550m) & SW (16–60m)</strong></span>
                <span class="summary-chip">POWER SUPPLY: <strong>6.0V DC Rail (Tested Good)</strong></span>
                <span class="summary-chip">DRIVER: <strong>3Ω Tropic Proof Alnico</strong></span>
              </div>

              <button type="button" class="dossier-toggle-btn" aria-expanded="false">
                <span class="toggle-symbol">＋</span>
                <span class="btn-label">Open Complete Step-by-Step Guide & Photos</span>
              </button>
            </div>
          </div>

          <!-- Expanded Content: Murphy Mini Master 4 -->
          <div class="apparatus-expanded-drawer">
            <div class="guide-header-title">
              <span class="step-eyebrow">RESTORATION LOG // COMPONENT-LEVEL DIAGNOSTICS</span>
              <h4>Complete Step-by-Step Restoration Guide</h4>
            </div>

            <div class="guide-steps-grid">
              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 01 // TEARDOWN & PRESERVATION</span>
                  <h5>Casing Separation & Chassis Inspection</h5>
                  <p>
                    Extracted the steel chassis from its original fitted leather carrying case. Blew out half a century of accumulated lint and oxidized dust with dry compressed air. Inspected the phenolic paper PCB for stress cracks around mounting screws and verified ferrite rod coil leads are intact.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>CHASSIS CONDITION:</strong> Bakelite and leather preserved; phenolic PCB structurally sound.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 02 // POWER SUPPLY VERIFICATION</span>
                  <h5>DC Rail Regulation & Isolation Test</h5>
                  <p>
                    Connected the chassis battery leads to the bench 19V 2A power rail stepped down to exact 6.0V DC via the LM2596 buck converter. The power supply section tests clean and stable with solid 6.0V DC rail under active resistive load, ruling out transformer or primary power failure.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>POWER STATUS:</strong> Primary rail confirmed healthy and stable (6.0V DC).
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 03 // FILTERING RECAP DIAGNOSIS</span>
                  <h5>Tracing DC Bias Drift & Hum</h5>
                  <p>
                    Probing the intermediate frequency (IF) amplifier and audio driver stages revealed severe DC bias drift. Degraded electrolytic decoupling capacitors have dried up, introducing power rail ripple that modulates into audio hum and quenches the local oscillator on Short Wave. Currently desoldering and replacing aged filter electrolytics.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>IN PROGRESS:</strong> Systematic recapping of dried stage decoupling capacitors.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 04 // RF ALIGNMENT & TUNER FLUSH</span>
                  <h5>Air Gang Cleaning & 455 kHz IF Peaking</h5>
                  <p>
                    Cleaned the interleaved brass plates of the air-dielectric variable tuning capacitor with contact cleaner to cure scratchy tuning. Once decoupling recapping is finalized, 455 kHz intermediate frequency transformer cans will be peaked using an RF signal generator and audio output meter.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>TUNING TARGET:</strong> 455 kHz IF peaking on MW (200–550m) and SW (16–60m).
                </div>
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
            <span class="apparatus-kicker">RADIO 02 // 1982 DUAL-POWER SUPERHET</span>
            <span class="apparatus-badge badge-active">RESTORED & ALIGNED</span>
          </div>

          <div class="apparatus-summary">
            <div class="summary-media">
              <img src="/images/philips-philetta-front.jpg" alt="Philips 15A313L Philetta Front Panel" loading="lazy" />
              <div class="summary-media-tag">PLATE 05 // RESTORED FRONT PANEL</div>
            </div>

            <div class="summary-content">
              <h3>Philips 15A313L Philetta Multi-Band Radio</h3>
              <p>
                An early-1980s dual-power portable superhet receiver featuring an integrated 230V AC mains step-down transformer and internal DC battery bay, with an auxiliary IC daughterboard and multi-band RF front-end. Arrived dead on AC mains due to fractured secondary transformer leads at the casing hinge; running on battery produced severe audio "motorboating" oscillation. Both faults have been successfully resolved on the bench.
              </p>

              <div class="summary-chips">
                <span class="summary-chip">CHASSIS: <strong>Philips Dual-Power Portable</strong></span>
                <span class="summary-chip">BANDS: <strong>MW / SW1 / SW2 / FM</strong></span>
                <span class="summary-chip">POWER: <strong>230V AC Mains + DC Battery Bay</strong></span>
                <span class="summary-chip">STATUS: <strong>Hinge Harness & Motorboating Cured</strong></span>
              </div>

              <button type="button" class="dossier-toggle-btn" aria-expanded="false">
                <span class="toggle-symbol">＋</span>
                <span class="btn-label">Open Complete Step-by-Step Guide & Photos</span>
              </button>
            </div>
          </div>

          <!-- Expanded Content: Philips 15A313L -->
          <div class="apparatus-expanded-drawer">
            <div class="guide-header-title">
              <span class="step-eyebrow">RESTORATION LOG // FATIGUE REPAIR & RF PEAKING</span>
              <h4>Complete Step-by-Step Repair Guide</h4>
            </div>

            <div class="guide-steps-grid">
              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 01 // SPLIT CLAMSHELL TEARDOWN</span>
                  <h5>Disassembly & Hinge Fatigue Tracing</h5>
                  <p>
                    Split the two housing halves by removing recessed cabinet screws. Traced the dead mains failure to the rear power transformer secondary leads: decades of opening and closing the clamshell hinge had fatigued and completely severed the copper wiring at the pivot point.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>DIAGNOSIS:</strong> Complete copper fatigue fracture at casing pivot joint.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 02 // REWIRING THE CASING PIVOT</span>
                  <h5>Flexible Stranded Wire & Stress-Relief Loop</h5>
                  <p>
                    Desoldered the severed brittle wires. Resoldered new high-flexibility stranded silicone wire across the hinge pivot, insulated each joint with dual-wall heat-shrink tubing, and engineered a curved stress-relief service loop so future opening and closing cannot place tension on the solder lugs.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>REPAIR:</strong> High-flex stranded wiring + stress-relief loop installed.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 03 // CURING AUDIO MOTORBOATING</span>
                  <h5>Replacing Feedback Loop Bypass Capacitor</h5>
                  <p>
                    When operated on DC battery, the receiver suffered violent low-frequency "motorboating" audio oscillation. Traced this rail instability to an open-circuit electrolytic bypass capacitor in the audio amplifier feedback loop. Replaced the failed capacitor, instantly restoring clear, undistorted audio across all volume levels.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>STABILIZED:</strong> Feedback rail stabilized; motorboating permanently eliminated.
                </div>
              </div>

              <div class="guide-step-card">
                <div>
                  <span class="step-eyebrow">STEP 04 // RF COIL PEAKING & TRACKING</span>
                  <h5>Aligning MW Ferrite Rod & SW Inductors</h5>
                  <p>
                    Slid and locked the ferrite loopstick coil position on Medium Wave for maximum signal gain at 600 kHz, then peaked the oscillator trimmer at 1400 kHz. Tuned local oscillator coils across SW1 and SW2 bands for sharp, selective international shortwave reception.
                  </p>
                </div>
                <div class="step-field-note">
                  <strong>ALIGNMENT:</strong> Sharp tracking and high sensitivity across MW and SW bands.
                </div>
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
            <span class="apparatus-badge badge-intake">ACQUIRED · INTAKE & PRE-OPENING ASSESSMENT</span>
          </div>

          <div class="apparatus-summary">
            <div class="summary-media">
              <img src="/images/philips-minor-297-front.jpg" alt="Philips Minor 297 Two-Band Mains Receiver front faceplate" loading="lazy" />
              <div class="summary-media-tag">PLATE 06 // PHILIPS MINOR 297 INTAKE</div>
            </div>

            <div class="summary-content">
              <h3>Philips Minor 297 Two-Band Mains Receiver (c. 1970s)</h3>
              <p>
                Recently acquired from a vintage scrap seller: an authentic <strong>Philips Minor 297</strong> two-band mains radio manufactured in India circa the mid-to-late 1970s. The unit is in complete, unrestored condition and is <strong>yet to be opened</strong>. Featuring a 230V AC mains-powered superheterodyne architecture with Medium Wave (MW) and Short Wave (SW) bands, horizontal acoustic loudspeaker grille, and front-panel analog controls for Volume/Power, Band selection, and Station tuning. Below is the full intake dossier, historical context, anticipated internal architecture, and the non-destructive bench protocol prepared for opening and testing.
              </p>

              <div class="summary-chips">
                <span class="summary-chip">ORIGIN: <strong>Philips India Ltd. (c. 1970s)</strong></span>
                <span class="summary-chip">CIRCUIT: <strong>2-Band Superheterodyne (MW/SW)</strong></span>
                <span class="summary-chip">POWER: <strong>230V AC Mains Operation</strong></span>
                <span class="summary-chip">STATUS: <strong>Acquired · Yet to be Opened</strong></span>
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
  </main>

  <footer class="site-footer" style="padding:40px 72px 30px;background:#eeeadb">
    <a class="footer-brand" href="/index.html">
      <img src="/images/retroforge-logo.png" alt="RetroForge Lab Logo" class="footer-logo-img" />
      <span>retroforge</span>
    </a>
    <span>SHAOOR AHMAD // ELECTRONICS & RADIO RESTORATION</span>
    <a class="back-top" href="#top">BACK TO TOP</a>
    <div class="demo-notice">
      RetroForge Bench Record · Shaoor Ahmad · B.Tech Electronics & Telecommunication (VIIT Pune) · Documentation over polish.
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
