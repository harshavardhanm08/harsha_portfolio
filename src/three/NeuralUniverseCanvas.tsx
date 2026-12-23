import { Component, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import type { EffectComposer as EffectComposerImpl } from 'postprocessing';
import * as THREE from 'three';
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
  onSceneReady: () => void;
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

class PostProcessingErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function PostProcessingEffects({
  isMobile,
  prefersReducedMotion,
}: {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}) {
  const composerRef = useRef<EffectComposerImpl>(null);
  const { size, gl } = useThree();

  // Keep EffectComposer explicitly sized to the real viewport from frame 1
  useLayoutEffect(() => {
    const composer = composerRef.current;
    if (!composer) return;
    const w = Math.max(1, size.width || window.innerWidth);
    const h = Math.max(1, size.height || window.innerHeight);
    composer.setSize(w, h);
  }, [size.width, size.height, gl]);

  if (isMobile || prefersReducedMotion) return null;

  return (
    <PostProcessingErrorBoundary>
      <EffectComposer ref={composerRef} multisampling={0}>
        <Bloom
          intensity={0.26}
          luminanceThreshold={0.42}
          luminanceSmoothing={0.85}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.18} darkness={0.62} />
      </EffectComposer>
    </PostProcessingErrorBoundary>
  );
}

function SceneLifecycle({
  containerRef,
  onSceneReady,
  onContextLost,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  onSceneReady: () => void;
  onContextLost: () => void;
}) {
  const { gl, scene, camera, setFrameloop, setSize } = useThree();
  const frameCountRef = useRef(0);
  const readyFiredRef = useRef(false);

  // Sync WebGL renderer & camera size from container / viewport and pre-compile shaders before reveal
  useLayoutEffect(() => {
    const syncSize = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect?.width || window.innerWidth));
      const h = Math.max(1, Math.round(rect?.height || window.innerHeight));
      setSize(w, h);
      gl.setSize(w, h, false);
      gl.domElement.style.width = '100%';
      gl.domElement.style.height = '100%';
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    };

    syncSize();
    // Pre-compile materials & warm up one render so there is no first-frame hitch
    gl.compile(scene, camera);
    gl.render(scene, camera);

    const observer = new ResizeObserver(() => {
      syncSize();
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [gl, scene, camera, setSize, containerRef]);

  // Attach context-loss listener inside useEffect so StrictMode unmount removes it cleanly
  useEffect(() => {
    const canvas = gl.domElement;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    canvas.addEventListener('webglcontextlost', handleContextLost, false);
    return () => {
      canvas.removeEventListener('webglcontextlost', handleContextLost, false);
    };
  }, [gl, onContextLost]);

  // Always start in running ('always') mode; only pause after first frame if tab is truly hidden
  useEffect(() => {
    setFrameloop('always');
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && readyFiredRef.current) {
        setFrameloop('never');
      } else {
        setFrameloop('always');
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      setFrameloop('always');
    };
  }, [setFrameloop]);

  useFrame(() => {
    frameCountRef.current += 1;
    if (!readyFiredRef.current && frameCountRef.current >= 2) {
      readyFiredRef.current = true;
      window.dispatchEvent(new Event('resize'));
      onSceneReady();
    }
  });

  return null;
}

export default function NeuralUniverseCanvas({
  env,
  scrollProgressRef,
  activeRingIndex,
  pulseTimeRef,
  onSceneReady,
}: NeuralUniverseCanvasProps) {
  const [webglFailed, setWebglFailed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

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
    return <NeuralFallbackCanvas onSceneReady={onSceneReady} />;
  }

  return (
    <WebGLErrorBoundary fallback={<NeuralFallbackCanvas onSceneReady={onSceneReady} />}>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="neural-canvas-stage"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100dvh',
          minHeight: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <Canvas
          dpr={env.isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ fov: 48, near: 0.1, far: 100, position: [-1.5, 0.25, 10.6] }}
          frameloop="always"
          style={{ width: '100%', height: '100%', display: 'block' }}
          onCreated={({ gl }) => {
            if (!gl?.getContext()) {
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

          <SceneLifecycle
            containerRef={containerRef}
            onSceneReady={onSceneReady}
            onContextLost={() => setWebglFailed(true)}
          />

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

          <PostProcessingEffects
            isMobile={env.isMobile}
            prefersReducedMotion={env.prefersReducedMotion}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
