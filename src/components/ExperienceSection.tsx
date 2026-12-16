import { ArrowUpRight } from 'lucide-react';
import type { ExperienceItem } from '../types/portfolio';
import { Reveal, Section } from './ui';

export default function ExperienceSection({ experience }: { experience: ExperienceItem[] }) {
  return (
    <Section id="experience" index="02" eyebrow="Experience" title="Where I've shipped.">
      <ol className="relative">
        {experience.map((job, i) => (
          <li key={job.company + job.period} className="group relative grid gap-3 border-t border-white/[0.07] py-8 md:grid-cols-[13rem_1fr] md:gap-10">
            <Reveal delay={i * 0.04}>
              <p className="font-mono text-xs text-zinc-500">{job.period}</p>
              <p className="mt-1 text-xs text-zinc-600">{job.location}</p>
              {job.current && (
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                  Current
                </span>
              )}
            </Reveal>

            <Reveal delay={i * 0.04 + 0.05}>
              <h3 className="text-lg font-medium text-zinc-100">
                {job.role}{' '}
                <span className="text-zinc-500">·</span>{' '}
                {job.url ? (
                  <a href={job.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-violet-300 hover:text-violet-200">
                    {job.company}
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="text-zinc-300">{job.company}</span>
                )}
              </h3>
              <p className="mt-2 max-w-2xl text-[15px] text-zinc-400">{job.summary}</p>
              <ul className="mt-4 max-w-2xl space-y-2">
                {job.highlights.map((h) => (
                  <li key={h} className="relative pl-5 text-[15px] leading-relaxed text-zinc-400 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-violet-400/60">
                    {h}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {job.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
