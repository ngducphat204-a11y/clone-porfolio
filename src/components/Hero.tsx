import React, { useEffect, useRef, useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Language, Theme } from '../types';
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  FileDown,
  Github,
  Globe,
  Layers,
  Linkedin,
  Mail,
  Send,
  Server,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

interface HeroProps {
  lang: Language;
  theme: Theme;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, theme, onOpenResume }) => {
  const isDark = theme === 'dark';
  const manifestoRef = useRef<HTMLPreElement | null>(null);
  const [manifestoText, setManifestoText] = useState('');

  const manifestoLines = lang === 'vi' ? [
    '// KIẾN TRÚC NOCTURNAL & HỆ THỐNG PHÂN TÁN',
    '• Kiến trúc sạch (Clean Architecture) là nghệ thuật, không phải là rào cản.',
    '• Triển khai mượt mà (Atmospheric Deployment) tĩnh lặng như thắp một ngọn đèn trong phòng đêm.',
    '• Hệ thống phân tán chịu tải cao duy trì độ trễ thấp ngay cả khi xử lý 4.5M+ requests/ngày.',
    '• Điều phối Multi-Agent AI cân bằng giữa sự thông minh, tốc độ và SLA 99.99%.',
    '• Kỹ thuật Twilight-Logic kết hợp giữa sự ấm áp, độ chuẩn xác và tốc độ xử lý.',
  ] : [
    '// NOCTURNAL ARCHITECTURE & DISTRIBUTED SYSTEMS',
    '• Clean Architecture is a craft, not a constraint.',
    '• Atmospheric deployment should feel like turning on a lantern in a quiet room.',
    '• Low-latency tranquility keeps distributed systems calm even at 4.5M+ daily requests.',
    '• Multi-Agent AI orchestration balances intelligence, speed, and 99.99% SLA.',
    '• Twilight-logic engineering balances warmth, velocity, and enterprise precision.',
  ];

  // Typewriter effect for live code manifesto
  useEffect(() => {
    let cancelled = false;
    let lineIndex = 0;
    let charIndex = 0;
    let completedText = '';

    const tick = () => {
      if (cancelled) return;
      if (lineIndex >= manifestoLines.length) {
        window.setTimeout(() => {
          if (!cancelled) {
            lineIndex = 0;
            charIndex = 0;
            completedText = '';
            tick();
          }
        }, 5000);
        return;
      }

      const currentLine = manifestoLines[lineIndex];
      const currentProgress = currentLine.slice(0, charIndex + 1);
      setManifestoText(`${completedText}${lineIndex > 0 ? '\n' : ''}${currentProgress}`);
      charIndex += 1;

      if (charIndex < currentLine.length) {
        window.setTimeout(tick, 22);
      } else {
        completedText += `${lineIndex > 0 ? '\n' : ''}${currentLine}`;
        lineIndex += 1;
        charIndex = 0;
        window.setTimeout(tick, 600);
      }
    };

    tick();
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[92vh] pt-28 pb-20 md:pt-36 md:pb-24 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Nocturnal Glow Orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div
          className={`absolute top-[-5%] left-1/2 -translate-x-1/2 h-[34rem] w-[50rem] rounded-full blur-[100px] ${
            isDark
              ? 'bg-[radial-gradient(circle,rgba(255,160,95,0.18),transparent_65%)]'
              : 'bg-[radial-gradient(circle,rgba(245,158,11,0.12),transparent_65%)]'
          }`}
        />
        <div
          className={`absolute top-[18%] left-[8%] h-[28rem] w-[28rem] rounded-full blur-[110px] ${
            isDark
              ? 'bg-[radial-gradient(circle,rgba(45,212,191,0.14),transparent_65%)]'
              : 'bg-[radial-gradient(circle,rgba(20,184,166,0.10),transparent_65%)]'
          }`}
        />
        <div
          className={`absolute top-[35%] right-[5%] h-[32rem] w-[32rem] rounded-full blur-[110px] ${
            isDark
              ? 'bg-[radial-gradient(circle,rgba(240,192,107,0.12),transparent_70%)]'
              : 'bg-[radial-gradient(circle,rgba(245,158,11,0.08),transparent_70%)]'
          }`}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        {/* Main Hero Header & Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Status, Editorial Title, Bio, CTAs, Social */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            {/* Status Badge: Glass Pill with Amber Lantern dot */}
            <div
              id="status-badge"
              className={`inline-flex items-center gap-3 px-4 py-2 rounded-full border backdrop-blur-xl transition-all duration-300 ${
                isDark
                  ? 'border-white/10 bg-white/[0.06] shadow-[0_8px_20px_rgba(0,0,0,0.5)] hover:border-amber-400/40'
                  : 'border-amber-300/80 bg-amber-50/80 text-amber-950 shadow-sm hover:border-amber-400'
              }`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f0c06b] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f0c06b] shadow-[0_0_12px_rgba(240,192,107,0.8)]"></span>
              </span>
              <span
                className={`text-[11px] font-mono font-medium tracking-wider uppercase ${
                  isDark ? 'text-white/90' : 'text-amber-950 font-semibold'
                }`}
              >
                {personalInfo.availability[lang]}
              </span>
            </div>

            {/* Tagline */}
            <div
              className={`flex items-center gap-2 font-mono text-xs tracking-[0.25em] uppercase font-semibold ${
                isDark ? 'text-[#f0c06b]' : 'text-amber-700'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>{personalInfo.tagline}</span>
            </div>

            {/* Main Editorial Headline */}
            <h1
              id="hero-heading"
              className={`text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-serif tracking-tight leading-[0.92] ${
                isDark
                  ? 'text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.85)]'
                  : 'text-stone-900 drop-shadow-sm'
              }`}
            >
              {lang === 'vi' ? (
                <>
                  <span>Xin chào, tôi là </span>
                  <span
                    className={`text-transparent bg-clip-text ${
                      isDark
                        ? 'bg-gradient-to-r from-[#ffcd7f] via-[#2dd4bf] to-[#7dd3fc]'
                        : 'bg-gradient-to-r from-amber-700 via-teal-700 to-sky-700'
                    }`}
                  >
                    {personalInfo.name}
                  </span>
                  <br />
                  <span
                    className={`text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-serif italic mt-1 block ${
                      isDark ? 'text-white/90' : 'text-stone-700'
                    }`}
                  >
                    Kỹ Sư Phần Mềm & Kiến Trúc Sư AI
                  </span>
                </>
              ) : (
                <>
                  <span>Hi, I am </span>
                  <span
                    className={`text-transparent bg-clip-text ${
                      isDark
                        ? 'bg-gradient-to-r from-[#ffcd7f] via-[#2dd4bf] to-[#7dd3fc]'
                        : 'bg-gradient-to-r from-amber-700 via-teal-700 to-sky-700'
                    }`}
                  >
                    {personalInfo.name}
                  </span>
                  <br />
                  <span
                    className={`text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-serif italic mt-1 block ${
                      isDark ? 'text-white/90' : 'text-stone-700'
                    }`}
                  >
                    Senior Software & Cloud AI Architect
                  </span>
                </>
              )}
            </h1>

            {/* Short Bio with Highlighted Keywords */}
            <p
              id="hero-bio"
              className={`text-base sm:text-[17px] leading-[1.8] max-w-2xl font-sans ${
                isDark ? 'text-white/75' : 'text-stone-700'
              }`}
            >
              {lang === 'vi' ? (
                <>
                  Chuyên sâu thiết kế và phát triển{' '}
                  <strong className={isDark ? 'text-[#ffcd7f] font-medium' : 'text-amber-800 font-semibold'}>
                    hệ thống phân tán chịu tải cao
                  </strong>,{' '}
                  <strong className={isDark ? 'text-[#2dd4bf] font-medium' : 'text-teal-800 font-semibold'}>
                    nền tảng Multi-Agent AI
                  </strong> và các sản phẩm{' '}
                  <strong className={isDark ? 'text-white font-medium' : 'text-stone-950 font-semibold'}>
                    Full-Stack SaaS hiện đại
                  </strong>. Đem đến giải pháp công nghệ ổn định, mở rộng linh hoạt và bảo mật chuẩn Enterprise.
                </>
              ) : (
                <>
                  Specializing in designing and building{' '}
                  <strong className={isDark ? 'text-[#ffcd7f] font-medium' : 'text-amber-800 font-semibold'}>
                    high-throughput distributed systems
                  </strong>,{' '}
                  <strong className={isDark ? 'text-[#2dd4bf] font-medium' : 'text-teal-800 font-semibold'}>
                    intelligent AI Agent platforms
                  </strong>, and modern{' '}
                  <strong className={isDark ? 'text-white font-medium' : 'text-stone-950 font-semibold'}>
                    Full-Stack SaaS applications
                  </strong> with enterprise-grade resilience.
                </>
              )}
            </p>

            {/* Aesthetic Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['Amber Gold', 'Teal Wood', 'Twilight Blue', 'Clean Architecture', 'Multi-Agent AI'].map((chip) => (
                <span
                  key={chip}
                  className={`rounded-full px-3.5 py-1 text-[10px] font-mono uppercase tracking-[0.2em] backdrop-blur-md shadow-xs ${
                    isDark
                      ? 'border border-white/10 bg-white/[0.04] text-white/80'
                      : 'border border-stone-300 bg-white text-stone-700'
                  }`}
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* 3 Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto">
              {/* Primary CTA */}
              <button
                id="hero-cta-projects"
                onClick={scrollToProjects}
                className="group flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-white/15 bg-[linear-gradient(180deg,#1c2428,#0f1619)] text-white font-mono text-xs uppercase tracking-[0.22em] shadow-[0_18px_50px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f0c06b]/60 hover:shadow-[0_0_30px_rgba(240,192,107,0.25)] cursor-pointer w-full sm:w-auto"
              >
                <Sparkles className="w-4 h-4 text-[#f0c06b] group-hover:rotate-12 transition-transform" />
                <span>{lang === 'vi' ? 'Khám phá dự án' : 'Explore Projects'}</span>
                <ArrowDown className="w-3.5 h-3.5 text-white/70" />
              </button>

              {/* Secondary CTA */}
              <button
                id="hero-cta-contact"
                onClick={scrollToContact}
                className={`flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-mono text-xs uppercase tracking-[0.22em] transition-all duration-300 hover:-translate-y-1 cursor-pointer w-full sm:w-auto ${
                  isDark
                    ? 'border border-white/10 bg-white/[0.06] backdrop-blur-xl text-white/85 hover:bg-white/[0.12] hover:text-white hover:border-teal-400/40'
                    : 'border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 hover:border-teal-600 shadow-xs'
                }`}
              >
                <Send className={`w-3.5 h-3.5 ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}`} />
                <span>{lang === 'vi' ? 'Hợp tác phát triển' : 'Let’s Collaborate'}</span>
              </button>

              {/* Resume download/view trigger */}
              <button
                id="hero-cta-resume"
                onClick={onOpenResume}
                className={`flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-mono text-xs tracking-wider transition-all duration-300 cursor-pointer ${
                  isDark
                    ? 'border border-white/8 bg-white/[0.03] text-white/70 hover:text-[#f0c06b] hover:border-white/20 hover:bg-white/[0.08]'
                    : 'border border-stone-200 bg-white text-stone-700 hover:text-amber-800 hover:border-amber-400 shadow-xs'
                }`}
              >
                <FileDown className={`w-3.5 h-3.5 ${isDark ? 'text-[#f0c06b]' : 'text-amber-600'}`} />
                <span>{lang === 'vi' ? 'Tải CV (PDF)' : 'CV Resume'}</span>
              </button>
            </div>

            {/* Social Icons Bar */}
            <div className={`flex items-center gap-3 pt-4 border-t w-full ${isDark ? 'border-white/8' : 'border-stone-200'}`}>
              <span className={`text-[11px] font-mono tracking-widest mr-2 uppercase ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
                {lang === 'vi' ? 'KẾT NỐI:' : 'CONNECT:'}
              </span>
              
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noreferrer"
                id="social-link-github"
                aria-label="GitHub Profile"
                className={`p-2.5 rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                  isDark
                    ? 'border-white/10 bg-white/[0.04] text-white/70 hover:text-[#f0c06b] hover:border-[#f0c06b]/50 hover:bg-white/[0.08]'
                    : 'border-stone-300 bg-white text-stone-700 hover:text-amber-700 hover:border-amber-400 shadow-xs'
                }`}
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noreferrer"
                id="social-link-linkedin"
                aria-label="LinkedIn Profile"
                className={`p-2.5 rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                  isDark
                    ? 'border-white/10 bg-white/[0.04] text-white/70 hover:text-[#2dd4bf] hover:border-[#2dd4bf]/50 hover:bg-white/[0.08]'
                    : 'border-stone-300 bg-white text-stone-700 hover:text-teal-700 hover:border-teal-500 shadow-xs'
                }`}
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalInfo.social.email}`}
                id="social-link-email"
                aria-label="Email Direct"
                className={`p-2.5 rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                  isDark
                    ? 'border-white/10 bg-white/[0.04] text-white/70 hover:text-[#ffcd7f] hover:border-[#ffcd7f]/50 hover:bg-white/[0.08]'
                    : 'border-stone-300 bg-white text-stone-700 hover:text-amber-700 hover:border-amber-400 shadow-xs'
                }`}
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Developer Orbit Avatar + Tech Capsule Badges */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-72 sm:w-80 md:w-96 aspect-square flex items-center justify-center">
              {/* Outer Pulsing Amber/Teal Halo Ring */}
              <div
                className="absolute inset-0 rounded-full border border-amber-400/20 animate-pulse-subtle"
                style={{
                  boxShadow: isDark
                    ? '0 0 60px rgba(240, 192, 107, 0.12), inset 0 0 40px rgba(45, 212, 191, 0.15)'
                    : '0 0 40px rgba(245, 158, 11, 0.1), inset 0 0 30px rgba(20, 184, 166, 0.08)',
                }}
              />

              {/* Secondary Rotating Dashed Ring */}
              <div
                className={`absolute inset-3 rounded-full border border-dashed opacity-60 ${
                  isDark ? 'border-white/15' : 'border-stone-400'
                }`}
                style={{ animation: 'spin 45s linear infinite' }}
              />

              {/* Center Portrait Avatar Container */}
              <div
                id="hero-avatar-card"
                className={`relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-2 border shadow-2xl overflow-hidden ${
                  isDark
                    ? 'bg-[linear-gradient(180deg,rgba(240,192,107,0.4),rgba(20,36,38,0.9),rgba(12,21,24,0.95))] border-white/20'
                    : 'bg-[linear-gradient(180deg,rgba(245,158,11,0.35),rgba(255,255,255,0.95),rgba(240,237,230,0.95))] border-amber-300'
                }`}
              >
                <div
                  className={`w-full h-full rounded-full flex flex-col items-center justify-center relative overflow-hidden border ${
                    isDark ? 'bg-[#080d10] border-white/10' : 'bg-white border-stone-200'
                  }`}
                >
                  {/* Code backdrop */}
                  <div
                    className={`absolute inset-0 opacity-15 font-mono text-[9px] p-4 select-none pointer-events-none leading-tight overflow-hidden ${
                      isDark ? 'text-[#2dd4bf]' : 'text-teal-800'
                    }`}
                  >
                    {'const architect = new CloudEngineer();\narchitect.deploy({ nocturnal: true, sla: "99.99%" });\n// Crafting the nocturnal web\nexport default architect;'}
                  </div>

                  {/* Stylized Modern Avatar Graphic */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#134e4a] via-[#0f766e] to-[#f0c06b] p-1 shadow-lg mb-2 flex items-center justify-center">
                      <div className={`w-full h-full rounded-full flex items-center justify-center ${isDark ? 'bg-[#0a0f12]' : 'bg-stone-900'}`}>
                        <Code2 className="w-10 h-10 text-[#f0c06b]" />
                      </div>
                    </div>

                    <span
                      className={`font-mono text-xs font-bold tracking-wider uppercase ${
                        isDark ? 'text-white' : 'text-stone-900'
                      }`}
                    >
                      Nguyễn Đức Phát
                    </span>
                    <span className={`text-[11px] font-mono mt-0.5 ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700 font-semibold'}`}>
                      @ducphat.dev
                    </span>
                  </div>

                  {/* Bottom mini status bar */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                    <div
                      className={`px-3.5 py-1 rounded-full text-[10px] font-mono flex items-center gap-1.5 shadow-sm border ${
                        isDark
                          ? 'bg-white/[0.08] backdrop-blur-md border-white/15 text-[#ffcd7f]'
                          : 'bg-amber-50 border-amber-200 text-amber-900 font-semibold'
                      }`}
                    >
                      <Sparkles className="w-3 h-3 text-[#f0c06b]" />
                      <span>Full-Stack & Cloud AI</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Tech Badge 1: Top Right */}
              <div
                id="floating-badge-1"
                className={`absolute -top-3 -right-2 sm:-right-4 px-4 py-2.5 rounded-2xl border backdrop-blur-xl shadow-xl flex items-center gap-3 transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? 'border-white/12 bg-[linear-gradient(180deg,rgba(20,36,38,0.92),rgba(12,21,24,0.85))] hover:border-amber-400/40 text-white'
                    : 'border-stone-200 bg-white/95 hover:border-amber-400 shadow-md text-stone-900'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-[#f0c06b]">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <div className={`text-[10px] font-mono uppercase tracking-wider ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
                    AI Platform
                  </div>
                  <div className={`text-xs font-bold font-mono ${isDark ? 'text-[#f0c06b]' : 'text-amber-700'}`}>
                    Gemini & RAG
                  </div>
                </div>
              </div>

              {/* Floating Tech Badge 2: Bottom Left */}
              <div
                id="floating-badge-2"
                className={`absolute -bottom-2 -left-2 sm:-left-4 px-4 py-2.5 rounded-2xl border backdrop-blur-xl shadow-xl flex items-center gap-3 transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? 'border-white/12 bg-[linear-gradient(180deg,rgba(20,36,38,0.92),rgba(12,21,24,0.85))] hover:border-teal-400/40 text-white'
                    : 'border-stone-200 bg-white/95 hover:border-teal-500 shadow-md text-stone-900'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-teal-400/10 border border-teal-400/30 flex items-center justify-center text-[#2dd4bf]">
                  <Server className="w-4 h-4" />
                </div>
                <div>
                  <div className={`text-[10px] font-mono uppercase tracking-wider ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
                    High Availability
                  </div>
                  <div className={`text-xs font-bold font-mono ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}`}>
                    99.99% Uptime
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* THE CODE WINDOW & REAL-TIME LOGIC CONSOLE */}
        {/* ========================================================================= */}
        <div className="mt-20 pt-8">
          <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div
                className={`text-[10px] uppercase tracking-[0.35em] font-mono font-semibold ${
                  isDark ? 'text-[#f0c06b]' : 'text-amber-700'
                }`}
              >
                {lang === 'vi' ? 'KHÔNG GIAN LẬP TRÌNH ĐÊM · NOCTURNAL CONSOLE' : 'THE CODE WINDOW · NOCTURNAL LOGIC CONSOLE'}
              </div>
              <h2
                className={`mt-2 text-2xl sm:text-3xl lg:text-4xl font-serif tracking-tight ${
                  isDark ? 'text-white' : 'text-stone-900'
                }`}
              >
                {lang === 'vi' ? 'Nguyên lý kiến trúc phần mềm & Vận hành thời gian thực' : 'Architectural manifesto streamed in real-time.'}
              </h2>
            </div>
            <p className={`max-w-[440px] text-xs sm:text-sm leading-relaxed font-sans ${isDark ? 'text-white/60' : 'text-stone-600'}`}>
              {lang === 'vi'
                ? 'Hệ thống vận hành được định hình bởi tính kỷ luật, sự êm dịu của ban đêm và hiệu năng phân tán siêu việt.'
                : 'The studio’s engineering philosophy streamed as a live console with liquid glass borders and warm lantern glow.'}
            </p>
          </div>

          <div
            className={`w-full overflow-hidden rounded-[2.2rem] border shadow-2xl backdrop-blur-2xl ${
              isDark
                ? 'border-white/10 bg-[linear-gradient(180deg,rgba(18,30,34,0.92),rgba(9,15,18,0.94))]'
                : 'border-stone-300 bg-[linear-gradient(180deg,#10171a,#0a0f12)] text-stone-100 shadow-[0_20px_60px_rgba(0,0,0,0.15)]'
            }`}
          >
            {/* Terminal Window Header Bar */}
            <div
              className={`flex items-center justify-between gap-4 border-b px-6 py-4 ${
                isDark ? 'border-white/8 bg-white/[0.03]' : 'border-white/10 bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80 shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                <span className="h-3 w-3 rounded-full bg-teal-500/80 shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
                <span className="ml-2 font-mono text-[11px] text-white/50">ducphat.sh — zsh</span>
              </div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/60 hidden sm:block">
                Nocturnal Architecture Console
              </div>
              <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-[#f0c06b]">
                <span className="h-2 w-2 rounded-full bg-[#f0c06b] animate-ping" />
                LIVE STREAM
              </div>
            </div>

            {/* Terminal Body Grid */}
            <div className="grid gap-6 p-6 md:grid-cols-[1.15fr_0.85fr] md:p-8">
              {/* Left Code/Manifesto View */}
              <div className="relative min-h-[260px] sm:min-h-[300px] overflow-hidden rounded-[1.6rem] border border-white/10 bg-black/50 p-6 flex flex-col justify-between">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_24%),repeating-linear-gradient(180deg,rgba(255,255,255,0.02)_0_1px,transparent_1px_28px)] opacity-30" />
                
                <div>
                  <div className="relative z-10 mb-3 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#2dd4bf]">
                      {lang === 'vi' ? 'NGUYÊN TẮC KỸ THUẬT' : 'SYSTEM MANIFESTO'}
                    </span>
                    <span className="text-[10px] font-mono text-white/40">UTF-8 // TypeScript</span>
                  </div>

                  <pre
                    ref={manifestoRef}
                    className="relative z-10 whitespace-pre-wrap break-words font-mono text-xs sm:text-[13px] leading-[1.85] text-white/90"
                  >
                    {manifestoText}
                    <span className="inline-block h-[1.15em] w-1.5 align-[-2px] bg-[#ffcd7f] ml-1 shadow-[0_0_8px_#ffcd7f] animate-cursor-blink" />
                  </pre>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-white/50">
                  <span>status: 200 OK</span>
                  <span>memory: 42.8 MB</span>
                  <span className="text-[#2dd4bf]">latency: ~18ms</span>
                </div>
              </div>

              {/* Right Architectural 3 Stat Blocks */}
              <div className="flex flex-col gap-3.5 justify-center">
                {/* Stat 1 */}
                <div
                  className={`rounded-[1.4rem] border p-5 transition-all ${
                    isDark
                      ? 'border-white/8 bg-white/[0.03] hover:border-amber-400/30 text-white'
                      : 'border-white/15 bg-white/[0.05] hover:border-amber-400/40 text-white'
                  }`}
                >
                  <div className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#ffcd7f]">
                    {lang === 'vi' ? 'NHỊP ĐỘ TRIỂN KHAI' : 'DEPLOYMENT RHYTHM'}
                  </div>
                  <div className="mt-2 text-2xl sm:text-3xl font-serif tracking-tight text-white flex items-baseline gap-2">
                    <span>24/7</span>
                    <span className="text-xs font-mono text-white/60 font-normal">Continuous CI/CD</span>
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-white/70 font-sans">
                    {lang === 'vi'
                      ? 'Triển khai êm đềm, bàn giao rõ ràng và quy trình phát hành ổn định tuyệt đối.'
                      : 'Atmospheric releases, quiet handoffs, and calm production cycles.'}
                  </div>
                </div>

                {/* Stat 2 */}
                <div
                  className={`rounded-[1.4rem] border p-5 transition-all ${
                    isDark
                      ? 'border-white/8 bg-white/[0.03] hover:border-teal-400/30 text-white'
                      : 'border-white/15 bg-white/[0.05] hover:border-teal-400/40 text-white'
                  }`}
                >
                  <div className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#2dd4bf]">
                    {lang === 'vi' ? 'ĐỘ TRỄ & HIỆU NĂNG' : 'LATENCY & RELIABILITY'}
                  </div>
                  <div className="mt-2 text-2xl sm:text-3xl font-serif tracking-tight text-white flex items-baseline gap-2">
                    <span>99.99%</span>
                    <span className="text-xs font-mono text-white/60 font-normal">High Uptime</span>
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-white/70 font-sans">
                    {lang === 'vi'
                      ? 'Giao diện và API vi dịch vụ tinh chỉnh cho tốc độ phản hồi tính bằng mili-giây.'
                      : 'Interfaces tuned for speed without abandoning warmth or enterprise focus.'}
                  </div>
                </div>

                {/* Stat 3 */}
                <div
                  className={`rounded-[1.4rem] border p-5 transition-all ${
                    isDark
                      ? 'border-white/8 bg-white/[0.03] hover:border-sky-400/30 text-white'
                      : 'border-white/15 bg-white/[0.05] hover:border-sky-400/40 text-white'
                  }`}
                >
                  <div className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#7dd3fc]">
                    {lang === 'vi' ? 'TÍN HIỆU SÁNG TẠO' : 'CREATIVE AI SIGNAL'}
                  </div>
                  <div className="mt-2 text-2xl sm:text-3xl font-serif tracking-tight text-white flex items-baseline gap-2">
                    <span>High Signal</span>
                    <span className="text-xs font-mono text-white/60 font-normal">Multi-Agent AI</span>
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-white/70 font-sans">
                    {lang === 'vi'
                      ? 'Thiết kế hệ thống AI Agent thông minh cho các nhà sáng lập và sản phẩm tương lai.'
                      : 'A craft-first engineering stack for founders, creators, and modern teams.'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
