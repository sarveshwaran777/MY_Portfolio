import { PORTFOLIO_ASSETS, type AssetEntry } from '../config/assets';

export interface AboutBlock {
  number: string;
  code: string;
  title: string;
  description: string;
}

export type ProjectStatusStage =
  | 'Built Web GCS Prototype · Open-Source Repository'
  | 'Digital Twin Platform Built · Hardware Telemetry Verification In Progress'
  | 'Full-Stack Web MVP Built · Swiggy MCP Mock Boundary'
  | 'Hardware Assembled · Live Telemetry In Progress'
  | 'Product Concept & MVP Specification'
  | 'Prototype Development'
  | 'Hardware Prototype / Development'
  | 'Hardware Built · Backend & Dashboard Partially Developed'
  | 'Hackathon-Ready Prototype';

export interface FalconzMilestoneStatus {
  label: string;
  state: 'Assembled' | 'In Progress' | 'Pending Verification' | 'Needs Validation' | 'Planned';
  detail: string;
}

export type SchematicKind =
  | 'ground-control'
  | 'falconz'
  | 'campuspass'
  | 'floatchat'
  | 'dustrix'
  | 'plant-health'
  | 'statusguard';

export interface ProjectData {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  shortDescription: string;
  problem: string;
  solution?: string;
  contribution: string[];
  role?: string;
  statusLabel: ProjectStatusStage;
  statusNote: string;
  proofSummary: string;
  schematicKind: SchematicKind;
  repoUrl?: string;
  repoLabel?: string;
  technologies: string[];
  coverAsset: AssetEntry;
  galleryAssets?: AssetEntry[];
  aspectHint: 'wide' | 'portrait' | 'square' | 'landscape';
  isFeaturedFirst?: boolean;
  isFlagship?: boolean;
  hardware?: string[];
  dataPipeline?: string[];
  telemetryParameters?: string[];
  dashboardVision?: string[];
  aiDirection?: string;
  engineeringChallenge?: string;
  lessonsLearned?: string[];
  milestoneChecklist?: FalconzMilestoneStatus[];
  features?: string[];
  plannedIntegrations?: string[];
  sharedComponentNote?: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  pinCount: string;
  category: string;
  proficiency: 'Intermediate–Advanced' | 'Intermediate' | 'Beginner–Intermediate';
  summary: string;
  items: {
    name: string;
    proficiency: 'Intermediate–Advanced' | 'Intermediate' | 'Beginner–Intermediate';
  }[];
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  achievement: string;
  date?: string;
  organiser?: string;
  highlight: string;
  asset: AssetEntry;
  proofUrl?: string;
}

export interface LeadershipStat {
  id: string;
  numericValue: number;
  metric: string;
  label: string;
  context: string;
}

export const HERO_CONTENT = {
  concept: 'FROM CIRCUIT TO FLIGHT',
  intro: "HELLO, I'M SARVESHWARAN.",
  supportingStatement:
    'Engineering ideas into meaningful digital and physical experiences.',
  description:
    'B.E. Electrical and Electronics Engineering student (V.S.B. Engineering College, Karur, 2024–2028) working across AI, software, robotics, drones, and entrepreneurship.',
  personalIntroduction: [
    "Hi, I'm Sarveshwaran M. I'm an Electrical and Electronics Engineering student passionate about technology, coding, and innovation.",
    'I love turning creative ideas into real-world solutions using technology. I enjoy exploring new things, experimenting, building, and solving problems in different ways.',
    'For me, creativity is about thinking differently, and technology is the tool to make it happen.',
  ],
  brandStatement:
    'I build meaningful technology at the intersection of engineering, artificial intelligence, and entrepreneurship.',
  futureVision:
    'By 2030, I want to be known as a Creative Technologist and Entrepreneur who builds innovative products and meaningful technology solutions, creating impact through engineering, artificial intelligence, and entrepreneurship.',
};

export const ABOUT_CONTENT = {
  sectionLabel: '02 — ABOUT',
  heading: 'Curiosity drives what I create.',
  paragraphs: [
    "I'm someone who loves turning creative ideas into real-world solutions using technology.",
    'I enjoy exploring new things, experimenting, building, and solving problems in different ways.',
    'My journey began with curiosity about how things work. That curiosity gradually developed into an interest in coding, engineering, artificial intelligence, and product innovation.',
    'I believe meaningful innovation happens when creative thinking meets practical engineering.',
  ],
  philosophy:
    'Give me a real-world problem involving technology, AI, and innovation, and I would love to spend hours figuring out how to solve it.',
};

// Four-step signal-flow workflow grounded strictly in Sarveshwaran's stated principles & engineering approach
export const SIGNAL_FLOW_STEPS: AboutBlock[] = [
  {
    number: '01',
    code: 'INPUT // THINK',
    title: 'Creative Thinking',
    description:
      'Looking at problems from different perspectives and discovering unique ways to solve them.',
  },
  {
    number: '02',
    code: 'ROUTE // DESIGN',
    title: 'System & Product Architecture',
    description:
      'Mapping hardware interfaces, telemetry flows, software workflows, and user needs cleanly before building.',
  },
  {
    number: '03',
    code: 'BUILD // DEBUG',
    title: 'Learning by Building',
    description:
      'Experimenting, developing hardware and software prototypes, and systematically resolving real integration constraints.',
  },
  {
    number: '04',
    code: 'OUTPUT // IMPACT',
    title: 'Entrepreneurial Mindset',
    description:
      'Understanding real-world problems and iterating toward technology-driven solutions with honest validation and meaningful impact.',
  },
];

// Featured first: Ground Control Station & AI Copilot, followed by FalconZ Aero-Twin and the remaining projects
export const PROJECTS: ProjectData[] = [
  {
    id: 'ground-control-ai-copilot',
    number: '01',
    slug: 'ground-control-ai-copilot',
    title: 'GROUND CONTROL STATION & AI COPILOT',
    subtitle: 'FALCONZ — Universal Web-Based Ground Control Station & RAG AI Copilot',
    category: 'Aerospace Software / MAVLink GCS / AI',
    shortDescription:
      'A full-stack, web-native Ground Control Station and real-time UAV diagnostic platform unifying telemetry streaming, 60 FPS Canvas PFD, Leaflet GPS mapping, OpenCV vision, universal sensor calibration, SQLite replay, and a telemetry-augmented RAG AI Copilot.',
    problem:
      'Drone operators and engineers are forced to switch between fragmented desktop GCS tools (Mission Planner, QGroundControl, INAV Configurator) per flight controller and lack unified live telemetry diagnostics, replay, and offline AI assistance.',
    solution:
      'Built a universal Python (FastAPI + PyMAVLink) multi-threaded backend and zero-install web client normalizing MAVLink v1/v2 streams over UDP (14550), TCP, Serial COM ports, and SITL simulators across ArduPilot, PX4, INAV, and custom stacks.',
    role: 'System architecture, FastAPI + PyMAVLink multi-threaded backend, TF-IDF RAG AI Copilot, HTML5 Canvas PFD, and Control Center UI.',
    contribution: [
      'Built the multi-threaded FastAPI + PyMAVLink backend (main.py, mavlink_manager.py) supporting UDP/TCP/Serial telemetry, watchdog reconnection, and protocol normalization across ArduPilot, PX4, INAV, and SITL.',
      'Implemented the self-contained TF-IDF RAG AI Copilot (rag_engine.py) fusing live telemetry snapshots with aerospace documentation, alongside SQLite time-series log replay (database.py) and OpenCV/ORB video streaming.',
      'Created the FALCONZ Control Center web UI with Drone Details (60 FPS Canvas PFD & Leaflet map), Camera View, Full Inspector (100+ MAVLink fields across 35 categories), and 6-Axis Accel / 3D Compass Calibration wizards.',
    ],
    sharedComponentNote:
      'Distinction from Project 02 (FalconZ Aero-Twin): This repository (github.com/sarveshwaran777/FALCONZ) is the universal web-native Ground Control Station & RAG AI Copilot platform, whereas Project 02 (FalconZ Aero-Twin) focuses specifically on the assembled physical F450 quadcopter hardware bench and propulsion digital twin R&D.',
    statusLabel: 'Built Web GCS Prototype · Open-Source Repository',
    statusNote:
      'Open-source web GCS MVP implemented in github.com/sarveshwaran777/FALCONZ (Python, FastAPI, PyMAVLink, SQLite, OpenCV, HTML5 Canvas, Leaflet.js, TF-IDF RAG). Optimized for single-vehicle tracking; 3D globe visualization, multi-vehicle swarm ops, and native autonomous mission planning remain future roadmap features.',
    proofSummary:
      'Proof: Public GitHub repository (github.com/sarveshwaran777/FALCONZ) with main.py, mavlink_manager.py, rag_engine.py, database.py, sim_mavlink.py, and the FALCONZ Control Center interface screenshot.',
    schematicKind: 'ground-control',
    repoUrl: 'https://github.com/sarveshwaran777/FALCONZ',
    repoLabel: 'github.com/sarveshwaran777/FALCONZ',
    technologies: [
      'Python',
      'FastAPI',
      'PyMAVLink',
      'WebSockets',
      'SQLite',
      'OpenCV',
      'HTML5 Canvas',
      'Leaflet.js',
      'JavaScript',
      'TF-IDF RAG',
    ],
    features: [
      'Drone Details (PFD Horizon & GPS Map)',
      'Camera View (RTSP/HTTP & ORB Stream)',
      'Full Inspector (100+ MAVLink Fields)',
      'Calibration (6-Axis Accel & 3D Compass)',
      'RAG AI Copilot (Telemetry-Augmented)',
      'SQLite Time-Series Log Replay',
    ],
    coverAsset: PORTFOLIO_ASSETS.projects.groundControlPreview,
    galleryAssets: [
      PORTFOLIO_ASSETS.projects.groundControlPreview,
      PORTFOLIO_ASSETS.projects.groundControlConcept,
    ],
    aspectHint: 'landscape',
    isFeaturedFirst: true,
  },
  {
    id: 'falconz-aero-twin',
    number: '02',
    slug: 'falconz-aero-twin',
    title: 'FALCONZ AERO-TWIN',
    subtitle: 'Physics-Informed Propulsion Digital Twin & Predictive Health Platform',
    category: 'Aerospace Technology / Digital Twin / AI',
    shortDescription:
      'A physics-informed propulsion Digital Twin and 15-module predictive health platform computing real-time electro-mechanical and thermal residuals, 27-feature ML prognostics, Three.js F450 3D visualization, and 10Hz MAVLink telemetry streaming.',
    problem:
      'Drone and UAV operators need early visibility into incipient propulsion degradation—vibration harmonics, thermal drift, and electrical losses—before critical threshold breaches occur.',
    solution:
      'Built a full-stack FastAPI + PyMAVLink + React + Three.js platform computing real-time physics residuals (r = y_actual − y_expected) alongside Isolation Forest anomaly detection, 4-class Random Forest fault classification, Quantile RUL forecasting, and a strict hardware-first HAL (sim_packet=None on real APM telemetry).',
    role: 'System architecture, drone hardware integration (F450 + BLDC + ESC + APM), MAVLink telemetry research, digital twin dashboard direction, and collaborative build.',
    contribution: [
      'Assembled the physical F450 quadcopter airframe with four BLDC motors, four ESCs, APM flight controller, ArduPilot firmware, and telemetry radio.',
      'Developed the FastAPI 10Hz WebSocket backend (backend/main.py), HAL hardware-first MAVLink driver (hal_manager.py), electro-thermal residual engine, and 27-feature scikit-learn ML pipeline (24 pytest tests passing in repo).',
      'Built the 15-page React + TypeScript + Three.js GCS frontend featuring PBR F450 3D Digital Twin (Quadcopter3DViewer.tsx), RUL quantile forecasts, safety interlocks, and APM diagnostics.',
    ],
    statusLabel: 'Digital Twin Platform Built · Hardware Telemetry Verification In Progress',
    statusNote:
      'Software digital twin platform, 15-page React/Three.js GCS, 24 backend/integration pytest tests, and 8-scenario simulator are implemented in github.com/sarveshwaran777/FALCONZ_DIGITAL_TWIN. Physical F450 drone hardware is assembled; live motor-specific RPM telemetry verification and physical flight validation remain in progress, with MALE-UAV Rotax airframe swap on the roadmap.',
    proofSummary:
      'Proof: Open-source repository (github.com/sarveshwaran777/FALCONZ_DIGITAL_TWIN) with backend/, frontend/, ml/, simulator/, 24 pytest tests, and assembled physical F450 hardware bench.',
    schematicKind: 'falconz',
    repoUrl: 'https://github.com/sarveshwaran777/FALCONZ_DIGITAL_TWIN',
    repoLabel: 'github.com/sarveshwaran777/FALCONZ_DIGITAL_TWIN',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Three.js',
      'Tailwind CSS',
      'PyMAVLink',
      'ArduPilot',
      'scikit-learn',
      'Recharts',
      'WebSockets',
    ],
    features: [
      'Physics Residual Engine (r = y_actual − y_expected)',
      '27-Feature AI Prognostics (Isolation Forest + RF + Quantile RUL)',
      'Three.js F450 3D Twin (PBR, Prop Blur, Vib Jitter)',
      'Hardware-First HAL (APM MAVLink / ESP32 / Arduino / 10Hz WS)',
      '15-Module Telemetry & Safety Guard Center',
      '0–100% Composite Health Index + XAI Advisories',
    ],
    coverAsset: PORTFOLIO_ASSETS.projects.falconzDashboard,
    galleryAssets: [
      PORTFOLIO_ASSETS.projects.falconzDashboard,
      PORTFOLIO_ASSETS.projects.falconzDrone,
      PORTFOLIO_ASSETS.projects.falconzBench,
    ],
    aspectHint: 'wide',
    isFlagship: true,
    hardware: [
      'F450 quadcopter frame',
      'Four BLDC motors',
      'Four ESCs (Electronic Speed Controllers)',
      'APM flight controller',
      'ArduPilot firmware stack',
      '915MHz telemetry radio / USB serial link',
    ],
    dataPipeline: [
      'Drone Hardware',
      'HAL (MAVLink / Serial)',
      'Validator',
      'Physics & Residual Engine',
      '27-Feature AI + Safety Guard',
      '10Hz WS + 3D Twin UI',
    ],
    telemetryParameters: [
      'Battery voltage',
      'Battery current',
      'Flight altitude',
      'Ground speed',
      'GPS position',
      'Roll, pitch, and yaw',
      'Flight mode',
      'Motor output / ESC telemetry',
      'Vibration & thermal residuals',
    ],
    dashboardVision: [
      'Three.js F450 3D digital twin with rotor blur & health halo',
      'Physics residuals & 0–100% composite Health Index',
      '4-class fault classification & quantile RUL bounds',
      'Non-bypassable Safety Guard (RPM/Current/Temp interlocks)',
      'APM Field Provenance Matrix (no synthetic fill on live hardware)',
      '15-module React GCS with mission replay & CSV export',
    ],
    aiDirection:
      '27-feature rolling pipeline combining Isolation Forest anomaly detection, 4-class Random Forest classification (92.2% reported repo test-set evaluation), and Quantile Gradient RUL forecasting (R² 0.917, MAE 9.9 hrs in repo evaluation). Physical flight validation against live hardware logs remains ongoing.',
    engineeringChallenge:
      'Reliable communication between the flight controller and ground station was a major engineering challenge. Serial communication, telemetry configuration, baud rates, MAVLink heartbeat timing, and strict separation between live hardware packets and simulator telemetry required systematic troubleshooting.',
    lessonsLearned: [
      'Hardware-in-the-loop serial diagnostics must stabilize link-layer baud parity and MAVLink heartbeat timing before computing downstream physics residuals.',
      'Enforcing strict HAL provenance (sim_packet=None when hardware is connected) prevents synthetic simulator numbers from masking missing physical motor RPM sensors.',
      'Separating physics-informed expected baselines from ML anomaly classification provides explainable diagnostics rather than opaque black-box alerts.',
    ],
    milestoneChecklist: [
      {
        label: 'Physical drone hardware assembled',
        state: 'Assembled',
        detail: 'F450 airframe, 4× BLDC motors, 4× ESCs, APM flight controller, and telemetry radio.',
      },
      {
        label: 'Digital twin backend, ML pipeline & 15-page Three.js GCS',
        state: 'Assembled',
        detail: 'Implemented in FALCONZ_DIGITAL_TWIN with FastAPI 10Hz WS, Three.js F450 viewer, and 24 pytest tests.',
      },
      {
        label: 'Live hardware telemetry integration',
        state: 'In Progress',
        detail: 'Serial MAVLink link, baud-rate stability, and live APM Field Provenance diagnostics under continuous testing.',
      },
      {
        label: 'Motor-specific physical RPM & flight ML validation',
        state: 'Pending Verification',
        detail: 'Individual motor RPM accuracy and ML fault generalization require bench/flight verification on physical logs.',
      },
      {
        label: 'Draco GLB compression & MALE-UAV airframe swap',
        state: 'Planned',
        detail: 'Documented in docs/male-uav-migration.md on the repository roadmap.',
      },
    ],
  },
  {
    id: 'campuspass',
    number: '03',
    slug: 'campuspass',
    title: 'CAMPUSPASS',
    subtitle: 'Your Campus Food. Your Choice. — Full-Stack Campus Food Ecosystem',
    category: 'Product Innovation / EdTech / FoodTech',
    shortDescription:
      'A full-stack campus food management, ordering, and commerce ecosystem built with Next.js, FastAPI, SQLAlchemy, and JWT role-based portals for students, vendors, and college admins, plus a safe Swiggy MCP integration boundary.',
    problem:
      'College students face cafeteria queues, limited menu transparency, budget constraints, and fragmented communication with campus food vendors.',
    solution:
      'Built a campus-scoped Next.js + FastAPI platform uniting student ordering with pickup tokens, vendor menu/photo management, admin moderation, group orders, and a configurable Swiggy MCP API boundary.',
    role: 'Product concept, business model, full-stack architecture, workflow design, and MVP implementation.',
    contribution: [
      'Built the FastAPI + SQLAlchemy + JWT backend (backend/) with campus scoping, transactional order slot checks, 50% student cancellation fee logic, vendor menu photo uploads, and pytest suite.',
      'Built the Next.js + TypeScript + Tailwind web portals (web/) for students, vendors, and admins covering FoodVoice, MenuVote, SmartQueue, BudgetBite, MenuFlex, and GroupBite.',
      'Implemented the /api/v1/swiggy/* MCP boundary (safe SWIGGY_MOCK_MODE=true default) and included an Expo React Native mobile starter scaffold (mobile/).',
    ],
    statusLabel: 'Full-Stack Web MVP Built · Swiggy MCP Mock Boundary',
    statusNote:
      'Functional Next.js + FastAPI web MVP implemented in github.com/sarveshwaran777/SWIGGY (SQLite dev default, PostgreSQL-ready, Docker Compose, backend pytest tests). Live Swiggy MCP OAuth 2.1 discovery requires external Swiggy credentials, payment gateway integration is unimplemented, and mobile/ is a starter scaffold.',
    proofSummary:
      'Proof: Public repository (github.com/sarveshwaran777/SWIGGY) containing backend/, web/, mobile/, docker-compose.yml, backend pytest suite, and CampusPass UI preview.',
    schematicKind: 'campuspass',
    repoUrl: 'https://github.com/sarveshwaran777/SWIGGY',
    repoLabel: 'github.com/sarveshwaran777/SWIGGY',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'SQLAlchemy',
      'SQLite / PostgreSQL',
      'JWT',
      'Docker',
    ],
    plannedIntegrations: ['Swiggy MCP (Mock Boundary Implemented · Live OAuth Pending Credentials)'],
    features: [
      'SmartQueue (Pickup Tokens & 50% Cancel Policy)',
      'Vendor Dashboard (Menu CRUD & Photo Uploads)',
      'Admin Analytics & Moderation',
      'FoodVoice & MenuVote Polls',
      'BudgetBite & MenuFlex',
      'GroupBite & Swiggy MCP Boundary',
    ],
    coverAsset: PORTFOLIO_ASSETS.projects.campuspassUi,
    aspectHint: 'portrait',
  },
  {
    id: 'statusguard',
    number: '04',
    slug: 'statusguard',
    title: 'STATUSGUARD',
    subtitle: 'Seven-Check Shipment Status Validation Solution',
    category: 'Logistics / Validation Systems / Hackathon',
    shortDescription:
      'A shipment status validation solution designed to reduce incorrect delivery status updates and operational confusion.',
    problem:
      'Incorrect delivery status updates create customer complaints and operational confusion in logistics systems.',
    contribution: [
      'Designed the seven-check shipment status validation concept and verification workflow.',
      'Planned the product architecture, API route checks, and database validation pipeline.',
    ],
    statusLabel: 'Hackathon-Ready Prototype',
    statusNote:
      'Built as a hackathon-ready prototype focusing on the seven-check shipment status validation workflow and API pipeline architecture. Only documented prototype scope is presented.',
    proofSummary:
      'Proof: Hackathon-ready prototype architecture implementing the seven-check shipment status validation workflow and API validation blueprint.',
    schematicKind: 'statusguard',
    technologies: [
      'Web application stack',
      'Database layer',
      'API routes',
      'Seven-check validation pipeline',
    ],
    features: [
      '7-Check Scan Validation',
      'Doorstep Geofence Verification',
      'Device Identity & Proof of Delivery',
      'Customer Confirmation & Anomaly Scoring',
    ],
    coverAsset: PORTFOLIO_ASSETS.projects.statusguardPipeline,
    aspectHint: 'wide',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    code: 'MOD-01 // CORE',
    pinCount: '5 PINS',
    category: 'Programming',
    proficiency: 'Intermediate',
    summary:
      'Application logic, embedded firmware, scripting, and typed web development.',
    items: [
      { name: 'Python', proficiency: 'Intermediate–Advanced' },
      { name: 'TypeScript', proficiency: 'Intermediate' },
      { name: 'JavaScript', proficiency: 'Intermediate' },
      { name: 'C', proficiency: 'Intermediate' },
      { name: 'Java', proficiency: 'Beginner–Intermediate' },
    ],
  },
  {
    id: 'frontend',
    code: 'MOD-02 // UI',
    pinCount: '4 PINS',
    category: 'Frontend',
    proficiency: 'Intermediate',
    summary:
      'Responsive interfaces, telemetry dashboards, and editorial component architecture.',
    items: [
      { name: 'React.js', proficiency: 'Intermediate' },
      { name: 'Tailwind CSS', proficiency: 'Intermediate–Advanced' },
      { name: 'HTML', proficiency: 'Intermediate–Advanced' },
      { name: 'CSS', proficiency: 'Intermediate' },
    ],
  },
  {
    id: 'backend',
    code: 'MOD-03 // DATA',
    pinCount: '5 PINS',
    category: 'Backend',
    proficiency: 'Intermediate',
    summary:
      'REST APIs, validation pipelines, relational data models, and lightweight persistence.',
    items: [
      { name: 'FastAPI', proficiency: 'Intermediate' },
      { name: 'Flask', proficiency: 'Beginner–Intermediate' },
      { name: 'SQL', proficiency: 'Intermediate' },
      { name: 'PostgreSQL', proficiency: 'Beginner–Intermediate' },
      { name: 'SQLite', proficiency: 'Intermediate' },
    ],
  },
  {
    id: 'embedded',
    code: 'MOD-04 // MCU',
    pinCount: '5 PINS',
    category: 'Embedded Systems',
    proficiency: 'Intermediate',
    summary:
      'Microcontrollers, environmental sensors, OLED readouts, and IoT bench prototyping.',
    items: [
      { name: 'ESP32', proficiency: 'Intermediate' },
      { name: 'Arduino', proficiency: 'Intermediate' },
      { name: 'Sensor integration', proficiency: 'Intermediate' },
      { name: 'Embedded programming', proficiency: 'Beginner–Intermediate' },
      { name: 'IoT', proficiency: 'Intermediate' },
    ],
  },
  {
    id: 'ai-engineering',
    code: 'MOD-05 // FLIGHT & AI',
    pinCount: '7 PINS',
    category: 'AI & Engineering',
    proficiency: 'Intermediate',
    summary:
      'Applied machine learning, YOLO vision detection, autonomous robotics, and drone telemetry.',
    items: [
      { name: 'AI-powered applications', proficiency: 'Intermediate' },
      { name: 'Computer Vision', proficiency: 'Beginner–Intermediate' },
      { name: 'YOLO', proficiency: 'Beginner–Intermediate' },
      { name: 'Machine Learning', proficiency: 'Beginner–Intermediate' },
      { name: 'Robotics', proficiency: 'Beginner–Intermediate' },
      { name: 'MAVLink', proficiency: 'Beginner–Intermediate' },
      { name: 'Drone technology', proficiency: 'Intermediate' },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'google-student-ambassador-2026',
    index: '01',
    title: 'Google Student Ambassador 2026',
    achievement: 'Selected',
    highlight:
      'Student community engagement, technology awareness, AI tools, and collaborative learning experiences.',
    asset: PORTFOLIO_ASSETS.achievements.googleStudentAmbassador,
  },
  {
    id: 'smart-india-hackathon',
    index: '02',
    title: 'Smart India Hackathon',
    achievement: 'Shortlisted',
    highlight:
      'Shortlisted student engineering team tackling national-level technical problem statements.',
    asset: PORTFOLIO_ASSETS.achievements.hackathonBadge,
  },
  {
    id: 'atom-quest',
    index: '03',
    title: 'Atom Quest',
    achievement: 'Semifinalist',
    date: '2025',
    organiser: 'Atomberg',
    highlight:
      'Reached the semifinal round through applied engineering prototyping and problem-solving.',
    asset: PORTFOLIO_ASSETS.achievements.atomQuest,
  },
  {
    id: 'inclusive-ai-christ',
    index: '04',
    title: 'Inclusive AI — Christ University',
    achievement: 'Finalist',
    date: '15 October 2025',
    organiser: 'CHRIST (Deemed to be University), Pune Lavasa Campus',
    highlight:
      'Finalist presenting accessible AI-driven technology solutions.',
    asset: PORTFOLIO_ASSETS.achievements.inclusiveAi,
    proofUrl: '/assets/achievements/inclusive-ai-christ-university.pdf',
  },
  {
    id: 'india-innovates-2026',
    index: '05',
    title: 'India Innovates 2026',
    achievement: 'Finalist',
    date: '28 March 2026',
    organiser: 'Bharat Mandapam, New Delhi',
    highlight:
      'Finalist showcasing innovation-driven engineering concepts.',
    asset: PORTFOLIO_ASSETS.achievements.indiaInnovates,
    proofUrl: '/assets/achievements/india-innovates-2026.pdf',
  },
  {
    id: 'nit-trichy-finalist',
    index: '06',
    title: 'NIT Tiruchirappalli (NIT Trichy)',
    achievement: 'Finalist',
    date: '31 July – 01 August 2026',
    organiser: 'TATA Centre for AI & ML, NIT Tiruchirappalli',
    highlight:
      'Reached the finalist stage with Team FalconZ in the 36-hour national-level hackathon at NIT Tiruchirappalli.',
    asset: PORTFOLIO_ASSETS.achievements.nitTrichy,
    proofUrl: '/assets/achievements/nit-trichy-falconz.pdf',
  },
  {
    id: 'nec-2026-iit-bombay',
    index: '07',
    title: 'NEC 2026 — IIT Bombay',
    achievement: 'Finalist',
    organiser: 'Conducted by IIT Bombay.',
    highlight:
      'Finalist in NEC 2026 conducted by IIT Bombay.',
    asset: PORTFOLIO_ASSETS.achievements.hackathonBadge,
  },
  {
    id: 'central-india-hackathon',
    index: '08',
    title: 'Central India Hackathon — Chapter 3 (CIH 3.0)',
    achievement: 'Participant',
    date: '30 – 31 January 2026',
    organiser: 'Suryodaya College of Engineering & Technology, Nagpur',
    highlight:
      'Participated with Team Elektron in Central India Hackathon – Chapter 3 (CIH 3.0) aligned with UN SDGs (SDG 3 & SDG 9).',
    asset: PORTFOLIO_ASSETS.achievements.centralIndiaHackathon,
    proofUrl: '/assets/achievements/central-india-hackathon.pdf',
  },
];

export const LEADERSHIP_DATA = {
  sectionLabel: '06 — LEADERSHIP & ENTREPRENEURSHIP',
  heading: 'Building beyond the classroom.',
  intro:
    'Meaningful entrepreneurship is collaborative execution. Alongside electrical engineering coursework, I initiate student communities, co-organise campus entrepreneurship events, and collaborate across multidisciplinary teams.',
  stats: [
    {
      id: 'ecell-team',
      numericValue: 20,
      metric: '20',
      label: 'Student E-Cell Team Members',
      context:
        'Took the initiative to build a 20-member student E-Cell team focused on startup culture and execution.',
    },
    {
      id: 'illuminate-participants',
      numericValue: 352,
      metric: '352',
      label: 'Illuminate Workshop Participants',
      context:
        'Contributed to organising the Illuminate entrepreneurship workshop connecting students with startup fundamentals.',
    },
  ] satisfies LeadershipStat[],
  pillars: [
    {
      title: 'E-Cell Leadership',
      detail:
        'Initiated and helped structure a 20-member student entrepreneurship cell team focused on hands-on execution.',
    },
    {
      title: 'Event Organisation',
      detail:
        'Contributed alongside fellow organisers to run the Illuminate entrepreneurship workshop (352 registered participants).',
    },
    {
      title: 'Entrepreneurship',
      detail:
        'Participated in startup pitching, business strategy development, innovation competitions, and student engagement.',
    },
    {
      title: 'Team Collaboration',
      detail:
        'Worked with multidisciplinary teams across engineering, AI software, robotics, and business-oriented projects.',
    },
  ],
  assets: [
    PORTFOLIO_ASSETS.leadership.ecellTeam,
    PORTFOLIO_ASSETS.leadership.illuminateWorkshop,
  ],
};

export const BEYOND_TECH_INTERESTS = [
  { name: 'Football', note: 'Team rhythm & spatial awareness' },
  { name: 'Music', note: 'Focus & creative cadence' },
  { name: 'Chess', note: 'Pattern recognition & foresight' },
  { name: 'Exploring New Technologies', note: 'Hands-on curiosity beyond syllabi' },
];

export const CONTACT_DATA = {
  sectionLabel: '07 — CONTACT',
  heading: "Have an interesting idea? Let's build something meaningful.",
  supportingText:
    "I'm always interested in connecting with people who love technology, innovation, engineering, and entrepreneurship.",
  opportunities: [
    'Internships',
    'Startup collaborations',
    'Hackathons',
    'Research opportunities',
    'Mentorship',
    'Networking',
    'Speaking opportunities',
  ],
  footerText: 'Sarveshwaran M — Creative Technologist & Entrepreneur.',
};
