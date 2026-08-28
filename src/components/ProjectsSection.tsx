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
    <section id="projects" className="py-24 relative">
      {/* Background Soft Glow */}
      <div
        className="absolute top-1/2 right-0 w-96 h-96 rounded-full pointer-events-none blur-[150px] opacity-10"
        style={{ background: 'radial-gradient(circle, #0F766E 0%, #2DD4BF 60%, transparent 80%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#2dd4bf] uppercase tracking-widest mb-2 font-semibold">
              <Layers className="w-4 h-4 text-[#2dd4bf]" />
              <span>{lang === 'vi' ? '// DỰ ÁN TIÊU BIỂU' : '// FEATURED WORK'}</span>
            </div>
            <h2
              id="projects-title"
              className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight ${
                isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
              }`}
            >
              {lang === 'vi' ? (
                <>
                  Dự Án Nổi Bật & <span className="text-[#2dd4bf]">Kiến Trúc Sản Phẩm</span>
                </>
              ) : (
                <>
                  Featured Projects & <span className="text-[#2dd4bf]">System Architecture</span>
                </>
              )}
            </h2>
            <p
              className={`mt-2 text-sm sm:text-base max-w-2xl ${
                isDark ? 'text-[#94A3A3]' : 'text-slate-600'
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
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0f766e]/30 border-[#2dd4bf] text-[#2dd4bf] shadow-[0_0_12px_rgba(45,212,191,0.2)] font-semibold'
                      : isDark
                      ? 'bg-[#0d1315]/80 border-[#0f766e]/30 text-[#94A3A3] hover:text-[#F5F7F7] hover:border-[#0f766e]'
                      : 'bg-white border-slate-200 text-slate-600 hover:text-teal-700 hover:border-teal-300'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid (4-6 projects) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className={`group relative rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer ${
                isDark
                  ? 'bg-[#0d1315] border-[#0f766e]/30 hover:border-[#2dd4bf] hover:shadow-[0_0_25px_rgba(15,118,110,0.25)] hover:-translate-y-1'
                  : 'bg-white border-slate-200 hover:border-teal-400 hover:shadow-lg hover:-translate-y-1'
              }`}
              onClick={() => setActiveModalProject(project)}
            >
              {/* Card Top: Preview Mockup Frame */}
              <div className="relative h-48 w-full bg-[#0a0e10] border-b border-[#0f766e]/20 p-4 flex flex-col justify-between overflow-hidden">
                {/* Mockup Window Controls */}
                <div className="flex items-center justify-between z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                  </div>
                  <span className="text-[10px] font-mono text-[#94A3A3] px-2 py-0.5 rounded bg-[#162529] border border-[#0f766e]/30">
                    {project.categoryLabel[lang]}
                  </span>
                </div>

                {/* Tech Visual Simulation / Graphic representation */}
                <div className="my-auto font-mono text-xs text-teal-300/80 space-y-1 select-none pointer-events-none">
                  <div className="flex items-center gap-2 text-[#2dd4bf] font-bold text-sm">
                    <Terminal className="w-4 h-4 text-[#2dd4bf]" />
                    <span className="truncate">{project.title}</span>
                  </div>
                  <p className="text-[11px] text-[#94A3A3] line-clamp-2">
                    {project.tagline[lang]}
                  </p>
                </div>

                {/* Bottom Quick Metric pill inside mockup */}
                <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3A3] z-10 pt-2 border-t border-[#0f766e]/15">
                  <span className="text-[#2dd4bf] font-semibold">
                    {project.metrics[0]?.value} {project.metrics[0]?.label[lang]}
                  </span>
                  <span className="group-hover:text-[#2dd4bf] transition-colors flex items-center gap-1">
                    {lang === 'vi' ? 'Xem kiến trúc' : 'View specs'} <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>

                {/* Ambient Card Background Glow */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-[#0f766e]/30 blur-2xl group-hover:bg-[#2dd4bf]/25 transition-all duration-300" />
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3
                    className={`text-lg font-bold tracking-tight group-hover:text-[#2dd4bf] transition-colors ${
                      isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed line-clamp-3 ${
                      isDark ? 'text-[#94A3A3]' : 'text-slate-600'
                    }`}
                  >
                    {project.description[lang]}
                  </p>
                </div>

                {/* Tech Tags: Pill nhỏ nền teal đậm mờ, chữ teal sáng */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.slice(0, 4).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[#0f766e]/20 text-[#2dd4bf] border border-[#0f766e]/40 group-hover:border-[#2dd4bf]/50 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono text-[#94A3A3] bg-[#162529]">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>

                {/* Footer Links (Live / Code) */}
                <div
                  className="pt-4 border-t border-[#0f766e]/20 flex items-center justify-between text-xs font-mono"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex items-center gap-1 transition-colors hover:text-[#2dd4bf] ${
                          isDark ? 'text-[#94A3A3]' : 'text-slate-600'
                        }`}
                        title="Live Preview"
                      >
                        <span>{lang === 'vi' ? 'Xem live' : 'Live Demo'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#2dd4bf]" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex items-center gap-1 transition-colors hover:text-[#2dd4bf] ${
                          isDark ? 'text-[#94A3A3]' : 'text-slate-600'
                        }`}
                        title="Source Code"
                      >
                        <Github className="w-3.5 h-3.5 text-[#2dd4bf]" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="text-[#2dd4bf] hover:text-[#14e8b8] flex items-center gap-1 font-semibold cursor-pointer"
                  >
                    <span>{lang === 'vi' ? 'Chi tiết' : 'Details'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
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
