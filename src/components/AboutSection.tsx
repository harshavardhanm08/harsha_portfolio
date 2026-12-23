import { useEffect, useRef, useState } from 'react';
import { MapPin, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal, SectionHeader } from './MotionPrimitives';

function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const duration = 900;

          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-display text-2xl sm:text-3xl font-bold text-white">
      {prefix}
      {count}
      <span className="text-cyan-400">{suffix}</span>
    </span>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="About"
          title="I don't just study AI — I build with it."
          subtitle={`${profile.degree} · ${profile.semester}`}
        />

        <div className="grid gap-8 lg:grid-cols-12 items-center">
          {/* Portrait in Glass Frame — top on mobile, right on desktop */}
          <Reveal className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative mx-auto max-w-[280px] sm:max-w-sm">
              <div className="glass-panel rounded-2xl p-3 relative overflow-hidden group">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-900">
                  <img
                    src={profile.avatarImage}
                    alt={profile.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050810] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 space-y-1">
                    <p className="font-display text-lg font-bold text-white">{profile.name}</p>
                    <p className="text-xs font-mono-label uppercase tracking-wider text-cyan-300">
                      {profile.headline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Orbiting Badges around portrait */}
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {profile.about.orbitBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-cyan-400/30 bg-[#050810]/80 px-3 py-1 font-mono-label text-xs text-cyan-200 backdrop-blur-md shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Story + Stats — below portrait on mobile, left on desktop */}
          <Reveal delay={0.1} className="order-2 lg:order-1 lg:col-span-7 space-y-6">
            <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {profile.about.text}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <GraduationCap className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono-label uppercase text-slate-400">Institution</p>
                    <p className="text-sm font-medium text-white">VIIT, Visakhapatnam</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <MapPin className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono-label uppercase text-slate-400">Location</p>
                    <p className="text-sm font-medium text-white">{profile.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {profile.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel glass-panel-hover rounded-2xl p-4 sm:p-5 text-center sm:text-left"
                >
                  <AnimatedCounter
                    target={stat.value}
                    prefix={'prefix' in stat ? stat.prefix : ''}
                    suffix={stat.suffix}
                  />
                  <p className="mt-1 text-xs text-slate-400 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
