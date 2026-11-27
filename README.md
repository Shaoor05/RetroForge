# RetroForge

The personal electronics engineering notebook, apparatus teardowns, and maker portfolio of **Shaoor Ahmad** (Fourth-Year B.Tech Electronics & Telecommunication Engineering student, Pune / Mumbai).

Built around an interactive 3D analog oscilloscope and an engineering field journal: cream paper, olive hardware, brass details, editorial typography, and authentic workbench photography.

## What is RetroForge?

> *"I take apart things other people throw away — radios, phones, tape decks from the 1940s to the 2000s — and figure out what's inside them. Documentation over polish."*

- **01. Murphy Mini Master 4 (1968)**: Rescued transistor superheterodyne, recapped dried electrolytic stages, serviced air tuning gang, and peaked 455 kHz IF cans.
- **02. Philips Multi-Band Radio (1982)**: Portable dual-power superhet teardown, repaired fatigue fracture at mains transformer casing hinge, and cured audio rail motorboating oscillation.
- **03. Bare-IC Computer (Ongoing)**: Building a working 8-bit computer from individual 74LS-series logic ICs and 555 timers without microcontrollers.
- **04. Panasonic Cordless Handset (2002)**: Full 3-tier teardown, carbon matrix keypad restoration, and display flex inspection.
- **Field Notes & Junk Salvage**: Chor Bazaar & scrap market runs, lessons on lifted pads and desoldering, and analog audio tape heads.

## Run locally

```bash
npm install
npm run dev
```

To build a static production version:

```bash
npm run build
npm run preview
```

The compiled output is located in `dist/`.

## Features

- **Interactive 3D Analog Oscilloscope**: Built with Three.js. Drag the cabinet or use arrow keys to rotate it in 3D space, tune the frequency via the rotary slider or physical dial, switch waveforms (sine, triangle, square), toggle power, and inspect the custom faceplate with RetroForge markings.
- **Authentic Workbench & Teardown Photography**: High-resolution photography of point-to-point PCB soldering, internal Sinus chassis, RF tuning PCB details, and multi-tier telephone disassemblies.
- **Apparatus Case Study Modals**: Complete technical specs, teardown photos, failure analysis, and working repair logs.
- **Field Journal & Interactive Notes**: Lifting cards revealing field notes, scrap market salvage logs, and bench lessons.
- **Calibration Loader**: Vintage laboratory calibration sweep synchronized with font loading and shader initialization.
- **Contact & Junk Intake**: Direct inbox correspondence and quick UPI support integration (`shaoor.retroforge@upi`).
- **Accessible & Responsive**: Keyboard navigable, reduced-motion preferences honored, and tested across mobile, tablet, and desktop viewports.
