import { useState } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { profile, type ProjectCategory } from '../data/profile';
import { Reveal, SectionHeader, TiltCard } from './MotionPrimitives';

type FilterTab = 'All' | ProjectCategory;
const FILTER_TABS: FilterTab[] = ['All', 'AI & ML', 'Web & PWA', 'Games'];

interface ProjectsSectionProps {
  disableTilt: boolean;
}

export function ProjectsSection({ disableTilt }: ProjectsSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');

  const filtered =
    activeTab === 'All'
      ? profile.projects
      : profile.projects.filter((p) =>
          (p.category as readonly ProjectCategory[]).includes(activeTab)
        );

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeader
            eyebrow="Featured Work"
            title="Shipped Systems & Builds"
            subtitle="Full-stack platforms, ML/NLP dashboards, offline-first PWAs, and algorithmic games."
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/15 bg-[#050810]/85 p-1.5 backdrop-blur-md self-start"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    selected
                      ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 font-semibold'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delay={Math.min(idx * 0.05, 0.25)}>
              <TiltCard disabled={disableTilt} className="h-full">
                <article className="glass-panel glass-panel-hover flex h-full flex-col overflow-hidden rounded-2xl">
                  {/* Visual */}
                  <div className="relative h-56 sm:h-60 overflow-hidden bg-slate-900/90 border-b border-white/10">
                    {project.isDeviceFramed ? (
                      <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(34,211,238,0.16),rgba(139,92,246,0.14)_55%,#050810_90%)] p-5">
                        <div className="relative w-full max-w-md overflow-hidden rounded-xl border border-white/20 bg-white/5 p-1.5 shadow-2xl backdrop-blur-md">
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            loading="lazy"
                            className="aspect-video w-full rounded-lg object-cover"
                          />
                        </div>
                      </div>
                    ) : (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7 space-y-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-2xl font-bold text-white">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {project.category.map((cat) => (
                            <span
                              key={cat}
                              className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono-label text-[10px] text-slate-200"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs font-mono-label uppercase tracking-wider text-cyan-300">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="space-y-2 text-sm leading-relaxed">
                      <p className="text-slate-300">
                        <span className="font-semibold text-white">Problem: </span>
                        {project.problem}
                      </p>
                      <p className="text-slate-200">
                        <span className="font-semibold text-cyan-300">Built: </span>
                        {project.built}
                      </p>
                    </div>

                    {project.flowSteps && (
                      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
                        {project.flowSteps.map((step, sIdx) => (
                          <span key={step} className="inline-flex items-center gap-1.5 text-xs">
                            <span className="font-mono-label text-cyan-200">{step}</span>
                            {sIdx < project.flowSteps!.length - 1 && (
                              <ArrowRight className="h-3 w-3 text-violet-400" />
                            )}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-auto space-y-4 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {(project.liveUrl || project.repoUrl) && (
                        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-shine inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-xs font-semibold text-slate-950"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Live Demo
                            </a>
                          )}
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition-colors"
                            >
                              <Github className="h-3.5 w-3.5 text-cyan-400" />
                              GitHub
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
