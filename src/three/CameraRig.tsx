import { useLayoutEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
  isTouch: boolean;
  prefersReducedMotion: boolean;
}

interface StationKeyframe {
  t: number;
  pos: [number, number, number];
  lookAt: [number, number, number];
}

const STATIONS: StationKeyframe[] = [
  { t: 0.0, pos: [-1.5, 0.25, 10.6], lookAt: [-1.1, 0.0, 0] },
  { t: 0.15, pos: [2.2, 0.6, 8.6], lookAt: [1.1, 0.1, 0] },
  { t: 0.3, pos: [-2.2, 2.0, 9.8], lookAt: [0, 0, 0] },
  { t: 0.48, pos: [3.2, -0.4, 9.4], lookAt: [0.3, 0, 0] },
  { t: 0.64, pos: [-1.9, -1.6, 9.0], lookAt: [0, -0.2, 0] },
  { t: 0.78, pos: [1.8, 1.5, 9.6], lookAt: [0, 0.1, 0] },
  { t: 0.9, pos: [-1.2, 2.2, 10.2], lookAt: [0, 0.2, 0] },
  { t: 1.0, pos: [0, 0.2, 11.4], lookAt: [0, 0, 0] },
];

export function CameraRig({
  scrollProgressRef,
  mouseRef,
  isMobile,
  isTouch,
  prefersReducedMotion,
}: CameraRigProps) {
  const { camera } = useThree();

  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);
  const currentLook = useMemo(() => new THREE.Vector3(-1.1, 0, 0), []);
  const pA = useMemo(() => new THREE.Vector3(), []);
  const pB = useMemo(() => new THREE.Vector3(), []);
  const lA = useMemo(() => new THREE.Vector3(), []);
  const lB = useMemo(() => new THREE.Vector3(), []);

  // Frame the hero composition synchronously on mount before the first painted frame
  useLayoutEffect(() => {
    const hero = STATIONS[0];
    const startX = isMobile ? hero.pos[0] * 0.15 : hero.pos[0];
    const startZ = isMobile ? hero.pos[2] + 2.2 : hero.pos[2];
    const lookX = isMobile ? hero.lookAt[0] * 0.15 : hero.lookAt[0];

    camera.position.set(startX, hero.pos[1], startZ);
    currentLook.set(lookX, hero.lookAt[1], hero.lookAt[2]);
    camera.lookAt(currentLook);
    camera.updateProjectionMatrix();
  }, [camera, currentLook, isMobile]);

  useFrame((state) => {
    const t = prefersReducedMotion ? 0 : Math.min(1, Math.max(0, scrollProgressRef.current));

    let idx = 0;
    while (idx < STATIONS.length - 2 && t > STATIONS[idx + 1].t) {
      idx++;
    }
    const a = STATIONS[idx];
    const b = STATIONS[idx + 1];
    const span = Math.max(0.0001, b.t - a.t);
    const localT = Math.min(1, Math.max(0, (t - a.t) / span));
    const smoothT = localT * localT * (3 - 2 * localT);

    pA.set(...a.pos);
    pB.set(...b.pos);
    lA.set(...a.lookAt);
    lB.set(...b.lookAt);

    targetPos.copy(pA).lerp(pB, smoothT);
    targetLook.copy(lA).lerp(lB, smoothT);

    if (isMobile) {
      targetPos.x *= 0.15;
      targetLook.x *= 0.15;
      targetPos.z += 2.2;
    }

    if (!prefersReducedMotion) {
      if (!isTouch) {
        targetPos.x += mouseRef.current.x * 0.95;
        targetPos.y += mouseRef.current.y * 0.65;
      } else {
        const elapsed = state.clock.getElapsedTime();
        targetPos.x += Math.sin(elapsed * 0.35) * 0.25;
        targetPos.y += Math.cos(elapsed * 0.25) * 0.15;
      }
    }

    camera.position.lerp(targetPos, 0.065);
    currentLook.lerp(targetLook, 0.075);
    camera.lookAt(currentLook);
  });

  return null;
}
