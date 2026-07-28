import React from 'react';
import { motion } from 'framer-motion';
import type { ExperienceItem } from '../types/portfolio';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experience }) => {
  return (
    <section
      id="experience"
      className="w-full py-24 bg-darkBg text-gray-300 border-t border-borderGray scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-xs font-bold tracking-widest text-[#EC4899] uppercase block mb-3 font-kanit">
            02 / EXPERIENCE
          </span>
          <h2 className="chrome-heading text-4xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight font-kanit">
            PROFESSIONAL JOURNEY
          </h2>
        </div>

        {/* Experience Timeline Rows */}
        <div className="space-y-12">
          {experience.map((item, index) => {
            // Format number as 01, 02, etc.
            const rowNumber = String(index + 1).padStart(2, '0');

            return (
              <motion.div
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative pb-12 border-b border-borderGray last:border-b-0"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  
                  {/* Big Number Column */}
                  <div className="md:col-span-2">
                    <span className="font-kanit font-extrabold text-5xl md:text-6xl text-[#2C2C2C] group-hover:text-accentPurple/40 transition-colors duration-300 block">
                      {rowNumber}
                    </span>
                  </div>

                  {/* Company / Role & Period Column */}
                  <div className="md:col-span-10 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold font-kanit text-white tracking-wide">
                          {item.role}
                        </h3>
                        <span className="text-[#EC4899] font-medium font-kanit tracking-wide">
                          {item.company}
                        </span>
                      </div>
                      
                      {/* Monospace Period Pill */}
                      <div>
                        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider font-mono rounded-full border border-borderGray bg-cardBg text-gray-400">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-500 font-kanit">
                      {item.location}
                    </p>

                    <p className="text-gray-400 font-kanit text-base leading-relaxed">
                      {item.summary}
                    </p>

                    {/* First 3 Highlights */}
                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2 list-none">
                        {item.highlights.slice(0, 3).map((highlight, idx) => (
                          <li
                            key={idx}
                            className="flex items-start text-sm text-gray-400 leading-relaxed font-kanit"
                          >
                            <span className="text-[#A855F7] mr-2.5 mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accentPurple" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ExperienceSection;
