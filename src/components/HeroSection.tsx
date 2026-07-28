import React from 'react';
import { motion } from 'framer-motion';
import type { Profile } from '../types/portfolio';
import SocialLinks from './SocialLinks';
import avatarImg from '../assets/avatar.png';

interface HeroSectionProps {
  profile: Profile;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile }) => {
  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[750px] bg-darkBg flex items-center justify-center overflow-hidden pt-16 scroll-mt-20"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accentPurple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-accentOrange/10 rounded-full blur-[120px] pointer-events-none" />

      {/* CSS Grid layout for Avatar bursting through headline */}
      <div className="w-full max-w-7xl mx-auto px-6 h-full grid grid-cols-1 grid-rows-[0.8fr_auto_150px_auto_0.8fr] items-center justify-items-center relative">
        
        {/* Row 1: Spacer / Nav padding */}
        <div className="row-start-1" />

        {/* Row 2: Giant Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="hero-heading row-start-2 col-start-1 font-kanit font-extrabold uppercase select-none pointer-events-none z-10 text-center tracking-tighter leading-[0.85] w-full max-w-full overflow-hidden"
          style={{ fontSize: 'clamp(3rem, 13vw, 14rem)', whiteSpace: 'nowrap' }}
        >
          HI, I'M {profile.shortName}
        </motion.h1>

        {/* Row 2 & 3: Avatar (spans rows 2 and 3, z-index 20 on top of headline) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="row-start-2 row-end-4 col-start-1 z-20 flex justify-center items-center pointer-events-auto h-[280px] w-[280px] md:h-[380px] md:w-[380px] mt-16 md:mt-24"
        >
          <div className="relative group w-full h-full rounded-full p-1 bg-gradient-to-tr from-[#A855F7] via-[#EC4899] to-[#F97316] shadow-[0_0_50px_rgba(236,72,153,0.15)] overflow-hidden">
            <div className="w-full h-full rounded-full bg-[#0C0C0C] overflow-hidden flex items-center justify-center">
              <img
                src={avatarImg}
                alt={`${profile.name} Avatar`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </motion.div>

        {/* Row 4: Tagline & Social Pill Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="row-start-4 col-start-1 z-30 flex flex-col items-center gap-6 mt-8 md:mt-12 text-center"
        >
          <h2 className="text-xl md:text-2xl text-gray-300 font-medium max-w-2xl px-4 leading-relaxed font-kanit">
            {profile.tagline}
          </h2>

          <SocialLinks socials={profile.social} pillStyle={true} />

          <div className="flex gap-4 items-center">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-accentPurple via-accentMagenta to-accentOrange text-white font-semibold hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Explore My Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-borderGray bg-[#161616]/50 hover:bg-[#161616] text-gray-300 font-semibold transition-all duration-300 hover:border-gray-500 hover:scale-105 active:scale-95"
            >
              Let's Talk
            </a>
          </div>
        </motion.div>

        {/* Row 5: Bottom Spacer */}
        <div className="row-start-5" />
      </div>
    </section>
  );
};

export default HeroSection;
