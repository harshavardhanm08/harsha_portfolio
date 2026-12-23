import { CheckCircle2, Clock, CircleDot } from 'lucide-react';
import { profile, type RoadmapStage } from '../data/profile';
import { Reveal, SectionHeader } from './MotionPrimitives';

function StatusBadge({ status }: { status: RoadmapStage['status'] }) {
  if (status === 'Done') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-mono-label text-emerald-300">
        <CheckCircle2 className="h-3 w-3" />
        Done
      </span>
    );
  }
  if (status === 'In Progress') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 text-[11px] font-mono-label text-cyan-300">
        <CircleDot className="h-3 w-3 animate-pulse" />
        In Progress
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-mono-label text-slate-400">
      <Clock className="h-3 w-3" />
      Next
    </span>
  );
}

export function RoadmapSection() {
  return (
    <section id="roadmap" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="AI Roadmap"
          title="The Path to Production AI"
          subtitle="A deliberate, proof-driven progression — every stage backed by tested code and measurable evaluations."
        />

        {/* Desktop: 3-column horizontal flow grid; Mobile: vertical timeline */}
        <div className="relative">
          {/* Vertical line on mobile */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-4 bottom-4 w-px bg-gradient-to-b from-cyan-400/60 via-violet-500/50 to-white/10 lg:hidden"
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {profile.roadmap.map((stage, idx) => (
              <Reveal key={stage.id} delay={idx * 0.05} className="relative pl-12 lg:pl-0">
                {/* Mobile timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-3.5 top-7 h-3 w-3 rounded-full border-2 lg:hidden ${
                    stage.status === 'Done'
                      ? 'border-emerald-400 bg-emerald-400'
                      : stage.status === 'In Progress'
                      ? 'border-cyan-400 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]'
                      : 'border-slate-500 bg-[#050810]'
                  }`}
                />

                <div
                  className={`glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6 space-y-4 ${
                    stage.status === 'In Progress' ? 'border-cyan-400/40' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-white leading-snug">
                      {stage.title}
                    </h3>
                    <div className="shrink-0 pt-0.5">
                      <StatusBadge status={stage.status} />
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">{stage.summary}</p>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {stage.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
