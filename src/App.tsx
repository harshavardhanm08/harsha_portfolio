import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEnvironment } from './hooks/useEnvironment';
import NeuralUniverseCanvas from './three/NeuralUniverseCanvas';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { SectionProgress } from './components/SectionProgress';
import { CursorGlow } from './components/CursorGlow';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { RoadmapSection } from './components/RoadmapSection';
import { CodingConsistencySection } from './components/CodingConsistencySection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects',
  'roadmap',
  'coding',
  'certifications',
  'contact',
];

export default function App() {
  const env = useEnvironment();
  const scrollProgressRef = useRef(0);
  const pulseTimeRef = useRef(-10000);
  const [activeRingIndex, setActiveRingIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [sceneReady, setSceneReady] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(refresh, 150);
    };

    window.addEventListener('load', refresh);
    window.addEventListener('resize', handleResize, { passive: true });
    document.fonts?.ready?.then(refresh);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('load', refresh);
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, []);

  // Single rAF-throttled scroll listener for stable active-section highlighting
  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 24) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      const probeY = 140; // Below sticky 64px navbar + scroll-margin-top (80px)
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  const handlePulseCore = useCallback(() => {
    pulseTimeRef.current = performance.now();
  }, []);

  return (
    <div className="relative min-h-screen bg-transparent text-slate-100">
      <CursorGlow enabled={!env.isTouch && !env.prefersReducedMotion} />

      {/* Eagerly-mounted 3D Neural Universe behind the preloader and all page content */}
      <NeuralUniverseCanvas
        env={env}
        scrollProgressRef={scrollProgressRef}
        activeRingIndex={activeRingIndex}
        pulseTimeRef={pulseTimeRef}
        onSceneReady={handleSceneReady}
      />

      <Preloader sceneReady={sceneReady} onComplete={handlePreloaderComplete} />

      <div className="relative z-10">
        <Navbar activeSection={activeSection} />
        <SectionProgress activeSection={activeSection} />

        <main>
          <HeroSection
            isTouch={env.isTouch}
            prefersReducedMotion={env.prefersReducedMotion}
            onPulseCore={handlePulseCore}
          />
          <AboutSection />
          <SkillsSection
            activeRingIndex={activeRingIndex}
            onActiveRingChange={setActiveRingIndex}
          />
          <ProjectsSection disableTilt={env.isTouch || env.prefersReducedMotion} />
          <RoadmapSection />
          <CodingConsistencySection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
