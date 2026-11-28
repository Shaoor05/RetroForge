// Authentic profile and bench archives for Shaoor Ahmad / RetroForge

export const profile = {
  name: 'Shaoor Ahmad',
  firstName: 'Shaoor',
  initials: 'RF',
  personalInitials: 'SA',
  brand: 'RetroForge',
  role: 'Electronics & Telecommunication Engineer',
  subrole: 'Fourth-Year B.Tech EnTC Student · Vintage Radio Restorer & Maker',
  intro: "I take apart things other people throw away — radios, phones, tape decks from the 1940s to the 2000s — and figure out what's inside them. This is my notebook: authentic superhet teardowns, salvaged bench power units, and lessons from the workbench.",
  about: "I'm a fourth-year Electronics & Telecommunication engineering student based in Pune / Mumbai. Outside of coursework, I go looking for old, broken electronics — scrap markets, junkyards, things people are throwing out — and try to figure out what's wrong with them and fix it.",
  philosophy: "I'm not an expert. I'm a few years into a hobby that started with curiosity about what's actually inside these things, and most of what I know I've learned from getting it wrong first. RetroForge is where I document that process — the repairs that worked, the ones that didn't, and the bench apparatus I build along the way.",
  email: 'shaoorahmad25@gmail.com',
  upiId: 'shaoor.retroforge@upi',
  github: '',
  linkedin: '',
  location: 'Pune / Mumbai, India',
  status: 'Diagnosing Murphy filtering stages & aligning Philips 15A313L',
};

export const projects = [
  {
    id: 'murphy',
    number: '01',
    code: 'RF-01',
    title: 'Murphy Mini Master 4',
    subtitle: '1968 Sinus chassis transistor superhet — power supply good, diagnosing filtering issues.',
    category: 'VINTAGE RF / RESTORATION',
    year: 1968,
    decade: '1960s',
    tags: ['Superhet RF', 'Germanium', 'Filtering Stages', '455 kHz IF'],
    color: 'sage',
    heroImage: '/images/murphy-mini-master-4-front.jpg',
    images: [
      {
        url: '/images/murphy-sinus-internal-chassis.jpg',
        caption: 'Chassis interior showing Murphy India Sinus 3-Ohm speaker, ferrite loopstick aerial, IF cans & discrete germanium transistor stages.',
      },
      {
        url: '/images/murphy-mini-master-4-front.jpg',
        caption: 'Front tuning scale with Medium Wave / Short Wave logging dial and original restored leather protective case.',
      },
    ],
    specs: {
      Chassis: 'Murphy India Sinus Transistor Superheterodyne',
      Bands: 'Medium Wave (MW 200–550m) & Short Wave (SW 16–60m)',
      Speaker: 'Murphy India Sinus 3-Ohm Tropic Proof Alnico Driver',
      IFFrequency: '455 kHz Intermediate Frequency',
      Aerial: 'Internal high-Q Ferrite Rod Aerial + External SW Wire Tap',
      PowerSupplyStatus: 'Power supply rail tested clean & stable (6.0V DC)',
      Diagnostics: 'Filtering issues: investigating rail ripple & dried decoupling capacitors',
    },
    description: 'Rescued from a scrap market with severe static, weak scratchy reception on MW, and intermittent audio. Bench measurements confirm the power supply section itself is in good working order and delivers clean voltage, but the chassis exhibits persistent filtering problems across intermediate decoupling stages.',
    challenge: 'While the power supply rail tests solid, aged electrolytic filtering capacitors and drifting paper decouplers are failing to isolate stage ripple, causing DC bias drift, audio hash, and suppressing the local oscillator on SW.',
    approach: 'Isolated the power supply stage to verify clean 6V rail regulation under load. Tracing downstream filter caps across the IF amplifier and audio driver stages, flushing the air-gang variable capacitor, and systematically replacing degraded filter electrolytics.',
    notes: [
      'Power supply section tested good and stable under bench load',
      'Diagnosing filtering problems: replacing degraded decoupling capacitors',
      'Murphy India Sinus 3Ω driver & 455 kHz IF alignment in progress',
    ],
  },
  {
    id: 'philips',
    number: '02',
    code: 'RF-02',
    title: 'Philips 15A313L Philetta Multi-Band Radio',
    subtitle: '1982 portable dual-power superhet — repaired mains hinge fatigue & cured rail motorboating.',
    category: 'ANALOG / POWER & RF',
    year: 1982,
    decade: '1980s',
    tags: ['Philips Philetta', '15A313L', 'Mains Transformer', 'Audio Feedback', 'Teardown'],
    color: 'sand',
    heroImage: '/images/philips-philetta-front.jpg',
    images: [
      {
        url: '/images/philips-philetta-front.jpg',
        caption: 'Philips Philetta multi-band front panel showing speaker grille, vertical SW1/SW2/MW tuning scale, flywheel tuning knob, and original Philetta badge.',
      },
      {
        url: '/images/philips-radio-teardown-open.jpg',
        caption: 'Philips 15A313L split clamshell teardown showing integrated mains transformer in rear casing, battery bay, and main RF/Audio PCB.',
      },
      {
        url: '/images/philips-radio-rf-pcb-detail.jpg',
        caption: 'Detailed view of Philips 15A313L PCB showing ferrite antenna bar, local oscillator coils, ceramic filter, and auxiliary IC daughterboard.',
      },
    ],
    specs: {
      Model: 'Philips 15A313L Multi-Band Receiver',
      Chassis: 'Philips Dual-Power Portable Superheterodyne',
      PowerSupply: 'Internal 230V AC Mains Step-Down Transformer + DC Battery Bay',
      AerialSystem: 'Ferrite Rod Loopstick Antenna + Telescopic SW Lead',
      Circuitry: 'Discrete RF Front-End + Monolithic Audio/IF IC Sub-board',
      Speaker: 'Permanent Magnet Dynamic 4-Ohm Loudspeaker',
    },
    description: 'Dead on AC mains due to severed internal transformer wiring at the casing hinge; running on DC battery produced severe motorboating oscillation and distorted output.',
    challenge: 'Mechanical fatigue severed the AC transformer secondary wire at the casing pivot point. An open-circuit filter capacitor in the audio feedback loop caused rail instability and motorboating.',
    approach: 'Split the two housing shells, resoldered and heat-shrunk the power transformer hinge leads. Replaced the dried rail bypass capacitor to eliminate oscillation and reflowed cracked solder joints around the headphone jack and audio IC.',
    notes: [
      'Philips 15A313L dual-power internal transformer wiring restored',
      'Eliminated audio motorboating by rebuilding the feedback decoupling rail',
      'Reinforced casing pivot wiring to prevent repeated mechanical fatigue',
    ],
  },
  {
    id: 'panasonic',
    number: '03',
    code: 'RF-03',
    title: 'Panasonic Cordless Handset',
    subtitle: '2002 DECT 6.0 1.9 GHz telephony teardown, keypad carbon matrix restoration.',
    category: 'TELEPHONY / RF',
    year: 2002,
    decade: '2000s',
    tags: ['DECT 6.0', 'Carbon Keypad Matrix', 'ASIC Baseband', 'Display Flex'],
    color: 'rose',
    heroImage: '/images/panasonic-phone-teardown.jpg',
    images: [
      {
        url: '/images/panasonic-phone-teardown.jpg',
        caption: 'Chassis separated into 3 tiers: Rear housing with earpiece driver, central PCB with LCD & keypad carbon contacts matrix, and front faceplate with silicone rubber dome membrane.',
      },
    ],
    specs: {
      Standard: 'DECT 6.0 Digital Enhanced Cordless Telecommunications',
      Frequency: '1.9 GHz Band Handset & Base Station Transceiver',
      Display: 'Monochrome Segmented Backlit LCD with Ribbon Cable',
      Keypad: 'Conductive Carbon Pill Elastomeric Silicone Dome Matrix',
      Earpiece: '32-Ohm Dynamic Transducer Driver with Strain-Relief Clip',
    },
    description: 'Opened up the cordless handset casing to diagnose keypad unresponsiveness and intermittent audio during calls, separating the 3-tier internal architecture.',
    challenge: 'Skin oil and oxidation degraded the conductive carbon pill contacts beneath the silicone rubber dome keys, causing erratic button presses and high contact resistance.',
    approach: 'Cleaned carbon keypad contact pads and PCB traces with 99% isopropyl alcohol, restored tactile bounce to the dome switches, and inspected the LCD flex ribbon bonding.',
    notes: [
      'Full 3-tier teardown: casing, display PCB, and silicone dome matrix',
      'Carbon contact impedance restored with isopropyl alcohol treatment',
      'Dynamic transducer leads inspected and strain-relief clip reseated',
    ],
  },
];

export const journey = [
  {
    date: '2021 — PRESENT',
    type: 'STUDY',
    title: 'B.Tech in Electronics & Telecommunication',
    place: 'Fourth-Year Undergraduate · Pune / Mumbai',
    description: 'Coursework in analog circuits, digital communications, RF propagation, microprocessor architecture, and signal processing. Practical bench lab work focused on circuit analysis and laboratory test equipment.',
  },
  {
    date: '2023 — PRESENT',
    type: 'BENCH',
    title: 'RetroForge Hardware Lab & Teardowns',
    place: 'Scrap Market Salvage & Component-Level Diagnostics',
    description: 'Rescuing vintage electronics from junkyards and scrap dealers. Component-level fault tracing, electrolytic recapping, RF alignment, and documenting failure modes across 1940s–2000s apparatus.',
  },
  {
    date: '2024 — PRESENT',
    type: 'APPARATUS',
    title: 'Workbench Power & Diagnostic Instrumentation',
    place: 'Salvaged 19V 2A Eliminator PSU & LM2596 Buck Regulation',
    description: 'Rebuilding a salvaged car cassette battery eliminator into a dedicated 19V 2A DC bench power unit. Regulating precision voltages with LM2596 step-down modules for delicate Germanium transistor biasing.',
  },
  {
    date: '2024 — PRESENT',
    type: 'APPARATUS',
    title: 'Series Tester Board (Dim Bulb Limiter) Build',
    place: 'Mains Safety Apparatus & Non-Destructive Fault Testing',
    description: 'Designing and fabricating a dedicated wooden series test lamp board with tungsten filament bulb sockets and bypass switching. Essential protection preventing catastrophic shorts when firing up newly acquired vintage radios.',
  },
];

export const hobbies = [
  {
    id: 'camera',
    title: 'Scrap market salvage',
    label: 'CHOR BAZAAR & JUNK RUNS / PUNE-MUMBAI',
    text: 'Early mornings digging through street stalls, scrap piles, and surplus electronic bins. Looking for heavy steel chassis, vintage Bakelite radios, and salvageable transformers with good iron cores.',
  },
  {
    id: 'vinyl',
    title: 'Tape heads & inductors',
    label: 'MAGNETIC AUDIO / REEL & CASSETTE',
    text: 'Cracking open inductive cassette adapters and servicing mechanical tape transports. Rebuilding broken strain reliefs, rewiring inductive heads, and keeping analog audio gear alive.',
  },
  {
    id: 'mountain',
    title: 'On lifted pads & heat',
    label: 'FIELD NOTE / DESOLDERING LESSONS',
    text: 'Spent two hours lifting a pad clean off a 1990s PCB trying to remove a capacitor with too much heat. Switched to quality copper wick and flux. Every mistake is documented so it doesn\'t happen twice.',
  },
];

export const benchGallery = [
  {
    url: '/images/prestige-eliminator-chassis-cased.jpg',
    title: 'Prestige Car Cassette Battery Eliminator',
    subtitle: 'Original steel case with pilot lamp, fuse holder, and 6V / 12V selector toggle switch.',
  },
  {
    url: '/images/prestige-eliminator-internal-wiring.jpg',
    title: 'Eliminator Internal Wiring & Bridge Bypass',
    subtitle: 'Secondary windings directly bridged to rectifier, bypassing the 6V / 12V switch and outputting 19V peak.',
  },
  {
    url: '/images/prestige-eliminator-open-chassis.jpg',
    title: 'Eliminator Chassis & Transformer Geometry',
    subtitle: 'Laminated iron step-down transformer with multi-tap secondary windings mounted in steel enclosure.',
  },
  {
    url: '/images/shaoor-soldering-bench.jpg',
    title: 'Point-to-Point Soldering & Prototyping',
    subtitle: 'Shaoor at the bench wiring custom circuitry with flux smoke & schematic checks.',
  },
  {
    url: '/images/murphy-sinus-internal-chassis.jpg',
    title: 'Murphy India Sinus Radio Teardown',
    subtitle: 'Chassis interior: 3Ω Sinus loudspeaker, ferrite rod aerial, IF transformers & germanium stages.',
  },
  {
    url: '/images/philips-radio-teardown-open.jpg',
    title: 'Philips 15A313L Multi-Band Disassembly',
    subtitle: 'Clamshell housing opened to expose internal mains transformer, battery bays, and RF tuning PCB.',
  },
  {
    url: '/images/murphy-mini-master-4-front.jpg',
    title: 'Murphy Mini Master 4 Dial & Leather Casing',
    subtitle: 'Vintage MW/SW dial glass restored alongside its original protective leather casing.',
  },
  {
    url: '/images/panasonic-phone-teardown.jpg',
    title: 'Panasonic Cordless Phone Handset',
    subtitle: 'Full 3-piece handset teardown inspecting carbon keypad membrane, LCD controller & baseband ASIC.',
  },
  {
    url: '/images/philips-radio-rf-pcb-detail.jpg',
    title: 'Philips 15A313L RF PCB Detail',
    subtitle: 'Detailed view of PCB showing ferrite antenna bar, local oscillator coils, ceramic filter & IC board.',
  },
];

export const benchEquipment = [
  {
    id: 'psu-19v',
    title: 'Prestige 19V 2A Car Cassette Eliminator Bench Supply',
    category: 'BENCH POWER SUPPLY',
    origin: 'Prestige Car Cassette Battery Eliminator (Scrap Salvage Rebuild)',
    specs: 'Input: 230V AC Mains · Switch: 6V / 12V Selector · Output: 19.0V DC (Unloaded) → Buck Regulated 6.0V & 12.0V @ 2.0A',
    description: 'Rescued from a scrap market junk bin. Found the transformer secondary directly wired to the bridge rectifier (bypassing the 6V/12V switch) and outputting 19V DC peak. Diagnosed peak AC charging, re-established switch taps, and added buck regulation for safe bench use.',
    status: 'Repaired & In Active Service (2A Continuous)',
  },
  {
    id: 'lm2596-buck',
    title: 'LM2596 DC-DC Step-Down Buck Converter',
    category: 'VOLTAGE REGULATION',
    origin: 'Bench Module with Precision Multiturn Trimmer',
    specs: 'Input: 19V DC · Output: 1.25V – 18V Variable · 3A Peak',
    description: 'Steps down the 19V supply to target voltages required by vintage sets: 6.0V DC for the Murphy Mini Master 4, 9V DC for portable superhets, and low-voltage bias rails for Germanium stages.',
    status: 'Calibrated & In Active Service',
  },
  {
    id: 'series-tester',
    title: 'Series Tester Board (Dim Bulb Limiter)',
    category: 'MAINS SAFETY & CURRENT LIMITING',
    origin: 'Custom Hardwood Fabricated Bench Unit',
    specs: '230V AC Mains · Tungsten Filament Bulbs (40W/60W/100W) · Shuttered Output Socket · Safe Bypass Switch',
    description: 'A life-saving workbench apparatus that limits catastrophic fault current when powering unknown or repaired vintage radios. Prevents blown transformer windings, destroyed components, and fires.',
    status: 'Fabrication & Video Build in Documentation',
  },
  {
    id: 'rf-tools',
    title: 'RF Alignment & Diagnostic Probe Kit',
    category: 'TEST & MEASUREMENT',
    origin: 'Bench Test Equipment',
    specs: '455 kHz RF Signal Injection · Audio Signal Tracer · Digital Multimeter',
    description: 'Used for peaking intermediate frequency (IF) transformer cans, checking local oscillator oscillation, and tracing audio stages from detector diodes through class-B output push-pull drivers.',
    status: 'In Active Service',
  },
];
