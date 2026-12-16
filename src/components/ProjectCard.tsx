import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

/** Deterministic generated cover for projects without a screenshot (or if the image fails). */
function Cover({ project }: { project: ProjectItem }) {
  const [failed, setFailed] = useState(false);
  if (project.image && !failed) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
      />
    );
  }
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink-800">
      <div className="bg-grid absolute inset-0 opacity-80" />
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-violet-500/25 blur-3xl" />
      <div className="relative flex h-full flex-col justify-end p-6">
        <span className="font-mono text-xs text-violet-300/80">{project.tagline}</span>
        <span className="mt-1 text-2xl font-semibold tracking-tight text-zinc-100">{project.title}</span>
      </div>
    </div>
  );
}

function Links({ project }: { project: ProjectItem }) {
  const { live, code } = project.links;
  return (
    <div className="flex items-center gap-4 text-sm">
      {live && (
        <a href={live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-zinc-100 hover:text-violet-300">
          Live <ArrowUpRight size={14} />
        </a>
      )}
      {code && (
        <a href={code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-100">
          <Github size={14} /> Code
        </a>
      )}
      {!live && !code && <span className="font-mono text-xs text-zinc-600">Private repository</span>}
    </div>
  );
}

/** Large case-study card for featured work. */
export function FeaturedProject({ project, flip }: { project: ProjectItem; flip: boolean }) {
  return (
    <article className="card group grid overflow-hidden transition hover:border-white/15 lg:grid-cols-2">
      <div className={`aspect-[16/10] overflow-hidden border-white/[0.06] lg:aspect-auto lg:min-h-[340px] ${flip ? 'lg:order-2 lg:border-l' : 'lg:border-r'} border-b lg:border-b-0`}>
        <Cover project={project} />
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <p className="flex items-center justify-between font-mono text-xs text-zinc-500">
          <span className="text-violet-300/80">{project.tagline}</span>
          <span>{project.year}</span>
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-100">{project.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.metrics.map((m) => (
            <li key={m} className="rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-3 py-1 text-xs text-violet-200">
              {m}
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-7">
          <Links project={project} />
        </div>
      </div>
    </article>
  );
}

/** Compact card for the rest of the archive. */
export default function ProjectCard({ project }: { project: ProjectItem }) {
  const href = project.links.live ?? project.links.code;
  return (
    <article className="card group relative flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:border-white/15">
      <p className="flex items-center justify-between font-mono text-xs text-zinc-500">
        <span>{project.year}</span>
        {project.metrics[0] && <span className="text-violet-300/80">{project.metrics[0]}</span>}
      </p>
      <h3 className="mt-4 text-lg font-medium text-zinc-100">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
            {project.title}
            <ArrowUpRight size={15} className="ml-1 inline text-zinc-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
          </a>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-1 text-sm text-zinc-500">{project.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
        {project.stack.slice(0, 4).map((s) => (
          <li key={s} className="chip">
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}
