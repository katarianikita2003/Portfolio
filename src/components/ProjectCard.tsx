import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [imageError, setImageError] = useState(false);
  const cardNumber = String(index + 1).padStart(2, '0');

  // Handle image load error or empty image path
  const hasImage = project.image && project.image.trim() !== '' && !imageError;

  return (
    <div
      className="sticky top-28 w-full max-w-4xl mx-auto bg-[#161616] border border-borderGray rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-gray-500 mb-16"
      style={{
        // Add dynamic top offset so stacked cards stack offset by 15px per card
        top: `calc(7rem + ${index * 20}px)`,
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Project Image / Placeholder (Left/Top side) */}
        <div className="md:col-span-6 relative aspect-video md:aspect-auto md:h-full min-h-[220px] bg-[#1a1a1a] overflow-hidden group">
          {hasImage ? (
            <img
              src={project.image}
              alt={project.title}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            // Beautiful dark placeholder with overlay gradient and project title
            <div className="absolute inset-0 bg-gradient-to-tr from-[#161616] via-[#241a30] to-[#161616] flex flex-col justify-center items-center p-6 text-center">
              <span className="text-4xl mb-3 opacity-40">🤖</span>
              <h4 className="text-lg font-bold font-kanit text-gray-500 uppercase tracking-widest px-4">
                {project.title}
              </h4>
              <div className="absolute top-4 left-4 text-xs font-mono text-gray-600">
                NO WORK IMAGE
              </div>
            </div>
          )}
          
          {/* Highlight Badge */}
          {project.highlight && (
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold font-kanit bg-gradient-to-r from-accentPurple via-accentMagenta to-accentOrange text-white shadow-lg">
              FEATURED
            </div>
          )}
        </div>

        {/* Project Content (Right/Bottom side) */}
        <div className="md:col-span-6 p-8 md:p-10 flex flex-col justify-between space-y-6 relative">
          {/* Large Project Number in Background */}
          <div className="absolute top-4 right-8 font-kanit font-extrabold text-7xl text-[#222] select-none pointer-events-none opacity-20">
            {cardNumber}
          </div>

          <div className="space-y-4">
            <span className="text-xs font-semibold font-mono tracking-widest text-[#F97316]">
              {project.role}
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold font-kanit text-white tracking-wide leading-tight">
              {project.title}
            </h3>
            <p className="text-sm text-gray-400 font-medium italic font-kanit">
              {project.subtitle}
            </p>
            <p className="text-gray-400 font-kanit text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="space-y-6">
            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs font-medium font-mono rounded bg-cardBg border border-borderGray text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Buttons (Hidden when links are empty) */}
            <div className="flex items-center gap-4 pt-2">
              {project.link && project.link.trim() !== '' && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-accentPurple via-accentMagenta to-accentOrange text-white text-xs font-bold tracking-wider uppercase hover:shadow-[0_0_20px_rgba(236,72,153,0.3)] transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <span>Live Project</span>
                  <ExternalLink size={12} />
                </a>
              )}
              
              <span className="text-xs font-mono text-gray-600 ml-auto">
                {project.year}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
