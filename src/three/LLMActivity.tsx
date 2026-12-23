import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface LLMActivityProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

const AGENT_LABELS = [
  'RAG · retrieving…',
  'Agent · planning…',
  'LLM · generating tokens…',
  'Eval · scoring…',
];

const ORBIT_SKILLS = [
  { label: 'Python', radius: 3.1, speed: 0.28, angleOffset: 0, yTilt: 0.35, color: '#22d3ee' },
  { label: 'ML', radius: 3.35, speed: -0.22, angleOffset: 1.5, yTilt: -0.4, color: '#8b5cf6' },
  { label: 'RAG', radius: 3.6, speed: 0.19, angleOffset: 2.8, yTilt: 0.5, color: '#38bdf8' },
  { label: 'Agents', radius: 3.85, speed: -0.25, angleOffset: 4.1, yTilt: -0.25, color: '#a78bfa' },
  { label: 'Next.js', radius: 4.1, speed: 0.16, angleOffset: 5.2, yTilt: 0.2, color: '#22d3ee' },
  { label: 'SQL', radius: 3.45, speed: 0.21, angleOffset: 3.6, yTilt: -0.55, color: '#38bdf8' },
];

const PACKET_PATHS = [
  {
    start: new THREE.Vector3(-3.4, 2.1, -0.8),
    mid: new THREE.Vector3(-1.2, 2.8, 1.4),
    end: new THREE.Vector3(0.4, 0.5, 0.2),
    color: '#22d3ee',
  },
  {
    start: new THREE.Vector3(3.5, 1.8, -0.5),
    mid: new THREE.Vector3(1.8, -0.9, 1.8),
    end: new THREE.Vector3(-0.2, -0.3, 0.4),
    color: '#8b5cf6',
  },
  {
    start: new THREE.Vector3(-3.2, -1.9, 0.6),
    mid: new THREE.Vector3(-1.4, -2.5, 1.6),
    end: new THREE.Vector3(0.2, 0.2, -0.3),
    color: '#38bdf8',
  },
  {
    start: new THREE.Vector3(3.1, -1.7, 0.9),
    mid: new THREE.Vector3(1.9, 1.4, 1.7),
    end: new THREE.Vector3(0, 0.1, 0),
    color: '#a78bfa',
  },
];

export function LLMActivity({ isMobile, prefersReducedMotion }: LLMActivityProps) {
  const [labelShift, setLabelShift] = useState(0);
  const packetRefs = useRef<(THREE.Mesh | null)[]>([]);
  const skillOrbRefs = useRef<(THREE.Group | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => {
      setLabelShift((prev) => (prev + 1) % AGENT_LABELS.length);
    }, 3200);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  const { curves, lineObjects } = useMemo(() => {
    const c = PACKET_PATHS.map(
      (p) => new THREE.QuadraticBezierCurve3(p.start, p.mid, p.end)
    );
    const lines = c.map((curve, idx) => {
      const pts = curve.getPoints(32);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: PACKET_PATHS[idx].color,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      return new THREE.Line(geo, mat);
    });
    return { curves: c, lineObjects: lines };
  }, []);

  const tempVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (prefersReducedMotion) return;
    const elapsed = state.clock.getElapsedTime();

    // Move data packets along curved Bezier paths
    packetRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const curve = curves[idx % curves.length];
      const t = (elapsed * (0.28 + idx * 0.05) + idx * 0.25) % 1;
      curve.getPoint(t, tempVec);
      mesh.position.copy(tempVec);
    });

    // Orbiting skill orbs
    skillOrbRefs.current.forEach((grp, idx) => {
      if (!grp) return;
      const cfg = ORBIT_SKILLS[idx];
      const angle = elapsed * cfg.speed + cfg.angleOffset;
      const x = Math.cos(angle) * cfg.radius;
      const z = Math.sin(angle) * cfg.radius;
      const y = Math.sin(angle * 1.2) * cfg.yTilt * 1.4;
      grp.position.set(x, y, z);
    });
  });

  const visibleAgents = isMobile ? PACKET_PATHS.slice(0, 2) : PACKET_PATHS;
  const visibleSkills = isMobile ? ORBIT_SKILLS.slice(0, 4) : ORBIT_SKILLS;

  return (
    <group>
      {/* Curved data-packet paths + glowing packets + floating glass agent HUDs */}
      {visibleAgents.map((path, idx) => (
        <group key={path.color + idx}>
          <primitive object={lineObjects[idx]} />

          <mesh
            ref={(el) => {
              packetRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.075, 10, 10]} />
            <meshBasicMaterial
              color={path.color}
              toneMapped={false}
              transparent
              opacity={0.95}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          <group position={path.start}>
            <Html
              center
              distanceFactor={10}
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              <div className="whitespace-nowrap rounded-lg border border-cyan-400/25 bg-[#050810]/75 px-2.5 py-1 font-mono text-[10px] tracking-wide text-cyan-200/90 backdrop-blur-md shadow-[0_0_20px_rgba(34,211,238,0.18)]">
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                {AGENT_LABELS[(idx + labelShift) % AGENT_LABELS.length]}
              </div>
            </Html>
          </group>
        </group>
      ))}

      {/* Orbiting skill orbs */}
      {visibleSkills.map((skill, idx) => (
        <group
          key={skill.label}
          ref={(el) => {
            skillOrbRefs.current[idx] = el;
          }}
        >
          <mesh>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial
              color={skill.color}
              toneMapped={false}
              transparent
              opacity={0.9}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <Html
            center
            distanceFactor={11}
            position={[0, 0.22, 0]}
            style={{ pointerEvents: 'none', userSelect: 'none' }}
          >
            <span className="rounded-full border border-white/15 bg-[#050810]/70 px-2 py-0.5 font-mono text-[9px] text-slate-200/85 backdrop-blur-sm">
              {skill.label}
            </span>
          </Html>
        </group>
      ))}
    </group>
  );
}
