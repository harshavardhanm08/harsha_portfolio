import { Component, type ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { NeuralCore } from './NeuralCore';
import { OrbitRings } from './OrbitRings';
import { LLMActivity } from './LLMActivity';
import { FloatingObjects } from './FloatingObjects';
import { StarfieldAndStream } from './StarfieldAndStream';
import { CameraRig } from './CameraRig';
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

function StaticCosmicFallback() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-[#050810] fallback-starfield"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_40%,rgba(34,211,238,0.12),rgba(139,92,246,0.08)_42%,transparent_75%)]" />
    </div>
  );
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
  // Global normalized mouse position (-1..1) so cursor parallax works across all z-10 UI layers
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

  if (!env.webglSupported) {
    return <StaticCosmicFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticCosmicFallback />}>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#050810]"
      >
        <Canvas
          dpr={env.isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ fov: 48, near: 0.1, far: 100, position: [-1.5, 0.25, 10.6] }}
          frameloop={isTabHidden ? 'never' : 'always'}
          gl={{
            antialias: !env.isMobile,
            powerPreference: 'high-performance',
            alpha: false,
          }}
        >
          <color attach="background" args={['#050810']} />
          <fog attach="fog" args={['#050810', 11, 36]} />
          <ambientLight intensity={0.35} />
          <pointLight position={[5, 4, 5]} intensity={0.85} color="#22d3ee" />
          <pointLight position={[-5, -3, 3]} intensity={0.75} color="#8b5cf6" />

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

          {!env.isMobile && !env.prefersReducedMotion && (
            <EffectComposer multisampling={0}>
              <Bloom
                intensity={0.26}
                luminanceThreshold={0.42}
                luminanceSmoothing={0.88}
                mipmapBlur
              />
              <Vignette eskil={false} offset={0.18} darkness={0.65} />
            </EffectComposer>
          )}
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
