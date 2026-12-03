import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutEducation from './components/AboutEducation';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ProjectModal from './components/ProjectModal';
import ResumeSection from './components/ResumeSection';
import ResumeModal from './components/ResumeModal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { type ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen portfolio-canvas text-slate-100 relative">
      <div className="subtle-grid-bg min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          <Hero />
          <AboutEducation />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ResumeSection onOpenPreview={() => setResumeOpen(true)} />
          <ContactSection />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </div>
  );
}
