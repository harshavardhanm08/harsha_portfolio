import { ArrowUpRight, Code2, Flame, Terminal, Trophy } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal, SectionHeader } from './MotionPrimitives';

const MONTHS = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function CodingConsistencySection() {
  const { codingConsistency } = profile;

  return (
    <section id="coding" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Coding Consistency & Hackathons"
          title="Daily DSA Discipline"
          subtitle={codingConsistency.streakSummary}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* LeetCode + CodeChef + 8-Month Streak Visual */}
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {codingConsistency.profiles.map((cp) => (
                <a
                  key={cp.platform}
                  href={cp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel glass-panel-hover group rounded-2xl p-6 space-y-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                        {cp.platform === 'LeetCode' ? (
                          <Code2 className="h-5 w-5" />
                        ) : (
                          <Terminal className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">
                          {cp.platform}
                        </h3>
                        <p className="font-mono-label text-xs text-cyan-300">@{cp.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-cyan-300 transition-colors" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {cp.streakNote}
                  </p>
                </a>
              ))}
            </div>

            {/* Apr -> Dec Streak Calendar Visual */}
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-display text-base sm:text-lg font-bold text-white">
                    {MONTHS.length}-Month Daily Problem-Solving Streak
                  </h3>
                </div>
                <span className="font-mono-label text-xs text-cyan-300">
                  {codingConsistency.streakPeriod}
                </span>
              </div>

              <div
                tabIndex={0}
                aria-label="Monthly coding streak history"
                className="flex gap-2.5 overflow-x-auto pb-2 snap-x snap-mandatory rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {MONTHS.map((m, mIdx) => (
                  <div
                    key={m}
                    className="min-w-[76px] sm:min-w-[80px] shrink-0 snap-start rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-2.5 text-center space-y-2"
                  >
                    <p className="font-mono-label text-[11px] font-semibold text-cyan-200">
                      {m}
                    </p>
                    <div className="grid grid-cols-4 gap-1">
                      {Array.from({ length: 8 }).map((_, cellIdx) => (
                        <span
                          key={cellIdx}
                          className={`h-2 w-full rounded-[2px] ${
                            (mIdx + cellIdx) % 3 === 0
                              ? 'bg-violet-400/80'
                              : 'bg-cyan-400/85'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Hackathons & Olympiad */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="glass-panel glass-panel-hover h-full rounded-2xl p-6 sm:p-7 flex flex-col gap-5">
              <div className="flex items-center gap-3 shrink-0">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Hackathons &amp; Olympiads
                  </h3>
                  <p className="font-mono-label text-xs uppercase tracking-wider text-slate-400">
                    Competitive Highlights
                  </p>
                </div>
              </div>

              <div
                tabIndex={0}
                aria-label="Hackathons and Olympiads list"
                className="max-h-[260px] lg:max-h-[245px] overflow-y-auto pr-2 space-y-4 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {codingConsistency.achievements.map((ach) => (
                  <div
                    key={ach.title}
                    className="rounded-xl border border-white/10 bg-white/5 p-4 space-y-1"
                  >
                    <h4 className="font-display text-sm sm:text-base font-semibold text-white">
                      {ach.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {ach.detail}
                    </p>
                    {ach.linkUrl && ach.linkLabel && (
                      <a
                        href={ach.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                      >
                        <span>{ach.linkLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
