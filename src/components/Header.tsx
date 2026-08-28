import React, { useEffect, useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Language, Theme } from '../types';
import {
  Briefcase,
  Code2,
  Cpu,
  FileText,
  Globe,
  Layers,
  Mail,
  Menu,
  Moon,
  Send,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

interface HeaderProps {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  onOpenResume: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  setLang,
  theme,
  setTheme,
  onOpenResume,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Simple active section detection
      const sections = ['projects', 'skills', 'experience', 'articles', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'projects', label: lang === 'vi' ? 'Dự Án' : 'Projects', icon: Layers },
    { id: 'skills', label: lang === 'vi' ? 'Kỹ Năng' : 'Skills', icon: Cpu },
    { id: 'experience', label: lang === 'vi' ? 'Kinh Nghiệm' : 'Experience', icon: Briefcase },
    { id: 'articles', label: lang === 'vi' ? 'Bài Viết' : 'Articles', icon: FileText },
    { id: 'contact', label: lang === 'vi' ? 'Liên Hệ' : 'Contact', icon: Mail },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const isDark = theme === 'dark';

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-[#0a0e10]/85 backdrop-blur-md border-b border-[#0f766e]/25 shadow-lg shadow-black/40'
            : 'bg-white/90 backdrop-blur-md border-b border-teal-200/50 shadow-md shadow-teal-900/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo with Teal Initial */}
        <a
          href="#"
          id="logo-brand"
          className="flex items-center gap-2 group cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div
            id="logo-icon-box"
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0f766e] to-[#134e4a] border border-[#2dd4bf]/40 flex items-center justify-center text-teal-200 font-mono font-bold text-lg shadow-[0_0_15px_rgba(45,212,191,0.25)] group-hover:border-[#2dd4bf] group-hover:scale-105 transition-all duration-300"
          >
            <span className="text-[#2dd4bf]">Đ</span>P
          </div>
          <div className="flex flex-col">
            <span className={`text-base font-bold tracking-tight ${isDark ? 'text-[#F5F7F7]' : 'text-slate-900'} group-hover:text-[#2dd4bf] transition-colors`}>
              {personalInfo.name}
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#2dd4bf] uppercase">
              Dev · Architect
            </span>
          </div>
        </a>

        {/* Center Navigation Links (Desktop) */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full border border-[#0f766e]/30 bg-[#0d1315]/60 backdrop-blur-md">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => scrollToSection(link.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#2dd4bf] bg-[#0f766e]/25 shadow-[0_0_10px_rgba(45,212,191,0.15)] font-semibold'
                    : isDark
                    ? 'text-[#94A3A3] hover:text-[#F5F7F7] hover:bg-[#162529]'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language Toggle VI/EN */}
          <button
            id="lang-toggle-btn"
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg border transition-all duration-200 cursor-pointer ${
              isDark
                ? 'border-[#0f766e]/40 bg-[#0d1315] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf]/60'
                : 'border-slate-300 bg-white text-slate-700 hover:text-teal-600 hover:border-teal-400 shadow-sm'
            }`}
            title={lang === 'vi' ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese'}
          >
            <Globe className="w-3.5 h-3.5 text-[#2dd4bf]" />
            <span className="font-semibold">{lang.toUpperCase()}</span>
          </button>

          {/* Theme Toggle Dark/Light */}
          <button
            id="theme-toggle-btn"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className={`p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
              isDark
                ? 'border-[#0f766e]/40 bg-[#0d1315] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf]/60'
                : 'border-slate-300 bg-white text-slate-700 hover:text-teal-600 hover:border-teal-400 shadow-sm'
            }`}
            title={isDark ? 'Switch to Light Mode' : 'Chuyển sang Dark Mode'}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#2dd4bf]" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Resume CTA */}
          <button
            id="resume-btn"
            onClick={onOpenResume}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-medium rounded-lg border transition-all duration-200 cursor-pointer ${
              isDark
                ? 'border-[#0f766e]/60 bg-[#0d1315] text-[#F5F7F7] hover:border-[#2dd4bf] hover:text-[#2dd4bf]'
                : 'border-teal-300 bg-white text-slate-800 hover:border-teal-500 hover:text-teal-700 shadow-sm'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-[#2dd4bf]" />
            <span>{lang === 'vi' ? 'Xem CV' : 'Resume'}</span>
          </button>

          {/* Primary CTA "Liên hệ tôi" */}
          <button
            id="primary-contact-cta"
            onClick={() => scrollToSection('contact')}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold font-mono tracking-wide rounded-lg bg-[#2dd4bf] text-[#0a0e10] hover:bg-[#14e8b8] shadow-[0_0_15px_rgba(45,212,191,0.3)] hover:shadow-[0_0_20px_rgba(20,232,184,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? 'Liên hệ tôi' : 'Contact Me'}</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            id="mobile-lang-btn"
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className="px-2.5 py-1 text-xs font-mono rounded border border-[#0f766e]/40 text-[#2dd4bf] bg-[#0d1315]"
          >
            {lang.toUpperCase()}
          </button>
          <button
            id="mobile-theme-btn"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="p-1.5 rounded border border-[#0f766e]/40 text-[#2dd4bf] bg-[#0d1315]"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-[#0f766e]/40 text-[#F5F7F7] bg-[#0d1315] hover:text-[#2dd4bf]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className={`md:hidden px-4 pt-3 pb-6 border-b transition-all ${
            isDark
              ? 'bg-[#0d1315]/98 border-[#0f766e]/30 shadow-2xl backdrop-blur-xl'
              : 'bg-white/98 border-teal-200 shadow-xl'
          }`}
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  id={`mobile-link-${link.id}`}
                  onClick={() => scrollToSection(link.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-left transition-all ${
                    isDark
                      ? 'text-[#F5F7F7] hover:bg-[#162529] hover:text-[#2dd4bf]'
                      : 'text-slate-800 hover:bg-teal-50 hover:text-teal-700'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#2dd4bf]" />
                  <span>{link.label}</span>
                </button>
              );
            })}
            <div className="pt-3 border-t border-[#0f766e]/20 flex flex-col gap-2">
              <button
                id="mobile-resume-action"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-[#0f766e]/50 text-[#2dd4bf] text-sm font-mono"
              >
                <FileText className="w-4 h-4" />
                <span>{lang === 'vi' ? 'Xem Hồ Sơ CV' : 'View Resume'}</span>
              </button>
              <button
                id="mobile-contact-action"
                onClick={() => scrollToSection('contact')}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#2dd4bf] text-[#0a0e10] text-sm font-mono font-bold shadow-[0_0_15px_rgba(45,212,191,0.3)]"
              >
                <Send className="w-4 h-4" />
                <span>{lang === 'vi' ? 'Liên hệ tôi ngay' : 'Get In Touch'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
