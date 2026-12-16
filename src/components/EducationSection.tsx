import { GraduationCap } from 'lucide-react';
import type { EducationItem } from '../types/portfolio';
import { Reveal, Section } from './ui';

export default function EducationSection({ education }: { education: EducationItem[] }) {
  return (
    <Section id="education" index="04" eyebrow="Education" title="Foundations.">
      <div className="grid gap-4">
        {education.map((e) => (
          <Reveal key={e.school} className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-violet-300">
                <GraduationCap size={20} strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-lg font-medium text-zinc-100">{e.school}</h3>
                <p className="mt-0.5 text-zinc-300">{e.degree}</p>
                <p className="mt-2 max-w-2xl text-sm text-zinc-500">{e.detail}</p>
              </div>
            </div>
            <p className="shrink-0 font-mono text-xs text-zinc-500 sm:text-right">
              {e.period}
              <br />
              {e.location}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
