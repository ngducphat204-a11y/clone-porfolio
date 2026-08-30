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
    <section id="experience" className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div
            className={`flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-2 font-semibold ${
              isDark ? 'text-[#f0c06b]' : 'text-amber-700'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? '// LỊCH TRÌNH NGHỀ NGHIỆP · MILESTONES' : '// CAREER TIMELINE'}</span>
          </div>
          <h2
            id="experience-title"
            className={`text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight ${
              isDark ? 'text-white' : 'text-stone-900'
            }`}
          >
            {lang === 'vi' ? (
              <>
                Kinh Nghiệm &{' '}
                <span className={isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}>
                  Dấu Mốc Thực Chiến
                </span>
              </>
            ) : (
              <>
                Professional Experience &{' '}
                <span className={isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}>
                  Milestones
                </span>
              </>
            )}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base max-w-2xl leading-relaxed font-sans ${
              isDark ? 'text-white/70' : 'text-stone-600'
            }`}
          >
            {lang === 'vi'
              ? 'Hành trình hơn 6 năm dẫn dắt phát triển hệ thống và xây dựng sản phẩm công nghệ từ các startup đột phá tới môi trường Enterprise.'
              : 'Over 6+ years delivering scalable distributed platforms and high-impact products from fast-growing startups to enterprise scale.'}
          </p>
        </div>

        {/* Vertical Timeline Structure */}
        <div
          className={`relative border-l ml-3 sm:ml-6 md:ml-40 space-y-12 pl-6 sm:pl-8 ${
            isDark ? 'border-white/10' : 'border-stone-300'
          }`}
        >
          {/* Custom style for vertical gradient line */}
          <div
            className="absolute -top-4 bottom-0 -left-[1px] w-[2px] pointer-events-none"
            style={{
              background: isDark
                ? 'linear-gradient(180deg, #f0c06b 0%, #2dd4bf 60%, rgba(15, 118, 110, 0.1) 100%)'
                : 'linear-gradient(180deg, #d97706 0%, #0d9488 60%, rgba(13, 148, 136, 0.1) 100%)',
            }}
          />

          {experienceTimeline.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <div key={item.id} id={`exp-timeline-node-${item.id}`} className="relative group">
                {/* Node Milestone Dot on Vertical Line */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                    isDark
                      ? 'border-[#f0c06b] bg-[#0a0e10] group-hover:bg-[#f0c06b] shadow-[0_0_15px_#f0c06b]'
                      : 'border-amber-600 bg-white group-hover:bg-amber-600 shadow-md'
                  }`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      isDark ? 'bg-[#f0c06b] group-hover:bg-[#0a0e10]' : 'bg-amber-600 group-hover:bg-white'
                    }`}
                  />
                </div>

                {/* Left Timestamp */}
                <div
                  className={`md:absolute md:-left-44 md:top-1 md:w-36 md:text-right font-mono text-xs font-bold tracking-tight mb-2 md:mb-0 ${
                    isDark ? 'text-[#ffcd7f]' : 'text-amber-800'
                  }`}
                >
                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full md:border-0 md:bg-transparent md:p-0 ${
                      isDark
                        ? 'bg-white/[0.06] border border-white/10'
                        : 'bg-amber-50 border border-amber-200 text-amber-900 shadow-xs'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5 md:hidden" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Right Content Card */}
                <div
                  className={`rounded-[2rem] border p-6 sm:p-8 transition-all duration-300 ${
                    isDark
                      ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.8),rgba(10,16,19,0.9))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl hover:border-amber-400/40 hover:shadow-[0_0_30px_rgba(240,192,107,0.15)] text-white'
                      : 'border-stone-200/80 bg-white/95 shadow-[0_12px_36px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-amber-400/60 hover:shadow-[0_16px_40px_rgba(217,119,6,0.1)] text-stone-900'
                  }`}
                >
                  {/* Header: Role & Company */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3
                        className={`text-xl sm:text-2xl font-serif font-bold tracking-tight ${
                          isDark ? 'text-white' : 'text-stone-900'
                        }`}
                      >
                        {item.role[lang]}
                      </h3>
                      <div
                        className={`flex flex-wrap items-center gap-3 mt-1.5 text-xs font-mono ${
                          isDark ? 'text-white/60' : 'text-stone-600'
                        }`}
                      >
                        <span
                          className={`flex items-center gap-1 font-semibold ${
                            isDark ? 'text-[#ffcd7f]' : 'text-amber-800'
                          }`}
                        >
                          <Building2 className="w-3.5 h-3.5" />
                          {item.company}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className={`w-3 h-3 ${isDark ? 'text-white/40' : 'text-stone-400'}`} />
                          {item.location[lang]}
                        </span>
                        <span>•</span>
                        <span className={isDark ? 'text-white/50' : 'text-stone-500'}>
                          {item.type[lang]}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleExpand(item.id)}
                      className={`self-start sm:self-center px-4 py-1.5 rounded-full border text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                        isDark
                          ? 'border-white/10 bg-white/[0.04] text-white/80 hover:text-white hover:border-white/20'
                          : 'border-stone-300 bg-stone-50 text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                      }`}
                    >
                      <span>
                        {isExpanded
                          ? lang === 'vi'
                            ? 'Thu gọn'
                            : 'Collapse'
                          : lang === 'vi'
                          ? 'Xem chi tiết'
                          : 'Details'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className={`w-3.5 h-3.5 ${isDark ? 'text-[#f0c06b]' : 'text-amber-700'}`} />
                      ) : (
                        <ChevronDown className={`w-3.5 h-3.5 ${isDark ? 'text-[#f0c06b]' : 'text-amber-700'}`} />
                      )}
                    </button>
                  </div>

                  {/* Summary */}
                  <p
                    className={`mt-4 text-xs sm:text-sm leading-relaxed font-sans ${
                      isDark ? 'text-white/75' : 'text-stone-700'
                    }`}
                  >
                    {item.summary[lang]}
                  </p>

                  {/* Key Achievements Bullets */}
                  {isExpanded && (
                    <div
                      className={`mt-6 pt-5 border-t space-y-3 animate-fadeIn ${
                        isDark ? 'border-white/8' : 'border-stone-100'
                      }`}
                    >
                      <div
                        className={`text-xs font-mono font-semibold uppercase tracking-wider ${
                          isDark ? 'text-[#2dd4bf]' : 'text-teal-700'
                        }`}
                      >
                        {lang === 'vi' ? 'Thành tựu và kết quả chính:' : 'Key Deliverables & Impact:'}
                      </div>
                      <ul className="space-y-2.5">
                        {item.achievements[lang].map((ach, aIdx) => (
                          <li
                            key={aIdx}
                            className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed font-sans ${
                              isDark ? 'text-white/85' : 'text-stone-700'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                isDark ? 'text-[#2dd4bf]' : 'text-teal-700'
                              }`}
                            />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies Used */}
                  <div
                    className={`mt-6 pt-5 border-t flex flex-wrap items-center gap-1.5 ${
                      isDark ? 'border-white/8' : 'border-stone-100'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-mono mr-1 uppercase ${
                        isDark ? 'text-white/50' : 'text-stone-500'
                      }`}
                    >
                      Stack:
                    </span>
                    {item.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${
                          isDark
                            ? 'bg-white/[0.04] text-white/80 border-white/8'
                            : 'bg-stone-100 text-stone-700 border-stone-200'
                        }`}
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
