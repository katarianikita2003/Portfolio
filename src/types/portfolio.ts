/** Content schema for src/data/portfolio.json. Components never hard-code copy. */

export interface Socials {
  github?: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
}

export interface Profile {
  name: string;
  firstName: string;
  role: string;
  headline: string;
  intro: string;
  current: { company: string; url: string; title: string };
  location: string;
  timezone: string;
  availability: string;
  about: string[];
  site: string;
  social: Socials;
}

export interface Stat {
  value: string;
  label: string;
}

export type SkillIcon = 'brain' | 'layers' | 'chart' | 'blocks' | 'terminal';

export interface SkillGroup {
  name: string;
  icon: SkillIcon;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  url?: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  metrics: string[];
  stack: string[];
  year: string;
  image: string;
  links: { live?: string; code?: string };
  featured: boolean;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  location: string;
  detail: string;
}

export interface PortfolioData {
  profile: Profile;
  stats: Stat[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
}
