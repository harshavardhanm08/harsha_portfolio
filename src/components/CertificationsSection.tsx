import { useEffect, useRef, useState } from 'react';
import { Award, ArrowUpRight, LayoutGrid, GalleryHorizontalEnd } from 'lucide-react';
import { profile, type CertificationItem } from '../data/profile';
import { Reveal, SectionHeader } from './MotionPrimitives';

type CertFilter = 'All' | CertificationItem['category'];
const CERT_FILTERS: CertFilter[] = ['All', 'AI & ML', 'Cloud & Data', 'Programming', 'Web & Platform'];

export function CertificationsSection() {
  const [filter, setFilter] = useState<CertFilter>('All');
  const [viewMode, setViewMode] = useState<'stream' | 'grid'>('stream');
  const trackRef = useRef<HTMLDivElement>(null);

  const items =
    filter === 'All'
      ? profile.certifications
      : profile.certifications.filter((c) => c.category === filter);

  const loopItems = [...items, ...items];

  useEffect(() => {
    if (viewMode !== 'stream') return;
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = 0;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const speed = 0.65;

    const tick = () => {
      if (track.scrollWidth > track.clientWidth) {
        track.scrollLeft += speed;
        const half = track.scrollWidth / 2;
        if (track.scrollLeft >= half) {
          track.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [filter, viewMode]);

  const renderCard = (cert: CertificationItem, key: string, isStreamCard: boolean) => {
    const CardTag = cert.pdfPath ? 'a' : 'div';
    const linkProps = cert.pdfPath
      ? { href: cert.pdfPath, target: '_blank', rel: 'noopener noreferrer' }
      : {};

    return (
      <CardTag
        key={key}
        {...linkProps}
        className={`glass-panel glass-panel-hover group flex items-start justify-between gap-4 rounded-2xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
          isStreamCard ? 'w-[285px] sm:w-[325px] shrink-0' : 'h-full'
        }`}
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-cyan-400 group-hover:border-cyan-400/40 group-hover:text-cyan-300 transition-colors">
            <Award className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <span className="inline-block font-mono-label text-[10px] uppercase tracking-wider text-violet-300">
              {cert.category}
            </span>
            <h3 className="font-display text-sm sm:text-base font-semibold text-white group-hover:text-cyan-200 transition-colors">
              {cert.title}
            </h3>
            <p className="text-xs text-slate-300">{cert.issuer}</p>
            {cert.meta && (
              <p className="font-mono-label text-[11px] text-cyan-300">{cert.meta}</p>
            )}
          </div>
        </div>
        {cert.pdfPath && (
          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-cyan-300 transition-colors mt-1" />
        )}
      </CardTag>
    );
  };

  return (
    <section id="certifications" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeader
            eyebrow="Certifications"
            title="Verified Credentials"
            subtitle="Click any credential to open the verified certificate PDF, or switch between scrolling stream and grid blocks."
          />

          <div className="flex flex-wrap items-center gap-3 self-start">
            <div
              role="tablist"
              aria-label="Filter certifications"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/15 bg-[#050810]/85 p-1.5 backdrop-blur-md"
            >
              {CERT_FILTERS.map((cat) => {
                const selected = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(cat)}
                    className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      selected
                        ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 font-semibold'
                        : 'text-slate-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Side View Toggle: Stream vs Blocks Grid */}
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'stream' ? 'grid' : 'stream'))}
              aria-label={
                viewMode === 'stream' ? 'Switch to blocks grid view' : 'Switch to scrolling view'
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-white/15 bg-[#050810]/85 px-4 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {viewMode === 'stream' ? (
                <>
                  <LayoutGrid className="h-4 w-4 text-cyan-400" />
                  <span>Blocks View</span>
                </>
              ) : (
                <>
                  <GalleryHorizontalEnd className="h-4 w-4 text-cyan-400" />
                  <span>Stream View</span>
                </>
              )}
            </button>
          </div>
        </div>

        {viewMode === 'stream' ? (
          <div
            ref={trackRef}
            className="no-scrollbar flex gap-5 overflow-hidden pb-4"
            aria-label="Certifications scrolling stream"
          >
            {loopItems.map((cert, idx) => renderCard(cert, `${cert.id}-${idx}`, true))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((cert, idx) => (
              <Reveal key={cert.id} delay={Math.min(idx * 0.03, 0.25)}>
                {renderCard(cert, cert.id, false)}
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
