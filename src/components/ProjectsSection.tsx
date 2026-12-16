import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import ProjectCard, { FeaturedProject } from './ProjectCard';
import { Reveal, Section } from './ui';

export default function ProjectsSection({ projects, github }: { projects: ProjectItem[]; github?: string }) {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="work"
      index="03"
      eyebrow="Selected work"
      title="Things I've built."
      aside={
        github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-100">
            All repositories <ArrowUpRight size={14} />
          </a>
        )
      }
    >
      <div className="space-y-5">
        {featured.map((p, i) => (
          <Reveal key={p.id}>
            <FeaturedProject project={p} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>

      {rest.length > 0 && (
        <>
          <Reveal>
            <h3 className="mb-5 mt-16 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">More projects</h3>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <ProjectCard project={p} />
                </Reveal>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}
