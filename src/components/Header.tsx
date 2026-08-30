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

  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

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

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-[#080c0e]/85 backdrop-blur-2xl border-b border-white/8 shadow-[0_16px_40px_rgba(0,0,0,0.5)]'
            : 'bg-[#fbf9f5]/90 backdrop-blur-2xl border-b border-stone-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo with Amber / Teal Badge */}
        <a
          href="#"
          id="logo-brand"
          className="flex items-center gap-2.5 group cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div
            id="logo-icon-box"
            className={`w-10 h-10 rounded-2xl flex items-center justify-center font-mono font-bold text-base shadow-sm group-hover:scale-105 transition-all duration-300 ${
              isDark
                ? 'bg-[linear-gradient(135deg,rgba(240,192,107,0.25),rgba(20,36,38,0.9))] border border-white/15 text-[#ffcd7f] shadow-[0_0_20px_rgba(240,192,107,0.2)]'
                : 'bg-[linear-gradient(135deg,rgba(245,158,11,0.2),rgba(255,255,255,0.95))] border border-amber-300 text-amber-700 shadow-md'
            }`}
          >
            <span>Đ</span>P
          </div>
          <div className="flex flex-col">
            <span
              className={`text-base font-serif font-bold tracking-tight transition-colors ${
                isDark ? 'text-white group-hover:text-[#ffcd7f]' : 'text-stone-900 group-hover:text-amber-700'
              }`}
            >
              {personalInfo.name}
            </span>
            <span
              className={`text-[10px] font-mono tracking-[0.2em] uppercase font-semibold ${
                isDark ? 'text-[#2dd4bf]' : 'text-teal-700'
              }`}
            >
              Dev · Architect
            </span>
          </div>
        </a>

        {/* Center Navigation Links (Desktop) */}
        <nav
          id="desktop-nav"
          className={`hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full backdrop-blur-xl transition-all ${
            isDark
              ? 'border border-white/10 bg-white/[0.04] shadow-lg'
              : 'border border-stone-200 bg-stone-900/[0.04] shadow-sm'
          }`}
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => scrollToSection(link.id)}
                className={`flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono rounded-full transition-all duration-200 cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'text-white bg-white/[0.12] border border-white/15 shadow-[0_0_12px_rgba(240,192,107,0.2)] font-semibold'
                      : 'text-stone-900 bg-white border border-stone-200 shadow-sm font-semibold'
                    : isDark
                    ? 'text-white/70 hover:text-white hover:bg-white/[0.08]'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-900/[0.05]'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 ${
                    isActive
                      ? isDark
                        ? 'text-[#ffcd7f]'
                        : 'text-amber-600'
                      : isDark
                      ? 'text-white/60'
                      : 'text-stone-500'
                  }`}
                />
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Language Toggle VI/EN */}
          <button
            id="lang-toggle-btn"
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono rounded-full border transition-all duration-200 cursor-pointer ${
              isDark
                ? 'border-white/10 bg-white/[0.04] text-white/80 hover:text-white hover:border-white/20'
                : 'border-stone-200 bg-white/90 text-stone-800 hover:bg-white hover:border-stone-300 shadow-xs'
            }`}
            title={lang === 'vi' ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese'}
          >
            <Globe className={`w-3.5 h-3.5 ${isDark ? 'text-[#ffcd7f]' : 'text-amber-600'}`} />
            <span className="font-semibold">{lang.toUpperCase()}</span>
          </button>

          {/* Theme Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className={`p-2 rounded-full border transition-all duration-200 cursor-pointer ${
              isDark
                ? 'border-white/10 bg-white/[0.04] text-white/80 hover:text-white hover:border-white/20'
                : 'border-stone-200 bg-white/90 text-stone-800 hover:bg-white hover:border-stone-300 shadow-xs'
            }`}
            title={isDark ? 'Switch to Light Mode' : 'Chuyển sang Dark Mode'}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#ffcd7f]" />
            ) : (
              <Moon className="w-4 h-4 text-stone-800" />
            )}
          </button>

          {/* Resume CTA */}
          <button
            id="resume-btn"
            onClick={onOpenResume}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-medium rounded-full border transition-all duration-200 cursor-pointer ${
              isDark
                ? 'border-white/10 bg-white/[0.04] text-white/80 hover:text-[#ffcd7f] hover:border-amber-400/40'
                : 'border-stone-200 bg-white text-stone-800 hover:text-amber-700 hover:border-amber-400 shadow-xs'
            }`}
          >
            <FileText className={`w-3.5 h-3.5 ${isDark ? 'text-[#ffcd7f]' : 'text-amber-600'}`} />
            <span>{lang === 'vi' ? 'Xem CV' : 'Resume'}</span>
          </button>

          {/* Primary CTA "Liên hệ" */}
          <button
            id="primary-contact-cta"
            onClick={() => scrollToSection('contact')}
            className="flex items-center gap-2 px-5 py-2 text-xs font-mono uppercase tracking-wider rounded-full border border-white/15 bg-[linear-gradient(180deg,#1c2428,#0f1619)] text-white shadow-[0_4px_16px_rgba(0,0,0,0.3)] hover:border-[#f0c06b]/50 hover:shadow-[0_0_20px_rgba(240,192,107,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 text-[#f0c06b]" />
            <span>{lang === 'vi' ? 'Liên hệ' : 'Contact'}</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            id="mobile-lang-btn"
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            className={`px-2.5 py-1 text-xs font-mono rounded-full border ${
              isDark
                ? 'border-white/10 text-[#ffcd7f] bg-white/[0.05]'
                : 'border-stone-300 text-amber-800 bg-white shadow-xs'
            }`}
          >
            {lang.toUpperCase()}
          </button>
          <button
            id="mobile-theme-btn"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className={`p-1.5 rounded-full border ${
              isDark
                ? 'border-white/10 text-[#ffcd7f] bg-white/[0.05]'
                : 'border-stone-300 text-stone-800 bg-white shadow-xs'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-full border ${
              isDark
                ? 'border-white/10 text-white bg-white/[0.05] hover:text-[#ffcd7f]'
                : 'border-stone-300 text-stone-800 bg-white hover:text-amber-700 shadow-xs'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className={`md:hidden px-4 pt-3 pb-6 border-b backdrop-blur-2xl shadow-2xl transition-all ${
            isDark ? 'border-white/10 bg-[#080c0e]/98' : 'border-stone-200 bg-[#fbf9f5]/98 text-stone-900'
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
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-left transition-all ${
                    isDark
                      ? 'text-white/80 hover:bg-white/[0.08] hover:text-[#ffcd7f]'
                      : 'text-stone-800 hover:bg-stone-100 hover:text-amber-700'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isDark ? 'text-[#ffcd7f]' : 'text-amber-600'}`} />
                  <span>{link.label}</span>
                </button>
              );
            })}
            <div className={`pt-3 border-t flex flex-col gap-2 ${isDark ? 'border-white/10' : 'border-stone-200'}`}>
              <button
                id="mobile-resume-action"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-full border text-xs font-mono uppercase tracking-wider ${
                  isDark
                    ? 'border-white/15 text-[#ffcd7f]'
                    : 'border-stone-300 text-amber-800 bg-white shadow-xs'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>{lang === 'vi' ? 'Xem Hồ Sơ CV' : 'View Resume'}</span>
              </button>
              <button
                id="mobile-contact-action"
                onClick={() => scrollToSection('contact')}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[linear-gradient(180deg,#1c2428,#0f1619)] border border-white/20 text-white text-xs font-mono uppercase tracking-wider shadow-lg"
              >
                <Send className="w-4 h-4 text-[#f0c06b]" />
                <span>{lang === 'vi' ? 'Liên hệ tôi ngay' : 'Get In Touch'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
