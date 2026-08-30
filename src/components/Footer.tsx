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

  const isDark = theme === 'dark';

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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className={`relative px-0 pb-16 pt-24 transition-all overflow-hidden border-t ${
        isDark
          ? 'bg-[radial-gradient(circle_at_20%_12%,rgba(255,171,89,.1),transparent_18%),linear-gradient(180deg,rgba(7,10,14,1),rgba(11,13,16,1))] border-white/8'
          : 'bg-[radial-gradient(circle_at_20%_12%,rgba(245,158,11,.08),transparent_18%),linear-gradient(180deg,#f5f2eb,#ebe5da)] border-stone-300'
      }`}
    >
      <div
        className={`relative mx-auto w-[min(1400px,calc(100%-32px))] overflow-hidden rounded-[2.2rem] border p-8 sm:p-12 shadow-2xl ${
          isDark
            ? 'border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,.015))]'
            : 'border-stone-300/80 bg-white/95 text-stone-900 shadow-[0_20px_60px_rgba(0,0,0,0.06)]'
        }`}
      >
        {/* Skyline Edge Silhouette */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[100px] opacity-30 [clip-path:polygon(0_100%,6%_72%,14%_80%,20%_54%,28%_70%,35%_46%,42%_58%,50%_38%,60%_64%,70%_44%,79%_62%,88%_50%,96%_70%,100%_100%)] ${
            isDark
              ? 'bg-[linear-gradient(180deg,transparent_0%,rgba(255,255,255,.05)_100%),linear-gradient(90deg,transparent_0_8%,rgba(255,255,255,.08)_8%_8.6%,transparent_8.6%_15%,rgba(255,255,255,.08)_15%_15.4%,transparent_15.4%_24%,rgba(255,255,255,.08)_24%_24.6%,transparent_24.6%_100%)]'
              : 'bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,.04)_100%),linear-gradient(90deg,transparent_0_8%,rgba(0,0,0,.06)_8%_8.6%,transparent_8.6%_15%,rgba(0,0,0,.06)_15%_15.4%,transparent_15.4%_24%,rgba(0,0,0,.06)_24%_24.6%,transparent_24.6%_100%)]'
          }`}
        />

        <div className="relative z-10 grid gap-8 xl:grid-cols-[1.15fr_.85fr] xl:items-end">
          <div>
            <div
              className={`text-[10px] uppercase tracking-[0.35em] font-mono font-semibold ${
                isDark ? 'text-[#f0c06b]' : 'text-amber-800'
              }`}
            >
              {lang === 'vi' ? 'KHÔNG GIAN ROOFTOP FOOTER' : 'THE ROOFTOP FOOTER'}
            </div>
            <h2
              className={`mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif leading-[0.95] tracking-[-0.04em] ${
                isDark ? 'text-white' : 'text-stone-900'
              }`}
            >
              {lang === 'vi' ? (
                <>Kết nối dưới bầu trời đêm kiến trúc công nghệ.</>
              ) : (
                <>A panoramic city edge for star-mapped navigation.</>
              )}
            </h2>
            <p
              className={`mt-3 max-w-[680px] leading-[1.8] text-xs sm:text-sm font-sans ${
                isDark ? 'text-white/65' : 'text-stone-600'
              }`}
            >
              {lang === 'vi'
                ? 'Tầm nhìn rộng mở như tầng thượng ngắm nhìn thành phố ánh sáng, kết nối liền mạch giữa kỹ thuật chuẩn xác và trải nghiệm thăng hoa.'
                : 'The final view opens wide, like a rooftop above the city, with navigation and links suspended under the night sky.'}
            </p>
          </div>

          <div className="flex flex-wrap justify-start gap-2.5 xl:justify-end">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.2em] transition-all duration-300 ${
                isDark
                  ? 'border-white/8 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white hover:border-amber-400/40'
                  : 'border-stone-300 bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-900 hover:border-amber-400 shadow-xs'
              }`}
            >
              <Github className="w-3.5 h-3.5 text-[#f0c06b]" />
              GitHub
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.2em] transition-all duration-300 ${
                isDark
                  ? 'border-white/8 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white hover:border-teal-400/40'
                  : 'border-stone-300 bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-900 hover:border-teal-500 shadow-xs'
              }`}
            >
              <Linkedin className="w-3.5 h-3.5 text-[#2dd4bf]" />
              LinkedIn
            </a>
            <a
              href={`mailto:${personalInfo.social.email}`}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.2em] transition-all duration-300 ${
                isDark
                  ? 'border-white/8 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white hover:border-sky-400/40'
                  : 'border-stone-300 bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-900 hover:border-sky-500 shadow-xs'
              }`}
            >
              <Mail className="w-3.5 h-3.5 text-[#7dd3fc]" />
              Email Direct
            </a>
            <button
              onClick={scrollToTop}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                isDark
                  ? 'border-white/8 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white'
                  : 'border-stone-300 bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-900 shadow-xs'
              }`}
              title="Lên đầu trang"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#f0c06b]" />
              Top
            </button>
          </div>
        </div>

        {/* Real-time Clock & Developer Identity Sub-bar */}
        <div
          className={`relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-[11px] font-mono uppercase tracking-[0.22em] ${
            isDark ? 'border-white/8 text-white/50' : 'border-stone-200 text-stone-600'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className={`font-bold ${isDark ? 'text-[#f0c06b]' : 'text-amber-800'}`}>
              {personalInfo.fullName}
            </span>
            <span>·</span>
            <span className={isDark ? 'text-white/80' : 'text-stone-800'}>{personalInfo.title[lang]}</span>
          </div>

          <div className={`flex items-center gap-2 font-semibold ${isDark ? 'text-[#2dd4bf]' : 'text-teal-800'}`}>
            <Clock className="w-3.5 h-3.5" />
            <span>
              HANOI (UTC+7):{' '}
              <strong className={isDark ? 'text-white' : 'text-stone-900'}>
                {time || '12:00:00'}
              </strong>
            </span>
          </div>

          <div className={`hidden md:block ${isDark ? 'text-white/40' : 'text-stone-500'}`}>
            Amber Gold · Teal Wood · Twilight Blue
          </div>
        </div>

        {/* Bottom copyright */}
        <div
          className={`relative z-10 mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono pt-3 ${
            isDark ? 'text-white/40' : 'text-stone-500'
          }`}
        >
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Crafting the nocturnal web</span>
            <span>·</span>
            <span className={isDark ? 'text-[#f0c06b]' : 'text-amber-800 font-semibold'}>
              OpenHero Aesthetic
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
