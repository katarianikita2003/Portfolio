import React from 'react';
import { Github, Linkedin, Instagram, Mail, Phone, Globe, Twitter, Send } from 'lucide-react';
import type { Socials } from '../types/portfolio';

interface SocialLinksProps {
  socials: Socials;
  className?: string;
  pillStyle?: boolean;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({ socials, className = '', pillStyle = false }) => {
  const links = [
    { key: 'github', url: socials.github, icon: Github, label: 'GitHub' },
    { key: 'linkedin', url: socials.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { key: 'twitter', url: socials.twitter, icon: Twitter, label: 'Twitter' },
    { key: 'telegram', url: socials.telegram, icon: Send, label: 'Telegram' },
    { key: 'instagram', url: socials.instagram, icon: Instagram, label: 'Instagram' },
    { key: 'email', url: socials.email ? `mailto:${socials.email}` : undefined, icon: Mail, label: 'Email' },
    { key: 'phone', url: socials.phone ? `tel:${socials.phone}` : undefined, icon: Phone, label: 'Phone' },
    { key: 'website', url: socials.website, icon: Globe, label: 'Website' },
  ];

  // Filter out empty URLs
  const activeLinks = links.filter((link) => link.url && link.url.trim() !== '');

  if (activeLinks.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-3 items-center ${className}`}>
      {activeLinks.map((link) => {
        const IconComponent = link.icon;
        
        if (pillStyle) {
          return (
            <a
              key={link.key}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-borderGray bg-cardBg/50 hover:bg-cardBg hover:border-accentPurple/50 hover:text-accentPurple text-gray-300 transition-all duration-300 text-sm font-medium"
              title={link.label}
            >
              <IconComponent size={16} />
              <span>{link.label}</span>
            </a>
          );
        }

        return (
          <a
            key={link.key}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-borderGray bg-cardBg/30 text-gray-400 hover:text-white hover:border-gray-500 transition-all duration-300"
            title={link.label}
          >
            <IconComponent size={18} />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
