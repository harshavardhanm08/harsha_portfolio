import { useEffect, useState } from 'react';

export interface EnvironmentState {
  isMobile: boolean;
  isTouch: boolean;
  prefersReducedMotion: boolean;
  webglSupported: boolean;
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function useEnvironment(): EnvironmentState {
  const [state, setState] = useState<EnvironmentState>(() => ({
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    isTouch:
      typeof window !== 'undefined'
        ? 'ontouchstart' in window || navigator.maxTouchPoints > 0
        : false,
    prefersReducedMotion:
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false,
    webglSupported: checkWebGLSupport(),
  }));

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleResize = () => {
      setState((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 768,
      }));
    };
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setState((prev) => ({
        ...prev,
        prefersReducedMotion: e.matches,
      }));
    };

    window.addEventListener('resize', handleResize, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);
    return () => {
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return state;
}
