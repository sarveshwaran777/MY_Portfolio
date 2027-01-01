/**
 * CENTRALIZED ASSET CONFIGURATION
 * ---------------------------------------------------------------------------
 * Replace any `src` path below once you add your real photographs, renders,
 * or certificates inside `public/assets/...`.
 *
 * Naming note:
 * - Current files are neutral editorial SVG plates so nothing looks fabricated
 *   or renders as a broken image.
 * - When supplying your real JPG/PNG files (e.g. `profile-placeholder.jpg`,
 *   `falconz-drone-01.jpg`, `eureka-certificate.jpg`), save them in the
 *   corresponding folder under `public/assets/` and update `src` + `isPlaceholder`.
 */

export interface AssetEntry {
  id: string;
  src: string;
  alt: string;
  caption: string;
  plateCode: string;
  isPlaceholder: boolean;
  recommendedFormat: string;
}

export const PORTFOLIO_ASSETS = {
  profile: {
    id: 'profile-portrait',
    src: '/assets/profile/sarveshwaran-portrait.jpeg',
    alt: 'Portrait of Sarveshwaran M',
    caption: 'Sarveshwaran M — Creative Technologist & Entrepreneur',
    plateCode: 'FIG. 00 / PORTRAIT',
    isPlaceholder: false,
    recommendedFormat: 'public/assets/profile/sarveshwaran-portrait.jpeg',
  },
  profileCutout: {
    id: 'profile-cutout',
    src: '/assets/profile/sarveshwaran-cutout.png',
    alt: 'Studio cutout portrait of Sarveshwaran M',
    caption: 'Sarveshwaran M — Creative Technologist & Entrepreneur',
    plateCode: 'FIG. 00 / CUTOUT',
    isPlaceholder: false,
    recommendedFormat: 'public/assets/profile/sarveshwaran-cutout.png',
  },
  projects: {
    falconzDrone: {
      id: 'falconz-drone-01',
      src: '/assets/falconz/falconz-drone-01.svg',
      alt: 'FalconZ Aero-Twin F450 quadcopter hardware assembly placeholder',
      caption: 'F450 Quadcopter Airframe, 4× BLDC Propulsion & APM Hardware Bench (Replace with hardware photo)',
      plateCode: 'FIG. 01.A / HARDWARE',
      isPlaceholder: true,
      recommendedFormat: 'public/assets/falconz/falconz-drone-01.jpg',
    },
    falconzDashboard: {
      id: 'falconz-aero-twin-cockpit',
      src: '/assets/falconz/falconz-aero-twin-cockpit.jpg',
      alt: 'FALCONZ Aero-Twin Overview Cockpit showing 3D F450 Digital Twin and 4-channel propulsion telemetry',
      caption: 'FALCONZ Aero-Twin — Overview Cockpit, 3D F450 Digital Twin, Health Index & 4-Channel Propulsion Telemetry',
      plateCode: 'PREVIEW // AERO-TWIN COCKPIT',
      isPlaceholder: false,
      recommendedFormat: 'public/assets/falconz/falconz-aero-twin-cockpit.jpg',
    },
    falconzBench: {
      id: 'falconz-hardware-bench',
      src: '/assets/falconz/falconz-hardware-bench.svg',
      alt: 'FalconZ serial MAVLink telemetry bench setup placeholder',
      caption: 'Telemetry Radio, Baud Rate & MAVLink Serial Diagnostics Bench (Replace with lab photo)',
      plateCode: 'FIG. 01.C / MAVLINK BENCH',
      isPlaceholder: true,
      recommendedFormat: 'public/assets/falconz/falconz-hardware-bench.jpg',
    },
    campuspassUi: {
      id: 'campuspass-preview',
      src: '/assets/campuspass/campuspass-preview.jpg',
      alt: 'CampusPass web platform showing student food ordering and token pickup workflow',
      caption: 'CampusPass — Smart Campus Food Ecosystem, Live Order Alerts & Token Pickup Interface',
      plateCode: 'PREVIEW // CAMPUSPASS',
      isPlaceholder: false,
      recommendedFormat: 'public/assets/campuspass/campuspass-preview.jpg',
    },
    floatchatDashboard: {
      id: 'floatchat-dashboard',
      src: '/assets/floatchat/floatchat-dashboard.svg',
      alt: 'FloatChat AI ARGO oceanographic explorer placeholder',
      caption: 'FloatChat AI Natural-Language Ocean Data Prototype (Replace with prototype capture)',
      plateCode: 'FIG. 03 / PROTOTYPE',
      isPlaceholder: true,
      recommendedFormat: 'public/assets/floatchat/floatchat-dashboard.png',
    },
    dustrixPrototype: {
      id: 'dustrix-prototype-01',
      src: '/assets/dustrix/dustrix-prototype-01.svg',
      alt: 'Dustrix CleanBot Pro robotics prototype placeholder',
      caption: 'Dustrix CleanBot Pro — ESP32-CAM & Sensor Array Prototype (Replace with robot photo)',
      plateCode: 'FIG. 04 / ROBOTICS',
      isPlaceholder: true,
      recommendedFormat: 'public/assets/dustrix/dustrix-prototype-01.jpg',
    },
    groundControlPreview: {
      id: 'falconz-gcs-pfd-map-copilot',
      src: '/assets/ground-control/falconz-gcs-pfd-map-copilot.jpg',
      alt: 'FALCONZ Ground Control Station showing Primary Flight Display, Live Vehicle Map, and AI Copilot',
      caption: 'FALCONZ GCS — Live Primary Flight Display, Satellite Vehicle Map & Telemetry-Augmented AI Copilot',
      plateCode: 'PREVIEW // PFD + MAP + COPILOT',
      isPlaceholder: false,
      recommendedFormat: 'public/assets/ground-control/falconz-gcs-pfd-map-copilot.jpg',
    },
    groundControlConcept: {
      id: 'ground-control-concept',
      src: '/assets/ground-control/falconz-gcs-control-center.jpg',
      alt: 'FALCONZ Control Center web-based Ground Control Station and AI Copilot interface',
      caption: 'FALCONZ Control Center — Universal Web GCS, Live UDP Telemetry, AI Copilot, Camera View, Full Inspector & Calibration',
      plateCode: 'FIG. 01.B / CONTROL CENTER',
      isPlaceholder: false,
      recommendedFormat: 'public/assets/ground-control/falconz-gcs-control-center.jpg',
    },
    plantHealthHardware: {
      id: 'plant-health-hardware',
      src: '/assets/plant-health/plant-health-hardware.svg',
      alt: 'AI-based Plant Health Monitoring System ESP32 hardware placeholder',
      caption: 'ESP32, DHT22, Soil Moisture & OLED Field Unit (Replace with hardware photo)',
      plateCode: 'FIG. 06 / IOT HARDWARE',
      isPlaceholder: true,
      recommendedFormat: 'public/assets/plant-health/plant-health-hardware.jpg',
    },
    statusguardPipeline: {
      id: 'statusguard-preview',
      src: '/assets/statusguard/statusguard-preview.png',
      alt: 'StatusGuard delivery status integrity platform interface',
      caption: 'StatusGuard — Delivery Status Integrity Platform & Seven-Check Validation Interface',
      plateCode: 'PREVIEW // STATUSGUARD',
      isPlaceholder: false,
      recommendedFormat: 'public/assets/statusguard/statusguard-preview.png',
    },
  },
  achievements: {
    eurekaCertificate: {
      id: 'eureka-certificate',
      src: '/assets/achievements/eureka-certificate.svg',
      alt: 'EUREKA! Road to Enterprise 2026 First Place certificate placeholder',
      caption: 'Certificate Placeholder — First Place, EUREKA! Road to Enterprise 2026',
      plateCode: 'ARCHIVE 01 / CERTIFICATE',
      isPlaceholder: true,
      recommendedFormat: 'public/assets/achievements/eureka-certificate.jpg',
    },
    googleStudentAmbassador: {
      id: 'google-student-ambassador',
      src: '/assets/achievements/google-student-ambassador.svg',
      alt: 'Google Student Ambassador 2026 selection visual placeholder',
      caption: 'Event / Selection Asset Placeholder — Google Student Ambassador 2026',
      plateCode: 'ARCHIVE 02 / AMBASSADOR',
      isPlaceholder: true,
      recommendedFormat: 'public/assets/achievements/google-student-ambassador.jpg',
    },
    atomQuest: {
      id: 'atom-quest-certificate',
      src: '/assets/achievements/atom-quest-proof.jpg',
      alt: 'AtomQuest 2025 Semi-Finalist Certificate of Achievement awarded to Sarveshwaran M by Atomberg',
      caption: 'Certificate of Achievement — Semi-Finalist in AtomQuest 2025 (Atomberg)',
      plateCode: 'PROOF 03 / ATOMQUEST',
      isPlaceholder: false,
      recommendedFormat: 'public/assets/achievements/atom-quest-proof.jpg',
    },
    inclusiveAi: {
      id: 'inclusive-ai-certificate',
      src: '/assets/achievements/inclusive-ai-christ-university.png',
      alt: "InclusiveAI'25 Hackathon Certificate of Appreciation awarded to Sarveshwaran M at CHRIST (Deemed to be University), Pune Lavasa Campus",
      caption: "Certificate of Appreciation — InclusiveAI'25 Hackathon, CHRIST (Deemed to be University), Pune Lavasa Campus (15 Oct 2025)",
      plateCode: 'PROOF 04 / INCLUSIVE AI',
      isPlaceholder: false,
      recommendedFormat: 'public/assets/achievements/inclusive-ai-christ-university.png',
    },
    indiaInnovates: {
      id: 'india-innovates-certificate',
      src: '/assets/achievements/india-innovates-2026.png',
      alt: 'India Innovates 2026 certificate awarded to Sarveshwaran M at Bharat Mandapam, New Delhi on 28 March 2026',
      caption: 'India Innovates 2026 — Bharat Mandapam, New Delhi (28 March 2026)',
      plateCode: 'PROOF 05 / INDIA INNOVATES',
      isPlaceholder: false,
      recommendedFormat: 'public/assets/achievements/india-innovates-2026.png',
    },
    nitTrichy: {
      id: 'nit-trichy-certificate',
      src: '/assets/achievements/nit-trichy-falconz.png',
      alt: 'NIT Tiruchirappalli 36-Hour National Level Hackathon certificate for Team FalconZ (Sarveshwaran M, Hariharan M, Sridharshan S)',
      caption: '36-Hour National Level Hackathon — Team FalconZ, TATA Centre for AI & ML, NIT Tiruchirappalli (31 Jul – 01 Aug 2026)',
      plateCode: 'PROOF 06 / NIT TRICHY',
      isPlaceholder: false,
      recommendedFormat: 'public/assets/achievements/nit-trichy-falconz.png',
    },
    centralIndiaHackathon: {
      id: 'central-india-hackathon-certificate',
      src: '/assets/achievements/central-india-hackathon.png',
      alt: 'Central India Hackathon Chapter 3 (CIH 3.0) Certificate of Participation awarded to Sarveshwaran M from Team Elektron',
      caption: 'Central India Hackathon – Chapter 3 (CIH 3.0) — Team Elektron, Suryodaya College of Engineering & Technology, Nagpur (30–31 Jan 2026)',
      plateCode: 'PROOF 08 / CIH 3.0',
      isPlaceholder: false,
      recommendedFormat: 'public/assets/achievements/central-india-hackathon.png',
    },
    hackathonBadge: {
      id: 'hackathon-badge',
      src: '/assets/achievements/hackathon-badge.svg',
      alt: 'National innovation competitions certificate placeholder',
      caption: 'Competition Certificate Placeholder — SIH, India Innovates & NEC 2026',
      plateCode: 'ARCHIVE / COMPETITIONS',
      isPlaceholder: true,
      recommendedFormat: 'public/assets/achievements/hackathon-badge.jpg',
    },
  },
  leadership: {
    ecellTeam: {
      id: 'ecell-leadership-01',
      src: '/assets/leadership/ecell-leadership-01.svg',
      alt: 'VSB E-Cell 20-member student team photograph placeholder',
      caption: 'VSB E-Cell Student Team & Organising Committee Placeholder',
      plateCode: 'DOC. L-01 / TEAM',
      isPlaceholder: true,
      recommendedFormat: 'public/assets/leadership/ecell-leadership-01.jpg',
    },
    illuminateWorkshop: {
      id: 'illuminate-workshop-01',
      src: '/assets/leadership/illuminate-workshop-01.svg',
      alt: 'Illuminate entrepreneurship workshop photograph placeholder',
      caption: 'Illuminate Entrepreneurship Workshop Event Photograph Placeholder',
      plateCode: 'DOC. L-02 / EVENT',
      isPlaceholder: true,
      recommendedFormat: 'public/assets/leadership/illuminate-workshop-01.jpg',
    },
  },
} as const satisfies Record<string, Record<string, AssetEntry> | AssetEntry>;
