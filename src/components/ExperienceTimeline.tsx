import React, { useState } from 'react';
import { experienceTimeline } from '../data/portfolioData';
import { Language, Theme } from '../types';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
  Sparkles,
} from 'lucide-react';

interface ExperienceTimelineProps {
  lang: Language;
  theme: Theme;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({
  lang,
  theme,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(experienceTimeline[0]?.id || null);

  const isDark = theme === 'dark';

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 font-mono text-xs text-[#2dd4bf] uppercase tracking-widest mb-2 font-semibold">
            <Briefcase className="w-4 h-4 text-[#2dd4bf]" />
            <span>{lang === 'vi' ? '// LỊCH TRÌNH NGHỀ NGHIỆP' : '// CAREER TIMELINE'}</span>
          </div>
          <h2
            id="experience-title"
            className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
            }`}
          >
            {lang === 'vi' ? (
              <>
                Kinh Nghiệm & <span className="text-[#2dd4bf]">Dấu Mốc Thực Chiến</span>
              </>
            ) : (
              <>
                Professional Experience & <span className="text-[#2dd4bf]">Milestones</span>
              </>
            )}
          </h2>
          <p
            className={`mt-2 text-sm sm:text-base max-w-2xl ${
              isDark ? 'text-[#94A3A3]' : 'text-slate-600'
            }`}
          >
            {lang === 'vi'
              ? 'Hành trình hơn 6 năm dẫn dắt phát triển hệ thống và xây dựng sản phẩm công nghệ từ các startup đột phá tới môi trường Enterprise.'
              : 'Over 6+ years delivering scalable distributed platforms and high-impact products from fast-growing startups to enterprise scale.'}
          </p>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative border-l-2 border-gradient-teal ml-3 sm:ml-6 md:ml-40 space-y-12 pl-6 sm:pl-8">
          {/* Custom style for vertical gradient line */}
          <div
            className="absolute -top-4 bottom-0 -left-[2px] w-[2px] pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, #2dd4bf 0%, #0f766e 60%, rgba(15, 118, 110, 0.1) 100%)',
            }}
          />

          {experienceTimeline.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            return (
              <div key={item.id} id={`exp-timeline-node-${item.id}`} className="relative group">
                {/* Node Milestone Dot on Vertical Line */}
                <div
                  className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 border-[#2dd4bf] bg-[#0a0e10] group-hover:bg-[#2dd4bf] shadow-[0_0_12px_#2dd4bf] transition-all duration-300 flex items-center justify-center"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#2dd4bf] group-hover:bg-[#0a0e10]" />
                </div>

                {/* Left Timestamp (On Desktop, positioned to the left of the line) */}
                <div className="md:absolute md:-left-44 md:top-1 md:w-36 md:text-right font-mono text-xs font-bold text-[#2dd4bf] tracking-tight mb-2 md:mb-0">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0f766e]/20 border border-[#0f766e]/40 md:border-0 md:bg-transparent md:p-0">
                    <Calendar className="w-3.5 h-3.5 md:hidden" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Right Content Card */}
                <div
                  className={`rounded-2xl border p-6 sm:p-7 transition-all duration-300 ${
                    isDark
                      ? 'bg-[#0d1315] border-[#0f766e]/30 hover:border-[#2dd4bf]/70 hover:shadow-[0_0_25px_rgba(15,118,110,0.2)]'
                      : 'bg-white border-slate-200 hover:border-teal-400 hover:shadow-md'
                  }`}
                >
                  {/* Header: Role & Company */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3
                        className={`text-lg sm:text-xl font-bold tracking-tight ${
                          isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
                        }`}
                      >
                        {item.role[lang]}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 mt-1 text-xs font-mono text-[#94A3A3]">
                        <span className="flex items-center gap-1 text-[#2dd4bf] font-semibold">
                          <Building2 className="w-3.5 h-3.5" />
                          {item.company}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {item.location[lang]}
                        </span>
                        <span>•</span>
                        <span className="text-[#94A3A3]">{item.type[lang]}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleExpand(item.id)}
                      className={`self-start sm:self-center p-1.5 rounded-lg border text-xs font-mono flex items-center gap-1 transition-all cursor-pointer ${
                        isDark
                          ? 'border-[#0f766e]/40 text-[#2dd4bf] hover:bg-[#162529]'
                          : 'border-slate-300 text-teal-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{isExpanded ? (lang === 'vi' ? 'Thu gọn' : 'Collapse') : (lang === 'vi' ? 'Xem chi tiết' : 'Details')}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Summary */}
                  <p
                    className={`mt-4 text-xs sm:text-sm leading-relaxed ${
                      isDark ? 'text-[#94A3A3]' : 'text-slate-600'
                    }`}
                  >
                    {item.summary[lang]}
                  </p>

                  {/* Key Achievements Bullets */}
                  {isExpanded && (
                    <div className="mt-5 pt-4 border-t border-[#0f766e]/20 space-y-2.5 animate-fadeIn">
                      <div className="text-xs font-mono text-[#2dd4bf] font-semibold uppercase tracking-wider">
                        {lang === 'vi' ? 'Thành tựu và kết quả chính:' : 'Key Deliverables & Impact:'}
                      </div>
                      <ul className="space-y-2">
                        {item.achievements[lang].map((ach, aIdx) => (
                          <li
                            key={aIdx}
                            className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
                              isDark ? 'text-[#e2e8f0]' : 'text-slate-700'
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#2dd4bf] shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies Used in this role */}
                  <div className="mt-5 pt-4 border-t border-[#0f766e]/20 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-mono text-[#94A3A3] mr-1">
                      Tech Stack:
                    </span>
                    {item.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0f766e]/15 text-[#2dd4bf] border border-[#0f766e]/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
