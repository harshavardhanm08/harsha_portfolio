import { Code2, BrainCircuit, Globe, Database, Wrench } from 'lucide-react';
import { profile, type SkillGroup } from '../data/profile';
import { Reveal, SectionHeader } from './MotionPrimitives';

interface SkillsSectionProps {
  activeRingIndex: number | null;
  onActiveRingChange: (ringIndex: number | null) => void;
}

const GROUP_ICONS: Record<SkillGroup['id'], typeof Code2> = {
  programming: Code2,
  aiml: BrainCircuit,
  web: Globe,
  cloud: Database,
  tools: Wrench,
};

export function SkillsSection({ activeRingIndex, onActiveRingChange }: SkillsSectionProps) {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Tech Universe"
          title="Skills & Orbit Rings"
          subtitle="Hover or focus any skill cluster to illuminate its orbital ring in the 3D Neural Universe."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6 items-stretch">
          {profile.skillGroups.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id];
            const isHighlighted = activeRingIndex === group.ringIndex;
            const spanClass =
              idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <Reveal
                key={group.id}
                delay={idx * 0.05}
                className={spanClass}
              >
                <div
                  tabIndex={0}
                  onMouseEnter={() => onActiveRingChange(group.ringIndex)}
                  onMouseLeave={() => onActiveRingChange(null)}
                  onFocus={() => onActiveRingChange(group.ringIndex)}
                  onBlur={() => onActiveRingChange(null)}
                  className={`glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6 space-y-4 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isHighlighted ? 'border-cyan-400/55 bg-white/[0.075]' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5"
                      style={{ color: group.accentColor }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        {group.label}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">{group.description}</p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-1">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
