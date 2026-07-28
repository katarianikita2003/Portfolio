import React from 'react';
import { motion } from 'framer-motion';
import type { Profile } from '../types/portfolio';

interface AboutSectionProps {
  profile: Profile;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  return (
    <section
      id="about"
      className="w-full py-24 bg-darkBg text-gray-300 border-t border-borderGray scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Headline Column */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="sticky top-28"
            >
              <span className="text-xs font-bold tracking-widest text-[#EC4899] uppercase block mb-3 font-kanit">
                01 / STORY
              </span>
              <h2 className="chrome-heading text-4xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight font-kanit">
                ARCHITECTING INTELLECTUAL SYSTEMS
              </h2>
              
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div className="border-l-2 border-accentPurple pl-4 py-2">
                  <div className="text-3xl font-bold font-kanit text-white">{profile.yearsOfExperience}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mt-1">Experience</div>
                </div>
                <div className="border-l-2 border-accentMagenta pl-4 py-2">
                  <div className="text-3xl font-bold font-kanit text-white">10+</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mt-1">Projects</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Biography Paragraph Column */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 text-base md:text-lg leading-relaxed text-gray-400 font-kanit"
            >
              {/* Force no mid-word wrapping */}
              <p 
                className="text-white font-medium text-lg md:text-xl leading-relaxed"
                style={{ overflowWrap: 'normal', wordBreak: 'normal' }}
              >
                {profile.bio}
              </p>
              
              <p style={{ overflowWrap: 'normal', wordBreak: 'normal' }}>
                Currently working as a <span className="text-[#EC4899] font-medium">Software Engineering Intern</span> at Yushu Excellence Technologies,
                I focus on ERC-4626 DeFi yield vaults, Chainlink cross-chain CCIP interfaces, and privacy-preserving biometric attendance backends using Zero-Knowledge Proofs.
              </p>

              <p style={{ overflowWrap: 'normal', wordBreak: 'normal' }}>
                I combine academic rigor with competitive programming, having solved over <span className="text-accentPurple font-medium">350+ DSA problems</span> on LeetCode. I love pushing the boundaries of AI agent workflows and distributed ledgers to solve real-world automation challenges.
              </p>

              {/* Grid of Profile Details */}
              <div className="pt-8 border-t border-borderGray grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-kanit">
                <div>
                  <span className="text-gray-500 block uppercase tracking-wider text-xs font-bold mb-1">Specialization</span>
                  <span className="text-gray-300 font-medium">{profile.specialization}</span>
                </div>
                <div>
                  <span className="text-gray-500 block uppercase tracking-wider text-xs font-bold mb-1">Location</span>
                  <span className="text-gray-300 font-medium">{profile.location}</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
