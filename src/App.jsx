import React, { useState } from 'react';
import { PROFILE } from './data/portfolioData';
import { AmbientBackground } from './components/AmbientBackground';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SentimentDemoModal } from './components/SentimentDemoModal';
import { ConfigNoticeModal } from './components/ConfigNoticeModal';

export function App() {
  const [activeDemoProject, setActiveDemoProject] = useState(null);
  const [notice, setNotice] = useState(null);

  function handleSocialClick(key) {
    const social = PROFILE.socials[key];
    if (!social) return;

    if (key === 'email' && social.configured && social.address) {
      window.location.href = `mailto:${social.address}`;
      return;
    }

    if (social.configured && social.url) {
      window.open(social.url, '_blank', 'noopener,noreferrer');
      return;
    }

    const label = social.label || key.charAt(0).toUpperCase() + key.slice(1);
    setNotice({
      title: `Configure ${label} Link`,
      description: `This portfolio avoids fake or broken profile URLs. Update PROFILE.socials.${key} in src/data/portfolioData.js and set configured: true to link directly to your real ${label} profile.`,
      value: social.url || social.address || '',
    });
  }

  function handleProjectLinkClick(project, kind) {
    if (kind === 'github') {
      if (project.githubConfigured && project.githubUrl) {
        window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      setNotice({
        title: `${project.title} — GitHub Link`,
        description:
          'Add your real repository URL inside PROJECTS in src/data/portfolioData.js and set githubConfigured: true so this button opens your repo directly.',
        value: project.githubUrl,
      });
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <AmbientBackground />
      <CustomCursor />
      <ScrollProgress />

      <div className="app-shell">
        <Navbar />

        <main id="main-content">
          <Hero onSocialClick={handleSocialClick} />
          <div className="section-divider" aria-hidden="true" />
          <About />
          <div className="section-divider" aria-hidden="true" />
          <Skills />
          <div className="section-divider" aria-hidden="true" />
          <Projects
            onOpenDemo={(project) => setActiveDemoProject(project)}
            onProjectLinkClick={handleProjectLinkClick}
          />
          <div className="section-divider" aria-hidden="true" />
          <Experience />
          <div className="section-divider" aria-hidden="true" />
          <Education />
          <div className="section-divider" aria-hidden="true" />
          <Certifications />
          <div className="section-divider" aria-hidden="true" />
          <Contact onSocialClick={handleSocialClick} />
        </main>

        <Footer onSocialClick={handleSocialClick} />
      </div>

      {activeDemoProject && (
        <SentimentDemoModal
          project={activeDemoProject}
          onClose={() => setActiveDemoProject(null)}
        />
      )}

      {notice && (
        <ConfigNoticeModal notice={notice} onClose={() => setNotice(null)} />
      )}
    </>
  );
}

export default App;
