import React, { useEffect, useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Language, Theme } from '../types';
import {
  ArrowUp,
  Clock,
  Code2,
  Github,
  Globe,
  Heart,
  Linkedin,
  Mail,
  Send,
  Sparkles,
  Terminal,
} from 'lucide-react';

interface FooterProps {
  lang: Language;
  theme: Theme;
}

export const Footer: React.FC<FooterProps> = ({ lang, theme }) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Bangkok',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      const formatter = new Intl.DateTimeFormat('en-GB', options);
      setTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className="relative border-t border-[#0f766e]/20 py-12 transition-all overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div
        className="absolute top-0 right-1/4 w-96 h-96 rounded-full pointer-events-none blur-[160px] opacity-10"
        style={{ background: 'radial-gradient(circle, #0F766E 0%, #14E8B8 50%, transparent 80%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#0f766e]/15">
          {/* Brand & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0f766e] to-[#134e4a] border border-[#2dd4bf]/40 flex items-center justify-center text-teal-200 font-mono font-bold text-sm">
              <span className="text-[#2dd4bf]">Đ</span>P
            </div>
            <div>
              <div className={`text-sm font-bold tracking-tight ${isDark ? 'text-[#F5F7F7]' : 'text-slate-900'}`}>
                {personalInfo.fullName}
              </div>
              <div className="text-xs font-mono text-[#94A3A3]">
                {personalInfo.title[lang]}
              </div>
            </div>
          </div>

          {/* Real-time Hanoi Clock */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a0e10] border border-[#0f766e]/30 text-xs font-mono text-[#2dd4bf]">
            <Clock className="w-3.5 h-3.5 text-[#2dd4bf]" />
            <span>HANOI (UTC+7):</span>
            <span className="font-bold text-[#F5F7F7]">{time || '12:00:00'}</span>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-[#0f766e]/30 bg-[#0d1315] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf] transition-all"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-[#0f766e]/30 bg-[#0d1315] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf] transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.social.email}`}
              className="p-2 rounded-lg border border-[#0f766e]/30 bg-[#0d1315] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf] transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              id="back-to-top-btn"
              onClick={scrollToTop}
              className="p-2 rounded-lg border border-[#0f766e]/40 bg-[#0d1315] text-[#2dd4bf] hover:bg-[#0f766e]/20 hover:border-[#2dd4bf] transition-all cursor-pointer"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs font-mono text-[#94A3A3]">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <span className="text-[#2dd4bf]">Dark Tech Elegant</span>
            <span>· React 19 & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
