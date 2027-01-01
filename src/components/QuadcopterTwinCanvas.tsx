import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';

type TelemetryPreset = 'hover' | 'forward' | 'bank' | 'anomaly';

interface PresetReadout {
  label: string;
  rollDeg: number;
  pitchDeg: number;
  yawRate: number;
  voltage: string;
  current: string;
  motors: [number, number, number, number];
  note: string;
}

const PRESETS: Record<TelemetryPreset, PresetReadout> = {
  hover: {
    label: 'Stable Hover',
    rollDeg: 1.2,
    pitchDeg: -0.8,
    yawRate: 0.35,
    voltage: '11.8 V',
    current: '14.2 A',
    motors: [54, 55, 54, 55],
    note: 'Balanced PWM output distribution across all 4 BLDC channels (simulated).',
  },
  forward: {
    label: 'Forward Cruise',
    rollDeg: 0.5,
    pitchDeg: -11.5,
    yawRate: 0.45,
    voltage: '11.5 V',
    current: '19.6 A',
    motors: [48, 49, 66, 65],
    note: 'Rear motors M3/M4 increase thrust to pitch forward (simulated).',
  },
  bank: {
    label: 'Lateral Bank',
    rollDeg: 13.0,
    pitchDeg: -2.0,
    yawRate: 0.6,
    voltage: '11.6 V',
    current: '17.8 A',
    motors: [64, 46, 63, 47],
    note: 'Port-side thrust compensation during roll attitude maneuver (simulated).',
  },
  anomaly: {
    label: 'M2 Fault Drill',
    rollDeg: -7.5,
    pitchDeg: 4.5,
    yawRate: 0.25,
    voltage: '11.1 V',
    current: '22.4 A',
    motors: [59, 31, 61, 68],
    note: 'Simulated thrust asymmetry warning on M2 — AI anomaly validation remains in R&D.',
  },
};

export function QuadcopterTwinCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [preset, setPreset] = useState<TelemetryPreset>('hover');
  const [isPaused, setIsPaused] = useState(Boolean(prefersReducedMotion));
  const [webglError, setWebglError] = useState(false);

  const presetRef = useRef<TelemetryPreset>(preset);
  const pausedRef = useRef<boolean>(isPaused);
  const reducedMotionRef = useRef<boolean>(Boolean(prefersReducedMotion));

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    reducedMotionRef.current = Boolean(prefersReducedMotion);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationId = 0;

    try {
      const width = container.clientWidth || 640;
      const height = container.clientHeight || 380;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#171717');

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(3.4, 2.35, 3.8);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Reference grid
      const grid = new THREE.GridHelper(8, 16, 0x3a3a35, 0x262622);
      grid.position.y = -0.9;
      scene.add(grid);

      // Lighting
      const ambient = new THREE.AmbientLight(0xf7f6f0, 0.9);
      scene.add(ambient);
      const keyLight = new THREE.DirectionalLight(0xf7f6f0, 1.4);
      keyLight.position.set(4, 6, 4);
      scene.add(keyLight);
      const accentLight = new THREE.DirectionalLight(0x9e1924, 0.7);
      accentLight.position.set(-4, 2, -3);
      scene.add(accentLight);

      // Quadcopter Root Group
      const drone = new THREE.Group();
      scene.add(drone);

      const frameMat = new THREE.MeshStandardMaterial({
        color: 0xdad9d1,
        metalness: 0.25,
        roughness: 0.45,
      });
      const darkMat = new THREE.MeshStandardMaterial({
        color: 0x343430,
        metalness: 0.35,
        roughness: 0.5,
      });
      const accentMat = new THREE.MeshStandardMaterial({
        color: 0x9e1924,
        emissive: 0x2a0509,
        roughness: 0.35,
      });
      const faultMat = new THREE.MeshStandardMaterial({
        color: 0xe87b5a,
        emissive: 0x45170c,
        roughness: 0.35,
      });

      // Central APM hub & plates
      const plateGeo = new THREE.BoxGeometry(0.68, 0.09, 0.68);
      const centerPlate = new THREE.Mesh(plateGeo, frameMat);
      drone.add(centerPlate);

      const apmGeo = new THREE.BoxGeometry(0.32, 0.08, 0.38);
      const apmBox = new THREE.Mesh(apmGeo, accentMat);
      apmBox.position.y = 0.085;
      drone.add(apmBox);

      // X-frame arms
      const armGeo = new THREE.BoxGeometry(2.5, 0.06, 0.11);
      const armA = new THREE.Mesh(armGeo, darkMat);
      armA.rotation.y = Math.PI / 4;
      drone.add(armA);

      const armB = new THREE.Mesh(armGeo, darkMat);
      armB.rotation.y = -Math.PI / 4;
      drone.add(armB);

      // Four motors & rotors
      const motorCoords: [number, number, boolean][] = [
        [0.86, -0.86, true], // M1 Front-Right
        [-0.86, -0.86, true], // M2 Front-Left
        [-0.86, 0.86, false], // M3 Rear-Left
        [0.86, 0.86, false], // M4 Rear-Right
      ];

      const rotors: THREE.Group[] = [];
      const motorMeshes: THREE.Mesh[] = [];

      const motorGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.15, 18);
      const bladeGeo = new THREE.BoxGeometry(0.86, 0.014, 0.055);
      const ringGeo = new THREE.TorusGeometry(0.46, 0.012, 8, 36);

      motorCoords.forEach(([x, z, isFront]) => {
        const motor = new THREE.Mesh(motorGeo, isFront ? accentMat : frameMat);
        motor.position.set(x, 0.09, z);
        drone.add(motor);
        motorMeshes.push(motor);

        const rotorGroup = new THREE.Group();
        rotorGroup.position.set(x, 0.19, z);

        const blade1 = new THREE.Mesh(bladeGeo, frameMat);
        const blade2 = new THREE.Mesh(bladeGeo, frameMat);
        blade2.rotation.y = Math.PI / 2;
        rotorGroup.add(blade1, blade2);

        const guard = new THREE.Mesh(ringGeo, darkMat);
        guard.rotation.x = Math.PI / 2;
        guard.position.y = -0.02;
        rotorGroup.add(guard);

        drone.add(rotorGroup);
        rotors.push(rotorGroup);
      });

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 640;
        const h = container.clientHeight || 380;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      let elapsed = 0;
      let lastTime = performance.now();

      const renderLoop = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const current = PRESETS[presetRef.current];
        const targetRoll = THREE.MathUtils.degToRad(current.rollDeg);
        const targetPitch = THREE.MathUtils.degToRad(current.pitchDeg);

        if (!pausedRef.current && !reducedMotionRef.current) {
          elapsed += dt;
          drone.rotation.y += dt * current.yawRate;
          drone.position.y = Math.sin(elapsed * 2.1) * 0.055;
        }

        if (reducedMotionRef.current) {
          drone.rotation.z = targetRoll;
          drone.rotation.x = targetPitch;
        } else {
          drone.rotation.z = THREE.MathUtils.lerp(drone.rotation.z, targetRoll, 0.08);
          drone.rotation.x = THREE.MathUtils.lerp(drone.rotation.x, targetPitch, 0.08);
        }

        // Highlight M2 in fault drill
        if (motorMeshes[1]) {
          motorMeshes[1].material =
            presetRef.current === 'anomaly' ? faultMat : accentMat;
        }

        if (!pausedRef.current && !reducedMotionRef.current) {
          rotors.forEach((rotor, idx) => {
            const speedFactor = current.motors[idx] / 50;
            const direction = idx % 2 === 0 ? 1 : -1;
            rotor.rotation.y += dt * 16 * speedFactor * direction;
          });
        }

        renderer?.render(scene, camera);
        animationId = requestAnimationFrame(renderLoop);
      };

      animationId = requestAnimationFrame(renderLoop);

      return () => {
        cancelAnimationFrame(animationId);
        resizeObserver.disconnect();
        [plateGeo, apmGeo, armGeo, motorGeo, bladeGeo, ringGeo].forEach((g) =>
          g.dispose(),
        );
        [frameMat, darkMat, accentMat, faultMat].forEach((m) => m.dispose());
        renderer?.dispose();
        if (renderer?.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setWebglError(true);
    }
  }, []);

  const currentData = PRESETS[preset];

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#171717] text-white">
      {/* Honest Disclaimer Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E06D76]" />
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-white">
            3D Digital Twin Preview · Simulated Visualization
          </span>
        </div>
        <span className="rounded-full bg-[#E06D76]/15 px-3 py-1 font-mono text-xs uppercase text-[#E06D76]">
          Not Live Hardware Feed (Telemetry Integration In Progress)
        </span>
      </div>

      {/* 3D Viewport + Live Telemetry Simulation Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative h-[300px] sm:h-[360px] lg:col-span-8">
          {!webglError ? (
            <div
              ref={mountRef}
              className="h-full w-full"
              aria-label="Interactive 3D quadcopter digital twin simulation"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <p className="font-display text-2xl font-bold text-[#F4F2EC]">
                F450 X-Frame Digital Twin Schematic
              </p>
              <p className="mt-2 max-w-md text-base text-[#B5B2A8]">
                WebGL preview is unavailable in this browser environment. Telemetry
                state preset: {currentData.label}.
              </p>
            </div>
          )}

          {/* Playback Controls Overlay */}
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#171717]/90 px-4 py-1.5 font-mono text-xs uppercase text-white transition-colors hover:border-[#E06D76]"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setPreset('hover')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#171717]/90 px-4 py-1.5 font-mono text-xs uppercase text-[#B5B7BF] transition-colors hover:border-[#E06D76] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Simulated Telemetry Controls & Channel Matrix */}
        <div className="flex flex-col justify-between border-t border-white/10 p-5 lg:col-span-4 lg:border-t-0 lg:border-l">
          <div>
            <span className="font-mono text-xs uppercase text-[#B5B7BF]">
              Attitude State Preset
            </span>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {(Object.keys(PRESETS) as TelemetryPreset[]).map((key) => {
                const active = preset === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPreset(key)}
                    className={`cursor-pointer rounded-xl border px-3 py-2 text-left font-mono text-xs transition-colors ${
                      active
                        ? 'border-[#790B13] bg-[#790B13] font-semibold text-white'
                        : 'border-white/10 bg-[#242424] text-white hover:border-[#E06D76]'
                    }`}
                  >
                    {PRESETS[key].label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-y border-white/10 py-4 font-mono text-xs">
              <div>
                <span className="block uppercase text-[#B5B7BF]">
                  Roll / Pitch
                </span>
                <span className="mt-1 block text-white">
                  {currentData.rollDeg}° / {currentData.pitchDeg}°
                </span>
              </div>
              <div>
                <span className="block uppercase text-[#B5B7BF]">
                  Bus (Sim)
                </span>
                <span className="mt-1 block text-white">
                  {currentData.voltage} · {currentData.current}
                </span>
              </div>
            </div>

            <div className="mt-4">
              <span className="font-mono text-xs uppercase text-[#B5B7BF]">
                Motor Output Signals (PWM % · Sim)
              </span>
              <div className="mt-2 grid grid-cols-4 gap-2 font-mono text-xs">
                {currentData.motors.map((val, i) => (
                  <div
                    key={i}
                    className={`rounded-xl border p-2 text-center ${
                      preset === 'anomaly' && i === 1
                        ? 'border-[#E06D76] text-[#E06D76]'
                        : 'border-white/10 text-white'
                    }`}
                  >
                    <span className="block text-[#B5B7BF]">M{i + 1}</span>
                    <span>{val}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-5 border-t border-white/10 pt-3 text-sm leading-relaxed text-[#B5B7BF]">
            {currentData.note}
          </p>
        </div>
      </div>
    </div>
  );
}
