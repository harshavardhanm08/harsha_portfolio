import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface StarfieldAndStreamProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}

export function StarfieldAndStream({
  isMobile,
  prefersReducedMotion,
  scrollProgressRef,
}: StarfieldAndStreamProps) {
  const starsRef = useRef<THREE.Points>(null);
  const streamRef = useRef<THREE.Points>(null);
  const dustRef = useRef<THREE.Points>(null);
  const meteorRef = useRef<THREE.Mesh>(null);
  const lastScrollRef = useRef(0);
  const boostRef = useRef(0);

  const starCount = isMobile ? 1200 : 2500;
  const streamCount = isMobile ? 220 : 480;
  const dustCount = isMobile ? 80 : 180;

  const starGeo = useMemo(() => {
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const c1 = new THREE.Color('#f8fafc');
    const c2 = new THREE.Color('#22d3ee');
    const c3 = new THREE.Color('#8b5cf6');

    for (let i = 0; i < starCount; i++) {
      const r = 10 + Math.random() * 32;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const pick = Math.random();
      const col = pick < 0.65 ? c1 : pick < 0.85 ? c2 : c3;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [starCount]);

  const streamGeo = useMemo(() => {
    const positions = new Float32Array(streamCount * 3);
    for (let i = 0; i < streamCount; i++) {
      const angle = (i / streamCount) * Math.PI * 2;
      const radius = 3.15 + (Math.random() - 0.5) * 1.4;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.55;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [streamCount]);

  const dustGeo = useMemo(() => {
    const positions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = 2 + Math.random() * 6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [dustCount]);

  useFrame((state, delta) => {
    if (prefersReducedMotion) return;
    const elapsed = state.clock.getElapsedTime();

    // Detect scroll velocity to briefly accelerate token particles
    const scrollDelta = Math.abs(scrollProgressRef.current - lastScrollRef.current);
    lastScrollRef.current = scrollProgressRef.current;
    boostRef.current = Math.min(2.5, boostRef.current * 0.92 + scrollDelta * 35);

    if (starsRef.current) {
      starsRef.current.rotation.y = elapsed * 0.015;
    }
    if (streamRef.current) {
      streamRef.current.rotation.y -= delta * (0.14 + boostRef.current * 0.45);
      streamRef.current.rotation.x = Math.sin(elapsed * 0.12) * 0.1;
    }
    if (dustRef.current) {
      dustRef.current.rotation.y = elapsed * 0.025;
      dustRef.current.position.y = Math.sin(elapsed * 0.2) * 0.2;
    }

    // Occasional shooting star streak
    if (meteorRef.current) {
      const cycle = elapsed % 9;
      if (cycle < 1.1) {
        const p = cycle / 1.1;
        meteorRef.current.visible = true;
        meteorRef.current.position.set(-10 + p * 22, 6 - p * 11, -8);
      } else {
        meteorRef.current.visible = false;
      }
    }
  });

  return (
    <group>
      <points ref={starsRef} geometry={starGeo}>
        <pointsMaterial
          size={0.075}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <points ref={streamRef} geometry={streamGeo}>
        <pointsMaterial
          size={0.055}
          color="#38bdf8"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <points ref={dustRef} geometry={dustGeo}>
        <pointsMaterial
          size={0.04}
          color="#a78bfa"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <mesh ref={meteorRef} visible={false} rotation={[0, 0, -Math.PI / 5]}>
        <cylinderGeometry args={[0.01, 0.035, 1.4, 6]} />
        <meshBasicMaterial
          color="#a5f3fc"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
