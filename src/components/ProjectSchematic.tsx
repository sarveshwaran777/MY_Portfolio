import type { SchematicKind } from '../data/portfolio';

interface ProjectSchematicProps {
  kind: SchematicKind;
}

export function ProjectSchematic({ kind }: ProjectSchematicProps) {
  switch (kind) {
    case 'ground-control':
      return (
        <svg
          viewBox="0 0 360 88"
          className="h-20 w-full"
          aria-label="Ground Control Station and AI Copilot system schematic"
          fill="none"
        >
          <rect x="6" y="22" width="84" height="44" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="48" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">TELEMETRY</text>
          <text x="48" y="55" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">MAVLINK</text>

          <line x1="90" y1="44" x2="132" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <circle cx="111" cy="44" r="3" fill="#E06D76" />

          <rect x="132" y="16" width="96" height="56" stroke="#E06D76" strokeWidth="1.4" />
          <text x="180" y="40" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">GCS CORE</text>
          <text x="180" y="54" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">FLIGHT + PLAN</text>

          <line x1="228" y1="44" x2="270" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <circle cx="249" cy="44" r="3" fill="#E06D76" />

          <rect x="270" y="22" width="84" height="44" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="312" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">AI COPILOT</text>
          <text x="312" y="55" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">ASSIST</text>
        </svg>
      );

    case 'falconz':
      return (
        <svg
          viewBox="0 0 360 88"
          className="h-20 w-full"
          aria-label="FalconZ Aero-Twin quadcopter propulsion and telemetry schematic"
          fill="none"
        >
          <line x1="26" y1="22" x2="74" y2="66" stroke="#FAF6EE" strokeWidth="1.4" />
          <line x1="74" y1="22" x2="26" y2="66" stroke="#FAF6EE" strokeWidth="1.4" />
          <circle cx="26" cy="22" r="8" stroke="#E06D76" strokeWidth="1.3" />
          <circle cx="74" cy="22" r="8" stroke="#E06D76" strokeWidth="1.3" />
          <circle cx="26" cy="66" r="8" stroke="#FAF6EE" strokeWidth="1.2" />
          <circle cx="74" cy="66" r="8" stroke="#FAF6EE" strokeWidth="1.2" />
          <rect x="42" y="36" width="16" height="16" fill="#E06D76" />

          <line x1="88" y1="44" x2="146" y2="44" stroke="#E06D76" strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="146" y="24" width="84" height="40" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="188" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">APM + RADIO</text>
          <text x="188" y="54" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">MAVLINK</text>

          <line x1="230" y1="44" x2="266" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <rect x="266" y="20" width="88" height="48" stroke="#E06D76" strokeWidth="1.4" />
          <text x="310" y="41" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">3D TWIN</text>
          <text x="310" y="55" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">PROPULSION</text>
        </svg>
      );

    case 'campuspass':
      return (
        <svg
          viewBox="0 0 360 88"
          className="h-20 w-full"
          aria-label="CampusPass student vendor admin workflow schematic"
          fill="none"
        >
          <rect x="8" y="24" width="86" height="40" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="51" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">STUDENT</text>
          <text x="51" y="54" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">QUEUE + VOTE</text>

          <line x1="94" y1="44" x2="136" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <rect x="136" y="20" width="88" height="48" stroke="#E06D76" strokeWidth="1.4" />
          <text x="180" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">FASTAPI</text>
          <text x="180" y="55" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">9 MODULES</text>

          <line x1="224" y1="44" x2="266" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <rect x="266" y="24" width="86" height="40" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="309" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">VENDOR</text>
          <text x="309" y="54" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">ANALYTICS</text>
        </svg>
      );

    case 'floatchat':
      return (
        <svg
          viewBox="0 0 360 88"
          className="h-20 w-full"
          aria-label="FloatChat AI natural language ocean query schematic"
          fill="none"
        >
          <rect x="8" y="24" width="86" height="40" stroke="#E06D76" strokeWidth="1.4" />
          <text x="51" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">NL PROMPT</text>
          <text x="51" y="54" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">OPENAI API</text>

          <line x1="94" y1="44" x2="136" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <rect x="136" y="24" width="88" height="40" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="180" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">ARGO SQL</text>
          <text x="180" y="54" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">POSTGRES</text>

          <line x1="224" y1="44" x2="266" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <rect x="266" y="24" width="86" height="40" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="309" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">MAP + PLOT</text>
          <text x="309" y="54" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">RECHARTS</text>
        </svg>
      );

    case 'dustrix':
      return (
        <svg
          viewBox="0 0 360 88"
          className="h-20 w-full"
          aria-label="Dustrix CleanBot Pro vision and sensor navigation schematic"
          fill="none"
        >
          <rect x="8" y="14" width="90" height="24" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="53" y="30" textAnchor="middle" fill="#FAF6EE" fontSize="8.5" fontFamily="monospace">ESP32-CAM</text>
          <rect x="8" y="50" width="90" height="24" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="53" y="66" textAnchor="middle" fill="#FAF6EE" fontSize="8.5" fontFamily="monospace">US + IR ARRAY</text>

          <line x1="98" y1="26" x2="146" y2="44" stroke="#E06D76" strokeWidth="1.4" />
          <line x1="98" y1="62" x2="146" y2="44" stroke="#E06D76" strokeWidth="1.4" />

          <rect x="146" y="22" width="84" height="44" stroke="#E06D76" strokeWidth="1.4" />
          <text x="188" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">YOLO + SLAM</text>
          <text x="188" y="54" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">PERCEPTION</text>

          <line x1="230" y1="44" x2="270" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <rect x="270" y="24" width="82" height="40" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="311" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">DRIVE</text>
          <text x="311" y="54" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">AUTONOMY</text>
        </svg>
      );

    case 'plant-health':
      return (
        <svg
          viewBox="0 0 360 88"
          className="h-20 w-full"
          aria-label="Plant Health Monitoring ESP32 and YOLO schematic"
          fill="none"
        >
          <rect x="8" y="18" width="96" height="52" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="56" y="37" textAnchor="middle" fill="#FAF6EE" fontSize="8.5" fontFamily="monospace">DHT22 · LDR</text>
          <text x="56" y="51" textAnchor="middle" fill="#B5B2A8" fontSize="8.5" fontFamily="monospace">SOIL SENSOR</text>

          <line x1="104" y1="44" x2="144" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <rect x="144" y="22" width="80" height="44" stroke="#E06D76" strokeWidth="1.4" />
          <text x="184" y="42" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">ESP32</text>
          <text x="184" y="55" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">SSD1306</text>

          <line x1="224" y1="44" x2="262" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <rect x="262" y="20" width="90" height="48" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="307" y="41" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">PYTHON + YOLO</text>
          <text x="307" y="55" textAnchor="middle" fill="#B5B2A8" fontSize="8" fontFamily="monospace">SQLITE</text>
        </svg>
      );

    case 'statusguard':
      return (
        <svg
          viewBox="0 0 360 88"
          className="h-20 w-full"
          aria-label="StatusGuard seven-check validation pipeline schematic"
          fill="none"
        >
          <rect x="8" y="26" width="70" height="36" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="43" y="48" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">EVENT</text>

          <line x1="78" y1="44" x2="104" y2="44" stroke="#E06D76" strokeWidth="1.5" />

          {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
            const x = 104 + idx * 24;
            return (
              <g key={idx}>
                <rect x={x} y="30" width="16" height="28" stroke="#E06D76" strokeWidth="1.2" />
                <text x={x + 8} y="47" textAnchor="middle" fill="#FAF6EE" fontSize="8" fontFamily="monospace">
                  {idx + 1}
                </text>
                {idx < 6 && <line x1={x + 16} y1="44" x2={x + 24} y2="44" stroke="#E06D76" strokeWidth="1.2" />}
              </g>
            );
          })}

          <line x1="264" y1="44" x2="286" y2="44" stroke="#E06D76" strokeWidth="1.5" />
          <rect x="286" y="26" width="66" height="36" stroke="#FAF6EE" strokeWidth="1.2" />
          <text x="319" y="48" textAnchor="middle" fill="#FAF6EE" fontSize="9" fontFamily="monospace">VERIFIED</text>
        </svg>
      );
  }
}
