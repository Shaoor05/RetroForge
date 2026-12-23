# Shaoor Ahmad

**Hardware, Electronics & RF Engineering**  
Pune, India · `[+91-XXXXXXXXXX]` · `shaoor.retroforge@gmail.com`  
LinkedIn: [linkedin.com/in/shaoor-ahmad-438473289](https://www.linkedin.com/in/shaoor-ahmad-438473289/) · GitHub: [github.com/Shaoor05/RetroForge](https://github.com/Shaoor05/RetroForge)

---

## Summary
Electronics & Telecommunication Engineering undergraduate (VIIT, 2023–Present) with hands-on experience in component-level hardware diagnostics, superheterodyne RF receivers, linear-to-buck bench power supply reconstruction, and oscilloscope FFT analysis. Founder of **RetroForge**, a technical hardware archive documenting real-world fault tracing, schematic-less reverse engineering, and analog circuit repair.

---

## Education
**Bachelor of Technology (B.Tech) in Electronics & Telecommunication Engineering**  
Vishwakarma Institute of Information Technology (VIIT), Pune | `2023 – Present (Expected 2027)`  
- **Relevant Coursework:** Analog Circuit Design, Digital Systems, Signals & Communications, RF Fundamentals, Microcontrollers  
- **Academic Standing:** `[CGPA: X.XX / 10.0]`

---

## Technical Skills
- **Test & Measurement:** Tektronix TBS1102C 100 MHz Digital Oscilloscope (FFT Spectrum Analysis, Time-Domain Probing), Digital Multimeter (Continuity, Isolation, Cold DC Resistance), 10Ω 50W Dummy Load Burn-In Testing
- **Analog, Power & RF:** Superheterodyne Receiver Architecture, 455 kHz IF Stages, Ferrite Rod Loopstick & Local Oscillator Alignment, Bridge Rectification, Low-ESR Filtering, LM2596 DC-DC Buck Regulation, Germanium & Analog Audio Stages
- **Repair & Prototyping:** Schematic-less Back-Tracing, Through-Hole & Point-to-Point Soldering, PCB Trace Bridging, Electrolytic Recapping, Electro-Mechanical Servicing
- **Web & Documentation:** JavaScript (ES Modules), HTML5, CSS3, Git

---

## Hardware & RF Engineering Projects

### Salvaged 19V 2A Linear-to-Buck Bench Power Supply | *RetroForge Lab*
- Rescued an abandoned Prestige 2A car cassette battery eliminator; diagnosed a 19.0V DC unloaded peak anomaly ($V_{DC} = V_{AC\text{ RMS}} \times \sqrt{2} - 2V_d$) and identified a miswired transformer secondary bypassing the 6V/12V selector toggle.
- Rewired multi-tapped secondary windings, bridged fractured PCB traces with 22AWG tinned bus wire, and upgraded reservoir filtering to low-ESR 2200µF/35V 105°C electrolytics.
- Integrated an LM2596 buck converter with an external 10-turn precision cermet potentiometer for drift-free 6.0V & 12.0V @ 2.0A continuous output (`<15 mV RMS` ripple verified under a 45-minute 10Ω 50W dummy load test).

### Philips 15A313L Philetta Multi-Band Radio Restoration | *1982 Dual-Power Superhet*
- Performed a full clamshell teardown without schematics; cleared mechanical tuning-cord obstructions, reconnected the variable capacitor gauge, and repaired damaged power wiring.
- Manually back-traced a disconnected volume potentiometer and integrated power switch directly to the audio/IF IC pins, restoring grounding integrity and MW/SW1/SW2/FM reception.

### Oscilloscope Signal Capture & FFT Harmonic Analysis | *Tektronix TBS1102C*
- Conducted real-time FFT spectrum analysis (Hamming window, dBV RMS) and dual-channel time-domain probing on a 100 MHz Tektronix TBS1102C oscilloscope to inspect harmonic distortion, oscillator drift, and audio-stage frequency response.

### Murphy Mini Master 4 Superheterodyne Diagnostics | *1968 Germanium Receiver*
- Replaced damaged power cabling from a prior failed repair on a 1968 Murphy India Sinus 3Ω chassis (MW 200–550m / SW 16–60m) and powered cleanly via R20P 1.5V D-cells.
- Structured stage-by-stage noise isolation from the audio driver back through the 455 kHz IF cans and local oscillator.

### Panasonic DECT 6.0 Cordless Handset Teardown | *1.9 GHz Telephony*
- Disassembled the 3-tier handset architecture (driver housing, LCD/ASIC baseband PCB, elastomeric keypad membrane); restored oxidized conductive carbon pill contacts with 99% isopropyl alcohol and verified 32Ω earpiece transducer continuity.

---

## Experience & Leadership

### Founder & Hardware Documenter — RetroForge | *2026 – Present*
- Created **RetroForge**, an open hardware engineering notebook and web archive documenting vintage RF teardowns, power supply rebuilds, and component-level failure analysis.

### Independent Scrap Salvage & Street Workshop Mentorship | *2024 – Present*
- Conducted hands-on fault diagnostics alongside a veteran roadside electronics technician, translating practical radio and tape-transport troubleshooting into systematic engineering documentation.
