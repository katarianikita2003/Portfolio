import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import type { EducationItem } from '../types/portfolio';

interface EducationSectionProps {
  education: EducationItem[];
}

export const EducationSection: React.FC<EducationSectionProps> = ({ education }) => {
  if (!education || education.length === 0) return null;

  return (
    <section
      id="education"
      className="w-full py-24 bg-darkBg text-gray-300 border-t border-borderGray scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-xs font-bold tracking-widest text-[#EC4899] uppercase block mb-3 font-kanit">
            03 / EDUCATION
          </span>
          <h2 className="chrome-heading text-4xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight font-kanit">
            ACADEMIC FOUNDATION
          </h2>
        </div>

        {/* Education Cards */}
        <div className="space-y-10">
          {education.map((item, index) => {
            const cardNumber = String(index + 1).padStart(2, '0');

            return (
              <motion.div
                key={`${item.school}-${item.degree}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-8 md:p-10 bg-cardBg/30 border border-borderGray rounded-3xl hover:border-gray-500 transition-all duration-300"
              >
                {/* Large Background Number */}
                <div className="absolute top-4 right-8 font-kanit font-extrabold text-7xl md:text-8xl text-[#222] select-none pointer-events-none opacity-20 group-hover:text-accentPurple/10 transition-colors duration-300">
                  {cardNumber}
                </div>

                <div className="flex flex-col md:flex-row md:items-start gap-6 relative z-10">
                  {/* Icon Badge */}
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-tr from-accentPurple to-accentMagenta flex items-center justify-center text-white shadow-lg">
                    <GraduationCap size={28} />
                  </div>

                  {/* Content Column */}
                  <div className="flex-grow space-y-4">
                    <div className="space-y-1">
                      <h3 className="text-xl md:text-2xl font-bold font-kanit text-white tracking-wide">
                        {item.degree}
                      </h3>
                      <p className="text-[#EC4899] font-semibold font-kanit text-base tracking-wide">
                        {item.school}
                      </p>
                    </div>

                    {/* Metadata Badges */}
                    <div className="flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-borderGray bg-cardBg/50">
                        <Calendar size={13} className="text-accentOrange" />
                        <span>{item.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-borderGray bg-cardBg/50">
                        <MapPin size={13} className="text-accentPurple" />
                        <span>{item.location}</span>
                      </div>
                    </div>

                    {/* Summary / GPA */}
                    {item.summary && (
                      <div className="pt-2">
                        <p className="text-gray-400 font-kanit text-base leading-relaxed flex items-start gap-2">
                          <Award size={18} className="text-accentMagenta mt-1 flex-shrink-0" />
                          <span>{item.summary}</span>
                        </p>
                      </div>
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

export default EducationSection;
