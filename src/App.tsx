import React, { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { AdminStudioModal, AdminTab } from './components/AdminStudioModal';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';

const PortfolioShell: React.FC = () => {
  const { data, addProject } = usePortfolio();
  const [cvOpen, setCvOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<AdminTab>('personal');

  const openAdminAt = (tab: AdminTab = 'personal') => {
    setAdminTab(tab);
    setAdminOpen(true);
  };

  return (
    <div className="notebook-grid min-h-screen flex flex-col text-[#1E3B2F]">
      <Navbar brandName={data.personal.name} onOpenCv={() => setCvOpen(true)} />

      <main className="flex-1">
        <HeroSection personal={data.personal} onOpenAdmin={openAdminAt} />

        <AboutSection
          about={data.about}
          personName={data.personal.name}
          onEdit={() => openAdminAt('about')}
        />

        <SkillsSection
          skills={data.skills}
          onEdit={() => openAdminAt('skills')}
        />

        <ProjectsSection
          projects={data.projects}
          githubProfileUrl={data.socials.github}
          onAddProject={addProject}
          onManageProjects={() => openAdminAt('projects')}
        />

        <ExperienceSection
          timeline={data.timeline}
          onManageTimeline={() => openAdminAt('timeline')}
        />

        <CertificatesSection
          certificates={data.certificates}
          onManageCertificates={() => openAdminAt('certificates')}
        />

        <ContactSection
          socials={data.socials}
          personName={data.personal.name}
        />
      </main>

      <Footer
        name={data.personal.name}
        footerNote={data.personal.footerNote}
        socials={data.socials}
        onOpenAdmin={() => openAdminAt('personal')}
      />

      {/* Floating Sketchbook Bookmark Button for Quick Customization */}
      <button
        type="button"
        onClick={() => openAdminAt('projects')}
        className="fixed bottom-5 right-5 z-30 sketch-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer print:hidden"
        aria-label="Open Customize Portfolio Studio"
      >
        <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
        <span className="hidden sm:inline">Customize Portfolio</span>
      </button>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} data={data} />

      <AdminStudioModal
        open={adminOpen}
        initialTab={adminTab}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  );
}
