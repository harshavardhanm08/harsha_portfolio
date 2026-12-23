import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NeuralCoreProps {
  isMobile: boolean;
  isTouch: boolean;
  prefersReducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  pulseTimeRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

const CYAN = new THREE.Color('#22d3ee');
const VIOLET = new THREE.Color('#a78bfa');
const HOT_GLOW = new THREE.Color('#e0f2fe');

export function NeuralCore({
  isMobile,
  isTouch,
  prefersReducedMotion,
  scrollProgressRef,
  pulseTimeRef,
  mouseRef,
}: NeuralCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const holoRef = useRef<THREE.Mesh>(null);

  const nodeCount = isMobile ? 200 : 420;
  const radius = 2.0;

  const { basePositions, lineGeometry, baseColors } = useMemo(() => {
    const positions: THREE.Vector3[] = [];
    const colors: THREE.Color[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const shellOffset = 0.82 + 0.32 * Math.sin(i * 1.73) * Math.cos(i * 0.61);
      const r = radius * shellOffset;

      const x = Math.cos(theta) * rAtY * r;
      const z = Math.sin(theta) * rAtY * r;
      positions.push(new THREE.Vector3(x, y * r, z));

      const t = (y + 1) * 0.5;
      colors.push(CYAN.clone().lerp(VIOLET, t));
    }

    const maxDist = isMobile ? 0.9 : 0.76;
    const maxDistSq = maxDist * maxDist;
    const lineVerts: number[] = [];
    const lineColors: number[] = [];

    for (let i = 0; i < nodeCount; i++) {
      let connections = 0;
      for (let j = i + 1; j < nodeCount && connections < 4; j++) {
        if (positions[i].distanceToSquared(positions[j]) < maxDistSq) {
          lineVerts.push(
            positions[i].x,
            positions[i].y,
            positions[i].z,
            positions[j].x,
            positions[j].y,
            positions[j].z
          );
          const ci = colors[i];
          const cj = colors[j];
          lineColors.push(ci.r, ci.g, ci.b, cj.r, cj.g, cj.b);
          connections++;
        }
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));

    return { basePositions: positions, lineGeometry: geometry, baseColors: colors };
  }, [nodeCount, isMobile]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const cursorWorld = useMemo(() => new THREE.Vector3(), []);

  // Initialize instanceMatrix & instanceColor BEFORE the first WebGL render
  useLayoutEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    for (let i = 0; i < nodeCount; i++) {
      dummy.position.copy(basePositions[i]);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, baseColors[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [basePositions, baseColors, dummy, nodeCount]);

  useFrame((state) => {
    const group = groupRef.current;
    const mesh = instancedRef.current;
    if (!group || !mesh) return;

    const elapsed = state.clock.getElapsedTime();
    const scrollP = scrollProgressRef.current;
    const pulseAge = (performance.now() - pulseTimeRef.current) / 1000;
    const hasPulseWave = pulseAge >= 0 && pulseAge < 1.6;
    const waveRadius = pulseAge * 3.4;

    if (!prefersReducedMotion) {
      const mx = !isTouch ? mouseRef.current.x * 0.28 : 0;
      const my = !isTouch ? mouseRef.current.y * 0.22 : 0;
      group.rotation.y = elapsed * 0.16 + scrollP * Math.PI * 0.65 + mx;
      group.rotation.x = Math.sin(elapsed * 0.2) * 0.14 - my;
      if (holoRef.current) {
        holoRef.current.rotation.y = -elapsed * 0.08;
        holoRef.current.rotation.z = elapsed * 0.05;
      }
    }

    if (!isTouch && !prefersReducedMotion) {
      cursorWorld.set(mouseRef.current.x * 3.0, mouseRef.current.y * 2.2, 1.4);
    } else {
      cursorWorld.set(Math.cos(elapsed * 0.55) * 1.8, Math.sin(elapsed * 0.45) * 1.4, 1.4);
    }

    const contactBoost = scrollP > 0.82 ? (scrollP - 0.82) * 1.5 : 0;
    const pulseBase = prefersReducedMotion ? 1 : 1 + Math.sin(elapsed * 1.5) * 0.04;

    for (let i = 0; i < nodeCount; i++) {
      const bp = basePositions[i];
      const wave = prefersReducedMotion
        ? 0
        : Math.sin(elapsed * 1.8 + i * 0.25) * 0.035;

      worldPos.copy(bp).applyMatrix4(group.matrixWorld);
      const distToCursor = worldPos.distanceTo(cursorWorld);
      const proximity = Math.max(0, 1 - distToCursor / 2.3);

      const radialDist = bp.length();
      const pulseHit = hasPulseWave
        ? Math.max(0, 1 - Math.abs(radialDist - waveRadius) / 0.75)
        : 0;

      const factor = pulseBase + wave + proximity * 0.1 + pulseHit * 0.16;
      dummy.position.set(bp.x * factor, bp.y * factor, bp.z * factor);

      const scale = 0.85 + proximity * 0.95 + pulseHit * 1.1 + contactBoost * 0.25;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      tempColor
        .copy(baseColors[i])
        .lerp(HOT_GLOW, Math.min(1, proximity * 0.85 + pulseHit * 0.9 + contactBoost * 0.3));
      mesh.setColorAt(i, tempColor);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    if (linesRef.current) {
      const mat = linesRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 0.36 + contactBoost * 0.16 + (hasPulseWave ? 0.18 : 0);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={holoRef} scale={1.18}>
        <icosahedronGeometry args={[2.0, 2]} />
        <meshBasicMaterial
          color="#22d3ee"
          wireframe
          transparent
          opacity={0.09}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <instancedMesh ref={instancedRef} args={[undefined, undefined, nodeCount]}>
        <sphereGeometry args={[0.068, 10, 10]} />
        <meshBasicMaterial
          color="#ffffff"
          toneMapped={false}
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>

      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.38}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
