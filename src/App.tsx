import usePortfolio from './hooks/usePortfolio';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';

function App() {
  const { profile, experience, education, projects, testimonials } = usePortfolio();

  return (
    <div className="bg-darkBg min-h-screen text-gray-300 font-kanit antialiased selection:bg-accentPurple/30 selection:text-white">
      {/* Navbar */}
      <Navbar name={profile.name} />

      {/* Sections in Order */}
      <main>
        {/* HERO */}
        <HeroSection profile={profile} />

        {/* ABOUT */}
        <AboutSection profile={profile} />

        {/* EXPERIENCE */}
        <ExperienceSection experience={experience} />

        {/* EDUCATION */}
        <EducationSection education={education} />

        {/* SERVICES */}
        <ServicesSection />

        {/* PROJECTS */}
        <ProjectsSection projects={projects} />

        {/* TESTIMONIALS */}
        <TestimonialsSection testimonials={testimonials} />
      </main>

      {/* FOOTER */}
      <Footer profile={profile} />
    </div>
  );
}

export default App;
