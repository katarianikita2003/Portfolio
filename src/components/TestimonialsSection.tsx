import React from 'react';
import type { TestimonialItem } from '../types/portfolio';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  // If no testimonials, hide the section entirely
  if (!testimonials || testimonials.length === 0) return null;

  // Duplicate items for seamless marquee loop
  const marqueeItems = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      className="w-full py-24 bg-darkBg text-gray-300 border-t border-borderGray overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <span className="text-xs font-bold tracking-widest text-[#EC4899] uppercase block mb-3 font-kanit">
            05 / RECOMMENDATIONS
          </span>
          <h2 className="chrome-heading text-4xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight font-kanit">
            CLIENTS & COLLABORATORS
          </h2>
        </div>
      </div>

      {/* Marquee Outer Container */}
      <div className="relative w-full overflow-hidden flex py-4 mask-gradient">
        {/* Left/Right fades to give premium smooth scroll feel */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-darkBg to-transparent z-10 pointer-events-none hidden md:block" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-darkBg to-transparent z-10 pointer-events-none hidden md:block" />

        {/* Marquee Inner Track */}
        <div className="animate-marquee flex gap-6 px-4">
          {marqueeItems.map((item, index) => {
            const initial = item.name.charAt(0).toUpperCase();
            
            return (
              <div
                key={`${item.id}-${index}`}
                className="w-[300px] md:w-[400px] flex-shrink-0 bg-[#161616] border border-borderGray rounded-2xl p-6 md:p-8 flex flex-col justify-between h-[230px] md:h-[260px] hover:border-gray-500 transition-colors duration-300"
              >
                {/* Decorative emoji and quote */}
                <div className="space-y-4">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl md:text-2xl text-[#EC4899]">“</span>
                    <span className="text-sm opacity-50">💬</span>
                  </div>
                  
                  <p className="italic text-gray-300 font-kanit text-xs md:text-sm leading-relaxed line-clamp-4">
                    {item.quote}
                  </p>
                </div>

                {/* Testimonial Author details */}
                <div className="flex items-center gap-4 pt-4 border-t border-borderGray/50">
                  {/* Initial Circle Avatar */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-extrabold text-sm flex-shrink-0 shadow-inner"
                    style={{ backgroundColor: item.avatarColor || '#A855F7' }}
                  >
                    {initial}
                  </div>

                  <div className="overflow-hidden">
                    <h4 className="text-xs md:text-sm font-bold font-kanit uppercase tracking-wider text-white truncate">
                      {item.name}
                    </h4>
                    <p className="text-[10px] md:text-xs text-gray-500 font-kanit truncate mt-0.5">
                      {item.role}
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
