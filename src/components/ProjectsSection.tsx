import React from 'react';
import type { ProjectItem } from '../types/portfolio';
import ProjectCard from './ProjectCard';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  // Sort projects: Highlighted first, then order remains or by year descending
  const sortedProjects = [...projects].sort((a, b) => {
    if (a.highlight && !b.highlight) return -1;
    if (!a.highlight && b.highlight) return 1;
    return 0; // maintain original ordering otherwise
  });

  return (
    <section
      id="projects"
      className="w-full py-24 bg-darkBg text-gray-300 border-t border-borderGray scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <span className="text-xs font-bold tracking-widest text-[#EC4899] uppercase block mb-3 font-kanit">
            05 / WORKS
          </span>
          <h2 className="chrome-heading text-4xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight font-kanit">
            SELECTED PROJECTS
          </h2>
          <p className="text-gray-500 font-kanit mt-4 max-w-xl mx-auto text-sm md:text-base">
            A curated list of my work spanning autonomous AI multi-agent systems, secure blockchain smart contracts, and full-stack solutions.
          </p>
        </div>

        {/* Stacked Sticky Cards Container */}
        <div className="relative pb-24">
          {sortedProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
