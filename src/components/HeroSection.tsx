import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';

interface HeroSectionProps {
  isTouch: boolean;
  prefersReducedMotion: boolean;
  onPulseCore: () => void;
}

export function HeroSection({
  isTouch,
  prefersReducedMotion,
  onPulseCore,
}: HeroSectionProps) {
  const primaryBtnRef = useRef<HTMLAnchorElement>(null);
  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isTouch || prefersReducedMotion || !primaryBtnRef.current) return;
    const rect = primaryBtnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setBtnOffset({ x: dx, y: dy });
  };

  return (
    <section
      id="hero"
      onClick={onPulseCore}
      className="relative flex min-h-[calc(100vh-4rem)] items-center py-12 sm:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-7">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-[#050810]/70 px-4 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            <span>{profile.statusPill}</span>
          </motion.div>

          {/* Huge Typography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
            <p className="font-mono-label text-xs sm:text-sm uppercase tracking-[0.24em] text-cyan-300/90">
              {profile.headline}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.95] text-white">
              HARSHA VARDHAN
              <span className="block mt-1.5 text-gradient-ai">MARADANA</span>
            </h1>
          </motion.div>

          {/* Short About Line */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl rounded-2xl border border-white/15 bg-[#050810]/80 p-4 sm:p-5 text-base sm:text-lg text-slate-200 leading-relaxed backdrop-blur-xl shadow-2xl"
          >
            {profile.heroShortAbout}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              ref={primaryBtnRef}
              href="#projects"
              onMouseMove={handleMagneticMove}
              onMouseLeave={() => setBtnOffset({ x: 0, y: 0 })}
              style={{
                transform: `translate3d(${btnOffset.x}px, ${btnOffset.y}px, 0)`,
                transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="btn-shine inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.32)] hover:shadow-[0_0_40px_rgba(139,92,246,0.45)]"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {profile.links.resumePdf ? (
              <a
                href={profile.links.resumePdf}
                download
                className="btn-shine inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-[#050810]/70 px-6 py-3 text-sm font-medium text-white backdrop-blur-md hover:border-cyan-400/60 transition-colors"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                Download Resume
              </a>
            ) : (
              <a
                href="#contact"
                className="btn-shine inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-[#050810]/70 px-6 py-3 text-sm font-medium text-white backdrop-blur-md hover:border-cyan-400/60 transition-colors"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                Request Resume
              </a>
            )}

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-[#050810]/70 px-6 py-3 text-sm font-medium text-slate-200 backdrop-blur-md hover:border-violet-400/60 hover:text-white transition-colors"
            >
              <Linkedin className="h-4 w-4 text-violet-400" />
              LinkedIn
            </a>
          </motion.div>

          {/* Social Icons Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.34, duration: 0.5 }}
            className="flex flex-wrap items-center gap-3 pt-1"
            onClick={(e) => e.stopPropagation()}
          >
            {[
              { href: profile.links.linkedin, label: 'LinkedIn', icon: Linkedin },
              { href: profile.links.github, label: 'GitHub', icon: Github },
              { href: profile.links.leetcode, label: 'LeetCode', icon: Code2 },
              { href: profile.links.codechef, label: 'CodeChef', icon: Terminal },
              { href: `mailto:${profile.links.email}`, label: 'Email', icon: Mail },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#050810]/75 text-slate-300 backdrop-blur-md hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
            <span className="ml-1 inline-flex items-center rounded-full border border-white/15 bg-[#050810]/90 px-3.5 py-1.5 font-mono-label text-[11px] text-slate-200 backdrop-blur-md">
              Tip: Click anywhere to pulse the neural core
            </span>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="pt-4"
          >
            <a
              href="#about"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#050810]/90 px-4 py-2 text-xs font-mono-label uppercase tracking-widest text-slate-200 backdrop-blur-md hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
            >
              <ArrowDown className="h-3.5 w-3.5 animate-bounce text-cyan-400" />
              Scroll to fly through the Neural Universe
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
