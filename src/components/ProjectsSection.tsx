import React, { useState } from 'react';
import { projectCategories, projectsList } from '../data/portfolioData';
import { Language, Project, Theme } from '../types';
import { ProjectDetailModal } from './ProjectDetailModal';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

interface ProjectsSectionProps {
  lang: Language;
  theme: Theme;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ lang, theme }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const isDark = theme === 'dark';

  const filteredProjects = projectsList.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* Background Soft Glow */}
      <div
        className="absolute top-1/3 right-0 w-[30rem] h-[30rem] rounded-full pointer-events-none blur-[140px] opacity-15"
        style={{
          background: isDark
            ? 'radial-gradient(circle, #f0c06b 0%, #2dd4bf 60%, transparent 80%)'
            : 'radial-gradient(circle, #d97706 0%, #0d9488 60%, transparent 80%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div
              className={`flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-2 font-semibold ${
                isDark ? 'text-[#f0c06b]' : 'text-amber-700'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{lang === 'vi' ? '// DỰ ÁN TIÊU BIỂU · PORTFOLIO' : '// FEATURED ARCHITECTURE'}</span>
            </div>
            <h2
              id="projects-title"
              className={`text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight ${
                isDark ? 'text-white' : 'text-stone-900'
              }`}
            >
              {lang === 'vi' ? (
                <>
                  Dự Án Nổi Bật &{' '}
                  <span className={isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}>
                    Kiến Trúc Sản Phẩm
                  </span>
                </>
              ) : (
                <>
                  Featured Projects &{' '}
                  <span className={isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}>
                    System Architecture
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
                ? 'Các hệ thống và ứng dụng thực tế đã được kiểm chứng qua quy mô tải lớn, tập trung vào hiệu năng, độ tin cậy và trải nghiệm tinh tế.'
                : 'Production-grade systems and applications built for scale, prioritizing high throughput, rock-solid stability, and refined design.'}
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {projectCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`project-filter-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? isDark
                        ? 'bg-white/[0.14] border-amber-400/50 text-[#ffcd7f] shadow-[0_0_15px_rgba(240,192,107,0.25)] font-semibold'
                        : 'bg-amber-100 border-amber-400 text-amber-900 font-semibold shadow-xs'
                      : isDark
                      ? 'bg-white/[0.04] border-white/8 text-white/70 hover:text-white hover:border-white/20'
                      : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50 hover:text-stone-900'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className={`group relative rounded-[2rem] border transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer hover:-translate-y-1.5 ${
                isDark
                  ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.8),rgba(10,16,19,0.9))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl hover:border-amber-400/40 hover:shadow-[0_0_30px_rgba(240,192,107,0.15)] text-white'
                  : 'border-stone-200/80 bg-white/95 shadow-[0_12px_36px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-amber-400/60 hover:shadow-[0_16px_40px_rgba(217,119,6,0.1)] text-stone-900'
              }`}
              onClick={() => setActiveModalProject(project)}
            >
              {/* Card Top: Preview Mockup Frame (Sleek dark window for consistency) */}
              <div className="relative h-48 w-full bg-[#0a0f12] border-b border-white/8 p-5 flex flex-col justify-between overflow-hidden">
                {/* Mockup Window Controls */}
                <div className="flex items-center justify-between z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-500/70" />
                  </div>
                  <span className="text-[10px] font-mono text-[#ffcd7f] px-3 py-0.5 rounded-full bg-white/[0.06] border border-white/10">
                    {project.categoryLabel[lang]}
                  </span>
                </div>

                {/* Tech Visual Simulation */}
                <div className="my-auto font-mono text-xs text-white/85 space-y-1.5 select-none pointer-events-none">
                  <div className="flex items-center gap-2 text-white font-bold text-sm">
                    <Terminal className="w-4 h-4 text-[#2dd4bf]" />
                    <span className="truncate">{project.title}</span>
                  </div>
                  <p className="text-[11px] text-white/60 line-clamp-2 font-sans">
                    {project.tagline[lang]}
                  </p>
                </div>

                {/* Bottom Quick Metric pill inside mockup */}
                <div className="flex items-center justify-between text-[10px] font-mono text-white/60 z-10 pt-2.5 border-t border-white/8">
                  <span className="text-[#2dd4bf] font-semibold">
                    {project.metrics[0]?.value} {project.metrics[0]?.label[lang]}
                  </span>
                  <span className="group-hover:text-[#ffcd7f] transition-colors flex items-center gap-1">
                    {lang === 'vi' ? 'Xem chi tiết' : 'View specs'} <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>

                {/* Ambient Card Background Glow */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-[#f0c06b]/10 blur-2xl group-hover:bg-[#2dd4bf]/20 transition-all duration-300" />
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3
                    className={`text-lg font-serif font-bold tracking-tight transition-colors ${
                      isDark ? 'text-white group-hover:text-[#ffcd7f]' : 'text-stone-900 group-hover:text-amber-700'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed line-clamp-3 font-sans ${
                      isDark ? 'text-white/70' : 'text-stone-600'
                    }`}
                  >
                    {project.description[lang]}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.slice(0, 4).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono transition-colors ${
                        isDark
                          ? 'bg-white/[0.05] text-white/80 border border-white/10 group-hover:border-white/20'
                          : 'bg-stone-100 text-stone-700 border border-stone-200 group-hover:border-amber-300'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom Actions */}
                <div className={`pt-4 border-t flex items-center justify-between ${isDark ? 'border-white/8' : 'border-stone-100'}`}>
                  <span
                    className={`text-xs font-mono flex items-center gap-1 group-hover:translate-x-1 transition-transform font-semibold ${
                      isDark ? 'text-[#ffcd7f]' : 'text-amber-700'
                    }`}
                  >
                    {lang === 'vi' ? 'Khám phá kiến trúc' : 'Inspect architecture'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>

                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`p-2 rounded-full border transition-all ${
                          isDark
                            ? 'border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/30'
                            : 'border-stone-200 bg-stone-50 text-stone-600 hover:text-stone-900 hover:border-stone-300 shadow-xs'
                        }`}
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`p-2 rounded-full border transition-all ${
                          isDark
                            ? 'border-white/10 bg-white/[0.04] text-[#2dd4bf] hover:text-white hover:border-teal-400'
                            : 'border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100 hover:border-teal-400 shadow-xs'
                        }`}
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        lang={lang}
        theme={theme}
      />
    </section>
  );
};
