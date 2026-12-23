import { Component, type ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { NeuralCore } from './NeuralCore';
import { OrbitRings } from './OrbitRings';
import { LLMActivity } from './LLMActivity';
import { FloatingObjects } from './FloatingObjects';
import { StarfieldAndStream } from './StarfieldAndStream';
import { CameraRig } from './CameraRig';
import { NeuralFallbackCanvas } from './NeuralFallbackCanvas';
import type { EnvironmentState } from '../hooks/useEnvironment';

interface NeuralUniverseCanvasProps {
  env: EnvironmentState;
  scrollProgressRef: React.MutableRefObject<number>;
  activeRingIndex: number | null;
  pulseTimeRef: React.MutableRefObject<number>;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function NeuralUniverseCanvas({
  env,
  scrollProgressRef,
  activeRingIndex,
  pulseTimeRef,
}: NeuralUniverseCanvasProps) {
  const [isTabHidden, setIsTabHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  );
  const [webglFailed, setWebglFailed] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onVisibilityChange = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    if (env.isTouch || env.prefersReducedMotion) return;
    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [env.isTouch, env.prefersReducedMotion]);

  if (!env.webglSupported || webglFailed) {
    return <NeuralFallbackCanvas />;
  }

  return (
    <WebGLErrorBoundary fallback={<NeuralFallbackCanvas />}>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#050810]"
      >
        <Canvas
          dpr={env.isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ fov: 48, near: 0.1, far: 100, position: [-1.5, 0.25, 10.6] }}
          frameloop={isTabHidden ? 'never' : 'always'}
          onCreated={({ gl }) => {
            if (!gl || !gl.getContext()) {
              setWebglFailed(true);
            }
          }}
          gl={{
            antialias: !env.isMobile,
            powerPreference: 'default',
            alpha: false,
            failIfMajorPerformanceCaveat: false,
          }}
        >
          <color attach="background" args={['#050810']} />
          <fog attach="fog" args={['#050810', 11, 36]} />
          <ambientLight intensity={0.45} />
          <pointLight position={[5, 4, 5]} intensity={1.0} color="#22d3ee" />
          <pointLight position={[-5, -3, 3]} intensity={0.85} color="#8b5cf6" />

          <CameraRig
            scrollProgressRef={scrollProgressRef}
            mouseRef={mouseRef}
            isMobile={env.isMobile}
            isTouch={env.isTouch}
            prefersReducedMotion={env.prefersReducedMotion}
          />

          <NeuralCore
            isMobile={env.isMobile}
            isTouch={env.isTouch}
            prefersReducedMotion={env.prefersReducedMotion}
            scrollProgressRef={scrollProgressRef}
            pulseTimeRef={pulseTimeRef}
            mouseRef={mouseRef}
          />

          <OrbitRings
            activeRingIndex={activeRingIndex}
            prefersReducedMotion={env.prefersReducedMotion}
          />

          <LLMActivity
            isMobile={env.isMobile}
            prefersReducedMotion={env.prefersReducedMotion}
          />

          <FloatingObjects
            isMobile={env.isMobile}
            isTouch={env.isTouch}
            prefersReducedMotion={env.prefersReducedMotion}
            mouseRef={mouseRef}
          />

          <StarfieldAndStream
            isMobile={env.isMobile}
            prefersReducedMotion={env.prefersReducedMotion}
            scrollProgressRef={scrollProgressRef}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
