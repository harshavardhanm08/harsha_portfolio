import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingObjectsProps {
  isMobile: boolean;
  isTouch: boolean;
  prefersReducedMotion: boolean;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

const OBJECTS = [
  { type: 'torusKnot', pos: [-5.2, 2.4, -2.2], scale: 0.44, color: '#22d3ee', depth: 1.1, wireframe: false },
  { type: 'torus', pos: [5.4, -2.0, -1.8], scale: 0.54, color: '#8b5cf6', depth: 1.3, wireframe: true },
  { type: 'box', pos: [-4.6, -2.3, -1.0], scale: 0.48, color: '#38bdf8', depth: 0.9, wireframe: false },
  { type: 'octa', pos: [4.8, 2.7, -2.4], scale: 0.52, color: '#a78bfa', depth: 1.2, wireframe: true },
  { type: 'dodeca', pos: [0.8, 3.3, -3.5], scale: 0.5, color: '#22d3ee', depth: 0.8, wireframe: true },
  { type: 'ico', pos: [-2.4, -3.2, -2.8], scale: 0.45, color: '#8b5cf6', depth: 1.0, wireframe: false },
  { type: 'cone', pos: [3.6, 0.4, -3.8], scale: 0.42, color: '#38bdf8', depth: 0.7, wireframe: true },
  { type: 'box', pos: [-6.1, 0.2, -3.2], scale: 0.4, color: '#a78bfa', depth: 1.1, wireframe: true },
  { type: 'torus', pos: [1.2, -3.1, -2.2], scale: 0.38, color: '#22d3ee', depth: 1.2, wireframe: false },
] as const;

export function FloatingObjects({
  isMobile,
  isTouch,
  prefersReducedMotion,
  mouseRef,
}: FloatingObjectsProps) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    if (prefersReducedMotion) return;
    const elapsed = state.clock.getElapsedTime();
    const mx = !isTouch ? mouseRef.current.x : 0;
    const my = !isTouch ? mouseRef.current.y : 0;

    meshRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = OBJECTS[idx];
      mesh.rotation.x = elapsed * (0.2 + idx * 0.035);
      mesh.rotation.y = elapsed * (0.26 - idx * 0.03);

      const floatY = Math.sin(elapsed * 0.75 + idx * 1.2) * 0.28;
      const floatX = Math.cos(elapsed * 0.5 + idx * 0.9) * 0.16;
      const targetX = cfg.pos[0] + floatX + mx * cfg.depth * 0.85;
      const targetY = cfg.pos[1] + floatY + my * cfg.depth * 0.65;

      mesh.position.x += (targetX - mesh.position.x) * 0.08;
      mesh.position.y += (targetY - mesh.position.y) * 0.08;
      mesh.position.z = cfg.pos[2];
    });
  });

  const visibleObjects = isMobile ? OBJECTS.slice(0, 4) : OBJECTS;

  return (
    <group>
      {visibleObjects.map((obj, idx) => (
        <mesh
          key={obj.type + idx}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          position={[...obj.pos]}
          scale={obj.scale}
        >
          {obj.type === 'torusKnot' && <torusKnotGeometry args={[0.75, 0.22, 64, 12]} />}
          {obj.type === 'ico' && <icosahedronGeometry args={[1, 0]} />}
          {obj.type === 'torus' && <torusGeometry args={[0.85, 0.24, 12, 32]} />}
          {obj.type === 'box' && <boxGeometry args={[1.05, 1.05, 1.05]} />}
          {obj.type === 'octa' && <octahedronGeometry args={[1, 0]} />}
          {obj.type === 'dodeca' && <dodecahedronGeometry args={[0.9, 0]} />}
          {obj.type === 'cone' && <coneGeometry args={[0.8, 1.4, 6]} />}
          <meshStandardMaterial
            color={obj.color}
            wireframe={obj.wireframe}
            transparent
            opacity={obj.wireframe ? 0.34 : 0.42}
            roughness={0.2}
            metalness={0.65}
            emissive={obj.color}
            emissiveIntensity={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}
