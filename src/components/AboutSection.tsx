import { BarChart3, Blocks, Brain, Layers, SquareTerminal } from 'lucide-react';
import type { Profile, SkillGroup, SkillIcon } from '../types/portfolio';
import { Reveal, Section } from './ui';

const ICONS: Record<SkillIcon, typeof Brain> = {
  brain: Brain,
  layers: Layers,
  chart: BarChart3,
  blocks: Blocks,
  terminal: SquareTerminal,
};

export default function AboutSection({ profile, skills }: { profile: Profile; skills: SkillGroup[] }) {
  return (
    <Section id="about" index="01" eyebrow="About" title="Engineer first, with a foot in operations.">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
        <Reveal className="space-y-5 text-[15px] leading-relaxed sm:text-base">
          {profile.about.map((p, i) => (
            <p key={i} className={i === profile.about.length - 1 ? 'text-zinc-200' : undefined}>
              {p}
            </p>
          ))}
          <p className="pt-2 font-mono text-xs text-zinc-500">→ {profile.availability}</p>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {skills.map((group, i) => {
            const Icon = ICONS[group.icon];
            return (
              <Reveal
                key={group.name}
                delay={i * 0.05}
                className={`card p-5 transition hover:border-white/15 ${i === 0 ? 'sm:col-span-2' : ''}`}
              >
                <h3 className="flex items-center gap-2 text-sm font-medium text-zinc-100">
                  <Icon size={15} className="text-violet-300" strokeWidth={1.75} />
                  {group.name}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
