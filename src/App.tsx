import { useCallback, useEffect, useRef, useState } from 'react';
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

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    const sectionTriggers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
      });
    });

    return () => {
      trigger.kill();
      sectionTriggers.forEach((st) => st?.kill());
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
