import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Language, Theme } from '../types';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Send,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';

interface HeroProps {
  lang: Language;
  theme: Theme;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, theme, onOpenResume }) => {
  const isDark = theme === 'dark';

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
      className="relative min-h-[90vh] pt-32 pb-20 md:pt-40 md:pb-28 flex items-center justify-center overflow-hidden"
    >
      {/* Background Subtle Teal Glow Spheres (Soft, 10-15% opacity, not harsh neon) */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full pointer-events-none blur-[140px] opacity-20"
        style={{ background: 'radial-gradient(circle, #0F766E 0%, #14E8B8 50%, transparent 80%)' }}
      />
      <div
        className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full pointer-events-none blur-[160px] opacity-15"
        style={{ background: 'radial-gradient(circle, #14E8B8 0%, #0F766E 60%, transparent 85%)' }}
      />
      <div
        className="absolute bottom-10 left-1/3 w-80 h-80 rounded-full pointer-events-none blur-[150px] opacity-10"
        style={{ background: 'radial-gradient(circle, #2DD4BF 0%, #042F2E 70%, transparent 90%)' }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #2dd4bf 1px, transparent 1px), linear-gradient(to bottom, #2dd4bf 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Bio, Intro, CTAs, Social */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            {/* Status Badge: Pulsing Teal Dot */}
            <div
              id="status-badge"
              className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border transition-all duration-300 ${
                isDark
                  ? 'bg-[#0d1315]/90 border-[#0f766e]/40 shadow-[0_0_15px_rgba(15,118,110,0.15)] text-[#e2e8f0]'
                  : 'bg-teal-50/80 border-teal-200 text-teal-900 shadow-sm'
              }`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2dd4bf] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#14e8b8]"></span>
              </span>
              <span className="text-xs font-mono font-medium tracking-tight">
                {personalInfo.availability[lang]}
              </span>
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-2 font-mono text-xs md:text-sm tracking-widest text-[#2dd4bf] uppercase font-semibold">
              <Terminal className="w-4 h-4 text-[#2dd4bf]" />
              <span>{personalInfo.tagline}</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-heading"
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] ${
                isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
              }`}
            >
              {lang === 'vi' ? (
                <>
                  Xin chào, tôi là{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2dd4bf] via-[#14e8b8] to-[#38bdf8]">
                    {personalInfo.name}
                  </span>
                  <br />
                  <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold opacity-95">
                    Kỹ Sư Phần Mềm & Kiến Trúc Sư AI
                  </span>
                </>
              ) : (
                <>
                  Hi, I am{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2dd4bf] via-[#14e8b8] to-[#38bdf8]">
                    {personalInfo.name}
                  </span>
                  <br />
                  <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold opacity-95">
                    Senior Software & Cloud AI Architect
                  </span>
                </>
              )}
            </h1>

            {/* Short Bio with Highlighted Teal Keywords */}
            <p
              id="hero-bio"
              className={`text-base md:text-lg leading-relaxed max-w-2xl ${
                isDark ? 'text-[#94A3A3]' : 'text-slate-600'
              }`}
            >
              {lang === 'vi' ? (
                <>
                  Chuyên sâu thiết kế và phát triển{' '}
                  <strong className="text-[#2dd4bf] font-medium">hệ thống phân tán chịu tải cao</strong>,{' '}
                  <strong className="text-[#2dd4bf] font-medium">nền tảng Multi-Agent AI</strong> và các sản phẩm{' '}
                  <strong className="text-[#2dd4bf] font-medium">Full-Stack SaaS hiện đại</strong>. Đem đến giải pháp công nghệ ổn định, mở rộng linh hoạt và bảo mật chuẩn Enterprise.
                </>
              ) : (
                <>
                  Specializing in designing and building{' '}
                  <strong className="text-[#2dd4bf] font-medium">high-throughput distributed systems</strong>,{' '}
                  <strong className="text-[#2dd4bf] font-medium">intelligent AI Agent platforms</strong>, and modern{' '}
                  <strong className="text-[#2dd4bf] font-medium">Full-Stack SaaS applications</strong> with enterprise-grade resilience.
                </>
              )}
            </p>

            {/* 2 CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              {/* Primary Filled CTA */}
              <button
                id="hero-cta-projects"
                onClick={scrollToProjects}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2dd4bf] text-[#0a0e10] font-mono font-bold text-sm shadow-[0_0_20px_rgba(45,212,191,0.35)] hover:bg-[#14e8b8] hover:shadow-[0_0_25px_rgba(20,232,184,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer w-full sm:w-auto"
              >
                <span>{lang === 'vi' ? 'Khám phá dự án' : 'Explore Projects'}</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              {/* Secondary Outlined CTA */}
              <button
                id="hero-cta-contact"
                onClick={scrollToContact}
                className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-mono text-sm font-semibold border transition-all duration-200 cursor-pointer w-full sm:w-auto ${
                  isDark
                    ? 'border-[#0f766e]/70 bg-[#0d1315]/80 text-[#F5F7F7] hover:border-[#2dd4bf] hover:text-[#2dd4bf] hover:shadow-[0_0_15px_rgba(15,118,110,0.25)]'
                    : 'border-teal-300 bg-white text-slate-800 hover:border-teal-500 hover:text-teal-700 shadow-sm'
                }`}
              >
                <Send className="w-4 h-4 text-[#2dd4bf]" />
                <span>{lang === 'vi' ? 'Hợp tác phát triển' : 'Let’s Collaborate'}</span>
              </button>

              {/* Resume download/view trigger */}
              <button
                id="hero-cta-resume"
                onClick={onOpenResume}
                className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-mono text-xs transition-all duration-200 cursor-pointer ${
                  isDark
                    ? 'text-[#94A3A3] hover:text-[#2dd4bf] hover:bg-[#162529]'
                    : 'text-slate-600 hover:text-teal-700 hover:bg-teal-50'
                }`}
              >
                <FileDown className="w-4 h-4 text-[#2dd4bf]" />
                <span>{lang === 'vi' ? 'Tải CV (PDF)' : 'CV Resume'}</span>
              </button>
            </div>

            {/* Social Icons Bar with subtle teal hover glow */}
            <div className="flex items-center gap-3 pt-4 border-t border-[#0f766e]/20 w-full">
              <span className="text-xs font-mono text-[#94A3A3] mr-2">
                {lang === 'vi' ? 'KẾT NỐI:' : 'CONNECT:'}
              </span>
              
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noreferrer"
                id="social-link-github"
                aria-label="GitHub Profile"
                className={`p-2.5 rounded-lg border transition-all duration-200 ${
                  isDark
                    ? 'border-[#0f766e]/30 bg-[#0d1315] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf]/70 hover:shadow-[0_0_12px_rgba(45,212,191,0.25)] hover:-translate-y-0.5'
                    : 'border-slate-200 bg-white text-slate-700 hover:text-teal-600 hover:border-teal-400 shadow-sm'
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
                className={`p-2.5 rounded-lg border transition-all duration-200 ${
                  isDark
                    ? 'border-[#0f766e]/30 bg-[#0d1315] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf]/70 hover:shadow-[0_0_12px_rgba(45,212,191,0.25)] hover:-translate-y-0.5'
                    : 'border-slate-200 bg-white text-slate-700 hover:text-teal-600 hover:border-teal-400 shadow-sm'
                }`}
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalInfo.social.email}`}
                id="social-link-email"
                aria-label="Email Direct"
                className={`p-2.5 rounded-lg border transition-all duration-200 ${
                  isDark
                    ? 'border-[#0f766e]/30 bg-[#0d1315] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf]/70 hover:shadow-[0_0_12px_rgba(45,212,191,0.25)] hover:-translate-y-0.5'
                    : 'border-slate-200 bg-white text-slate-700 hover:text-teal-600 hover:border-teal-400 shadow-sm'
                }`}
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Circular Avatar with Soft Glow Halo + Floating Interactive Tech Cards */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-72 sm:w-80 md:w-96 aspect-square flex items-center justify-center">
              {/* Outer Pulsing Teal Halo Ring */}
              <div
                className="absolute inset-0 rounded-full border border-[#2dd4bf]/30 animate-pulse-subtle"
                style={{
                  boxShadow: '0 0 50px rgba(45, 212, 191, 0.15), inset 0 0 30px rgba(15, 118, 110, 0.2)',
                }}
              />

              {/* Secondary Rotating Dashed Tech Ring */}
              <div
                className="absolute inset-4 rounded-full border border-dashed border-[#0f766e]/50 opacity-60"
                style={{ animation: 'spin 40s linear infinite' }}
              />

              {/* Center Portrait Avatar Container */}
              <div
                id="hero-avatar-card"
                className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-2 bg-gradient-to-b from-[#0f766e]/60 via-[#0d1315] to-[#042f2e]/80 border-2 border-[#2dd4bf]/50 shadow-[0_0_35px_rgba(45,212,191,0.25)] overflow-hidden"
              >
                {/* Developer Vector Illustration/Avatar Graphic with Dark Tech Theme */}
                <div className="w-full h-full rounded-full bg-[#0a0e10] flex flex-col items-center justify-center relative overflow-hidden border border-[#0f766e]/40">
                  {/* Subtle code backdrop */}
                  <div className="absolute inset-0 opacity-15 font-mono text-[9px] text-[#2dd4bf] p-4 select-none pointer-events-none leading-tight overflow-hidden">
                    {'const architect = new CloudEngineer();\narchitect.deploy({ ai: true, scale: "global" });\n// 99.99% SLA\nexport default architect;'}
                  </div>

                  {/* Stylized Modern Avatar Graphic */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#0f766e] to-[#2dd4bf] p-1 shadow-lg shadow-teal-500/20 mb-2 flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-[#0d1315] flex items-center justify-center">
                        <Code2 className="w-10 h-10 text-[#2dd4bf]" />
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#F5F7F7] tracking-wider uppercase">
                      Nguyễn Đức Phát
                    </span>
                    <span className="text-[11px] font-mono text-[#2dd4bf] mt-0.5">
                      @ducphat.dev
                    </span>
                  </div>

                  {/* Bottom mini status bar */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                    <div className="px-3 py-1 rounded-full bg-[#0d1315]/90 border border-[#0f766e]/60 text-[10px] font-mono text-teal-300 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#2dd4bf]" />
                      <span>Full-Stack & Cloud</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Tech Badge 1: Top Right */}
              <div
                id="floating-badge-1"
                className={`absolute -top-3 -right-2 sm:-right-4 px-3.5 py-2 rounded-xl border backdrop-blur-md shadow-xl flex items-center gap-2.5 transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? 'bg-[#0d1315]/90 border-[#0f766e]/60 shadow-[0_0_20px_rgba(15,118,110,0.2)] text-[#F5F7F7]'
                    : 'bg-white/95 border-teal-200 text-slate-800 shadow-md'
                }`}
              >
                <div className="w-7 h-7 rounded-lg bg-[#0f766e]/25 border border-[#2dd4bf]/40 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-[#2dd4bf]" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[#94A3A3]">AI Platform</div>
                  <div className="text-xs font-bold font-mono text-[#2dd4bf]">Gemini & RAG</div>
                </div>
              </div>

              {/* Floating Tech Badge 2: Bottom Left */}
              <div
                id="floating-badge-2"
                className={`absolute -bottom-2 -left-2 sm:-left-4 px-3.5 py-2 rounded-xl border backdrop-blur-md shadow-xl flex items-center gap-2.5 transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? 'bg-[#0d1315]/90 border-[#0f766e]/60 shadow-[0_0_20px_rgba(15,118,110,0.2)] text-[#F5F7F7]'
                    : 'bg-white/95 border-teal-200 text-slate-800 shadow-md'
                }`}
              >
                <div className="w-7 h-7 rounded-lg bg-[#0f766e]/25 border border-[#2dd4bf]/40 flex items-center justify-center">
                  <Server className="w-4 h-4 text-[#2dd4bf]" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[#94A3A3]">Kubernetes & Cloud</div>
                  <div className="text-xs font-bold font-mono text-[#2dd4bf]">99.99% Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
