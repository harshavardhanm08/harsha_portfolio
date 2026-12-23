import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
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
  { label: 'Python', radius: 2.5, speed: 0.28, angleOffset: 0, yTilt: 0.35, color: '#22d3ee' },
  { label: 'ML', radius: 2.75, speed: -0.22, angleOffset: 1.5, yTilt: -0.4, color: '#8b5cf6' },
  { label: 'RAG', radius: 3.0, speed: 0.19, angleOffset: 2.8, yTilt: 0.5, color: '#38bdf8' },
  { label: 'Agents', radius: 3.25, speed: -0.25, angleOffset: 4.1, yTilt: -0.25, color: '#a78bfa' },
  { label: 'Next.js', radius: 3.5, speed: 0.16, angleOffset: 5.2, yTilt: 0.2, color: '#22d3ee' },
  { label: 'SQL', radius: 2.85, speed: 0.21, angleOffset: 3.6, yTilt: -0.55, color: '#38bdf8' },
];

const PACKET_PATHS = [
  {
    start: new THREE.Vector3(-3.0, 2.0, -0.6),
    mid: new THREE.Vector3(-1.1, 2.5, 1.3),
    end: new THREE.Vector3(0.4, 0.5, 0.2),
    color: '#22d3ee',
  },
  {
    start: new THREE.Vector3(3.1, 1.7, -0.4),
    mid: new THREE.Vector3(1.6, -0.8, 1.6),
    end: new THREE.Vector3(-0.2, -0.3, 0.4),
    color: '#8b5cf6',
  },
  {
    start: new THREE.Vector3(-2.9, -1.8, 0.5),
    mid: new THREE.Vector3(-1.3, -2.3, 1.5),
    end: new THREE.Vector3(0.2, 0.2, -0.3),
    color: '#38bdf8',
  },
  {
    start: new THREE.Vector3(2.9, -1.6, 0.8),
    mid: new THREE.Vector3(1.7, 1.3, 1.5),
    end: new THREE.Vector3(0, 0.1, 0),
    color: '#a78bfa',
  },
];

function createPillTexture(text: string, accent: string, isAgent: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = isAgent ? 360 : 180;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Rounded pill background
    const r = 20;
    const pad = 4;
    const w = canvas.width - pad * 2;
    const h = canvas.height - pad * 2;
    ctx.beginPath();
    ctx.roundRect(pad, pad, w, h, r);
    ctx.fillStyle = 'rgba(5, 8, 16, 0.84)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = isAgent ? 'rgba(34, 211, 238, 0.45)' : 'rgba(255, 255, 255, 0.22)';
    ctx.stroke();

    if (isAgent) {
      ctx.beginPath();
      ctx.arc(26, canvas.height / 2, 5, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
    }

    ctx.font = isAgent ? '600 20px monospace' : '600 22px monospace';
    ctx.fillStyle = isAgent ? '#bae6fd' : '#e2e8f0';
    ctx.textBaseline = 'middle';
    ctx.textAlign = isAgent ? 'left' : 'center';
    ctx.fillText(text, isAgent ? 42 : canvas.width / 2, canvas.height / 2 + 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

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
        opacity: 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      return new THREE.Line(geo, mat);
    });
    return { curves: c, lineObjects: lines };
  }, []);

  const agentTextures = useMemo(
    () =>
      AGENT_LABELS.map((label, i) =>
        createPillTexture(label, PACKET_PATHS[i % PACKET_PATHS.length].color, true)
      ),
    []
  );

  const skillTextures = useMemo(
    () => ORBIT_SKILLS.map((s) => createPillTexture(s.label, s.color, false)),
    []
  );

  const tempVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (prefersReducedMotion) return;
    const elapsed = state.clock.getElapsedTime();

    packetRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const curve = curves[idx % curves.length];
      const t = (elapsed * (0.28 + idx * 0.05) + idx * 0.25) % 1;
      curve.getPoint(t, tempVec);
      mesh.position.copy(tempVec);
    });

    skillOrbRefs.current.forEach((grp, idx) => {
      if (!grp) return;
      const cfg = ORBIT_SKILLS[idx];
      const angle = elapsed * cfg.speed + cfg.angleOffset;
      const x = Math.cos(angle) * cfg.radius;
      const z = Math.sin(angle) * cfg.radius;
      const y = Math.sin(angle * 1.2) * cfg.yTilt * 1.25;
      grp.position.set(x, y, z);
    });
  });

  const visibleAgents = isMobile ? PACKET_PATHS.slice(0, 2) : PACKET_PATHS;
  const visibleSkills = isMobile ? ORBIT_SKILLS.slice(0, 4) : ORBIT_SKILLS;

  return (
    <group>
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

          <sprite position={path.start} scale={[1.85, 0.34, 1]}>
            <spriteMaterial
              map={agentTextures[(idx + labelShift) % agentTextures.length]}
              transparent
              depthWrite={false}
            />
          </sprite>
        </group>
      ))}

      {visibleSkills.map((skill, idx) => (
        <group
          key={skill.label}
          ref={(el) => {
            skillOrbRefs.current[idx] = el;
          }}
        >
          <mesh>
            <sphereGeometry args={[0.085, 12, 12]} />
            <meshBasicMaterial
              color={skill.color}
              toneMapped={false}
              transparent
              opacity={0.92}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <sprite position={[0, 0.24, 0]} scale={[0.92, 0.32, 1]}>
            <spriteMaterial map={skillTextures[idx]} transparent depthWrite={false} />
          </sprite>
        </group>
      ))}
    </group>
  );
}
