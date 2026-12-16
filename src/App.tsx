import { useState } from 'react';
import usePortfolio from './hooks/usePortfolio';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const { profile, stats, skills, experience, projects, education } = usePortfolio();
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <div className="noise min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-zinc-100 focus:px-3 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <HeroSection profile={profile} stats={stats} />
        <AboutSection profile={profile} skills={skills} />
        <ExperienceSection experience={experience} />
        <ProjectsSection projects={projects} github={profile.social.github} />
        <EducationSection education={education} />
      </main>
      <Footer profile={profile} />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} profile={profile} projects={projects} />
    </div>
  );
}
