import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface OrbitRingsProps {
  activeRingIndex: number | null;
  prefersReducedMotion: boolean;
}

const RING_CONFIGS = [
  { radius: 2.25, tiltX: 0.45, tiltZ: 0.2, color: '#22d3ee', speed: 0.18 },
  { radius: 2.6, tiltX: -0.55, tiltZ: 0.4, color: '#8b5cf6', speed: -0.14 },
  { radius: 2.95, tiltX: 0.25, tiltZ: -0.5, color: '#38bdf8', speed: 0.12 },
  { radius: 3.3, tiltX: -0.3, tiltZ: -0.25, color: '#a78bfa', speed: -0.1 },
  { radius: 3.65, tiltX: 0.6, tiltZ: 0.15, color: '#06b6d4', speed: 0.09 },
];

export function OrbitRings({ activeRingIndex, prefersReducedMotion }: OrbitRingsProps) {
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);

  const geometries = useMemo(() => {
    return RING_CONFIGS.map((cfg) => new THREE.TorusGeometry(cfg.radius, 0.014, 8, 96));
  }, []);

  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    ringRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = RING_CONFIGS[idx];
      if (!prefersReducedMotion) {
        mesh.rotation.z = elapsed * cfg.speed;
      }

      const isActive = activeRingIndex === idx;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      const targetOpacity = activeRingIndex === null ? 0.22 : isActive ? 0.72 : 0.08;
      mat.opacity += (targetOpacity - mat.opacity) * 0.1;

      const targetScale = isActive ? 1.04 : 1.0;
      mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    });
  });

  return (
    <group>
      {RING_CONFIGS.map((cfg, idx) => (
        <mesh
          key={cfg.radius}
          ref={(el) => {
            ringRefs.current[idx] = el;
          }}
          geometry={geometries[idx]}
          rotation={[cfg.tiltX, 0, cfg.tiltZ]}
        >
          <meshBasicMaterial
            color={cfg.color}
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
