import React, { useState } from 'react';
import { Copy, Check, Mail, Phone, MapPin } from 'lucide-react';
import type { Profile } from '../types/portfolio';
import SocialLinks from './SocialLinks';

interface FooterProps {
  profile: Profile;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (profile.social.email) {
      navigator.clipboard.writeText(profile.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="w-full bg-[#080808] border-t border-borderGray text-gray-400 font-kanit pt-20 pb-8">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        
        {/* Brand Col (5 cols width in desktop) */}
        <div className="md:col-span-5 space-y-6">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="chrome-heading text-3xl font-extrabold tracking-wider leading-none block uppercase font-kanit"
          >
            {profile.name}
          </a>
          <p className="text-gray-300 text-sm max-w-sm font-medium">
            {profile.specialization}
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium uppercase tracking-wider">
            <MapPin size={14} className="text-accentPurple" />
            <span>{profile.location}</span>
          </div>
        </div>

        {/* Navigate Col (3 cols width in desktop) */}
        <div className="md:col-span-3 space-y-6">
          <h4 className="text-white text-xs font-bold uppercase tracking-widest border-b border-borderGray pb-3">
            NAVIGATE
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, 'home')}
                className="hover:text-[#EC4899] transition-colors duration-300"
              >
                HOME
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, 'about')}
                className="hover:text-[#EC4899] transition-colors duration-300"
              >
                ABOUT
              </a>
            </li>
            <li>
              <a
                href="#skills"
                onClick={(e) => handleNavClick(e, 'skills')}
                className="hover:text-[#EC4899] transition-colors duration-300"
              >
                SKILLS & CAPABILITIES
              </a>
            </li>
            <li>
              <a
                href="#projects"
                onClick={(e) => handleNavClick(e, 'projects')}
                className="hover:text-[#EC4899] transition-colors duration-300"
              >
                PROJECTS
              </a>
            </li>
          </ul>
        </div>

        {/* Reach Out Col (4 cols width in desktop) */}
        <div className="md:col-span-4 space-y-6" id="contact">
          <h4 className="text-white text-xs font-bold uppercase tracking-widest border-b border-borderGray pb-3">
            REACH OUT
          </h4>
          <div className="space-y-4">
            
            {/* Email with copy button */}
            {profile.social.email && (
              <div className="flex items-center justify-between p-3 rounded-lg border border-borderGray bg-cardBg/30 hover:border-gray-500 transition-colors duration-300">
                <div className="flex items-center gap-3 overflow-hidden">
                  <Mail size={16} className="text-accentMagenta flex-shrink-0" />
                  <a
                    href={`mailto:${profile.social.email}`}
                    className="text-sm text-gray-300 truncate font-mono hover:text-white"
                  >
                    {profile.social.email}
                  </a>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded bg-cardBg hover:bg-borderGray text-gray-400 hover:text-white transition-colors flex-shrink-0"
                  title="Copy email address"
                >
                  {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                </button>
              </div>
            )}

            {/* Phone */}
            {profile.social.phone && (
              <div className="flex items-center gap-3 p-3 rounded-lg border border-borderGray bg-cardBg/30 text-sm font-mono text-gray-300">
                <Phone size={16} className="text-accentOrange flex-shrink-0" />
                <a href={`tel:${profile.social.phone}`} className="hover:text-white">
                  {profile.social.phone}
                </a>
              </div>
            )}

            {/* Social Links Row */}
            <div className="pt-2">
              <SocialLinks socials={profile.social} pillStyle={false} className="gap-2.5" />
            </div>

          </div>
        </div>

      </div>

      {/* Bottom strip */}
      <div className="max-w-6xl mx-auto px-6 pt-8 border-t border-borderGray text-xs text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </div>
        <div className="flex items-center gap-1.5 font-medium tracking-wide">
          <span>DESIGN SYSTEM INSPIRED BY</span>
          <a
            href="https://github.com/katarianikita2003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
          >
            {profile.name.toUpperCase()}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
