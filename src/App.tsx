/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ArticlesSection } from './components/ArticlesSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { StatsBar } from './components/StatsBar';
import { Language, Theme } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [theme, setTheme] = useState<Theme>('dark');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      document.body.style.backgroundColor = '#0a0e10';
      document.body.style.color = '#F5F7F7';
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      document.body.style.backgroundColor = '#f8fafc';
      document.body.style.color = '#0f172a';
    }
  }, [theme]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-[#0a0e10] text-[#F5F7F7]' : 'bg-[#f8fafc] text-slate-900'}`}>
      {/* Header Fixed Navbar */}
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Content Area */}
      <main id="main-content" className="relative">
        {/* 1. Hero Section */}
        <Hero
          lang={lang}
          theme={theme}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        {/* 2. Quick Stats Metric Bar */}
        <StatsBar lang={lang} theme={theme} />

        {/* 3. Featured Projects Showcase (Focus) */}
        <ProjectsSection lang={lang} theme={theme} />

        {/* 4. Core Skills & Tech Stack */}
        <SkillsSection lang={lang} theme={theme} />

        {/* 5. Experience Timeline (Focus) */}
        <ExperienceTimeline lang={lang} theme={theme} />

        {/* 6. Certifications & Achievements */}
        <CertificationsSection lang={lang} theme={theme} />

        {/* 7. Engineering Articles & Insights */}
        <ArticlesSection lang={lang} theme={theme} />

        {/* 8. Direct Contact & Message Form */}
        <ContactSection lang={lang} theme={theme} />
      </main>

      {/* Footer */}
      <Footer lang={lang} theme={theme} />

      {/* Resume Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        lang={lang}
        theme={theme}
      />
    </div>
  );
}
