import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../data/profile';

interface PreloaderProps {
  sceneReady: boolean;
  onComplete: () => void;
}

export function Preloader({ sceneReady, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [minElapsed, setMinElapsed] = useState(false);
  const completedRef = useRef(false);
  const sceneReadyRef = useRef(sceneReady);
  sceneReadyRef.current = sceneReady;

  // Mount-only timer: ramps progress to 92% and enforces minimum 380ms display + 3000ms safety ceiling
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setVisible(false);
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
      return;
    }

    const start = performance.now();
    const minDuration = 380;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      if (elapsed >= minDuration) {
        setMinElapsed(true);
      }
      const next = Math.min(92, Math.round((elapsed / minDuration) * 92));
      setProgress((prev) => (sceneReadyRef.current ? 100 : Math.max(prev, next)));
      if (elapsed < minDuration) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    const safetyTimer = setTimeout(() => {
      setProgress(100);
      setVisible(false);
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }, 3000);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(safetyTimer);
    };
  }, [onComplete]);

  // Dismiss immediately once BOTH the 3D scene has painted real frames AND minimum display elapsed
  useEffect(() => {
    if (sceneReady && minElapsed && visible) {
      setProgress(100);
      setVisible(false);
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }
  }, [sceneReady, minElapsed, visible, onComplete]);

  const handleSkip = () => {
    setVisible(false);
    if (!completedRef.current) {
      completedRef.current = true;
      onComplete();
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050810]/80 backdrop-blur-md px-6"
          role="status"
          aria-label="Loading Neural Universe"
        >
          <div className="relative flex flex-col items-center w-full max-w-sm space-y-6 text-center">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <motion.svg
                viewBox="0 0 80 80"
                className="h-20 w-20"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              >
                <defs>
                  <linearGradient id="preloaderGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <circle cx="40" cy="40" r="32" fill="none" stroke="url(#preloaderGrad)" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="4 4" />
                <circle cx="40" cy="40" r="20" fill="none" stroke="url(#preloaderGrad)" strokeWidth="1.2" strokeOpacity="0.5" />
                <line x1="40" y1="8" x2="40" y2="40" stroke="#22d3ee" strokeWidth="1.2" strokeOpacity="0.6" />
                <line x1="68" y1="56" x2="40" y2="40" stroke="#8b5cf6" strokeWidth="1.2" strokeOpacity="0.6" />
                <line x1="12" y1="56" x2="40" y2="40" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.6" />
                <circle cx="40" cy="8" r="3.2" fill="#22d3ee" />
                <circle cx="68" cy="56" r="3.2" fill="#8b5cf6" />
                <circle cx="12" cy="56" r="3.2" fill="#38bdf8" />
                <circle cx="40" cy="40" r="5" fill="url(#preloaderGrad)" />
              </motion.svg>
            </div>

            <div className="space-y-1.5">
              <p className="font-mono-label text-xs tracking-[0.26em] uppercase text-cyan-400">
                Welcome to Neural Universe
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {profile.name}
              </h2>
            </div>

            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex w-full items-center justify-between text-xs text-slate-300 font-mono-label">
              <span>{progress}%</span>
              <button
                type="button"
                onClick={handleSkip}
                className="min-h-[44px] px-3 text-slate-200 hover:text-cyan-300 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
              >
                Skip →
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
