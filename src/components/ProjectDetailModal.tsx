import React from 'react';
import { Project, Language, Theme } from '../types';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Server,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  lang: Language;
  theme: Theme;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  lang,
  theme,
}) => {
  if (!project) return null;

  const isDark = theme === 'dark';

  return (
    <div
      id="project-detail-modal"
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-xl overflow-y-auto ${
        isDark ? 'bg-black/85' : 'bg-stone-900/60'
      }`}
      onClick={onClose}
    >
      <div
        id="project-detail-card"
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2.2rem] border p-6 sm:p-9 transition-all my-auto ${
          isDark
            ? 'border-white/12 bg-[linear-gradient(180deg,rgba(18,28,32,0.95),rgba(10,16,19,0.98))] shadow-[0_24px_80px_rgba(0,0,0,0.6)] text-white'
            : 'border-stone-200 bg-white shadow-2xl text-stone-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          id="close-project-modal"
          onClick={onClose}
          className={`absolute top-6 right-6 p-2.5 rounded-full border transition-all cursor-pointer ${
            isDark
              ? 'border-white/10 bg-white/[0.05] text-white/70 hover:text-white hover:border-white/25'
              : 'border-stone-200 bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200'
          }`}
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Category Badge */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className={`px-3.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider font-semibold border ${
              isDark
                ? 'bg-white/[0.08] text-[#ffcd7f] border-white/10'
                : 'bg-amber-100 text-amber-900 border-amber-300'
            }`}
          >
            {project.categoryLabel[lang]}
          </span>
          <span className={`text-[11px] font-mono ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
            // CASE STUDY & ARCHITECTURE
          </span>
        </div>

        {/* Project Title */}
        <h3
          className={`text-2xl sm:text-3xl font-serif font-bold tracking-tight mb-2 ${
            isDark ? 'text-white' : 'text-stone-900'
          }`}
        >
          {project.title}
        </h3>

        {/* Tagline */}
        <p className={`text-sm font-sans mb-6 font-medium ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}`}>
          {project.tagline[lang]}
        </p>

        {/* Metrics Grid */}
        <div
          className={`grid grid-cols-3 gap-3 mb-6 p-4 rounded-[1.4rem] border ${
            isDark ? 'bg-black/40 border-white/8' : 'bg-stone-50 border-stone-200'
          }`}
        >
          {project.metrics.map((m, idx) => (
            <div key={idx} className="text-center">
              <div
                className={`text-lg sm:text-2xl font-serif font-bold ${
                  isDark ? 'text-[#ffcd7f]' : 'text-amber-700'
                }`}
              >
                {m.value}
              </div>
              <div className={`text-[11px] font-mono mt-0.5 ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
                {m.label[lang]}
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mb-6 space-y-2">
          <h4 className={`text-xs font-mono uppercase tracking-wider ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
            {lang === 'vi' ? 'Tổng quan giải pháp' : 'Solution Overview'}
          </h4>
          <p className={`text-sm leading-relaxed font-sans ${isDark ? 'text-white/75' : 'text-stone-700'}`}>
            {project.description[lang]}
          </p>
        </div>

        {/* System Architecture */}
        {project.architecture && (
          <div
            className={`mb-6 p-5 rounded-[1.4rem] border space-y-2 ${
              isDark ? 'border-white/10 bg-white/[0.03]' : 'border-stone-200 bg-stone-50/80'
            }`}
          >
            <div
              className={`flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider ${
                isDark ? 'text-[#ffcd7f]' : 'text-amber-800'
              }`}
            >
              <Server className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Kiến trúc hệ thống (System Architecture)' : 'System Architecture'}</span>
            </div>
            <p className={`text-xs sm:text-sm font-mono leading-relaxed ${isDark ? 'text-white/90' : 'text-stone-800'}`}>
              {project.architecture[lang]}
            </p>
          </div>
        )}

        {/* Key Engineering Highlights */}
        <div className="mb-6 space-y-2">
          <h4 className={`text-xs font-mono uppercase tracking-wider ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
            {lang === 'vi' ? 'Điểm nhấn kỹ thuật cốt lõi' : 'Key Engineering Highlights'}
          </h4>
          <ul className="space-y-2.5">
            {project.highlights[lang].map((item, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-2.5 text-xs sm:text-sm font-sans ${
                  isDark ? 'text-white/80' : 'text-stone-700'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Pills */}
        <div className="mb-8 space-y-2">
          <h4 className={`text-xs font-mono uppercase tracking-wider ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
            {lang === 'vi' ? 'Công nghệ áp dụng' : 'Technologies Used'}
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className={`px-3 py-1 rounded-full text-xs font-mono border ${
                  isDark
                    ? 'bg-white/[0.04] text-white/80 border-white/10'
                    : 'bg-stone-100 text-stone-800 border-stone-200'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className={`flex items-center justify-between pt-5 border-t ${isDark ? 'border-white/8' : 'border-stone-200'}`}>
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                id="modal-live-link"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-[linear-gradient(180deg,#1c2428,#0f1619)] text-white font-mono text-xs uppercase tracking-wider hover:border-[#f0c06b]/60 transition-all shadow-sm"
              >
                <span>{lang === 'vi' ? 'Xem Live Demo' : 'View Live Demo'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#ffcd7f]" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                id="modal-github-link"
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border font-mono text-xs uppercase tracking-wider transition-all ${
                  isDark
                    ? 'border-white/10 bg-white/[0.04] text-white hover:border-white/25'
                    : 'border-stone-300 bg-stone-50 text-stone-800 hover:bg-stone-100'
                }`}
              >
                <Github className={`w-3.5 h-3.5 ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}`} />
                <span>{lang === 'vi' ? 'Xem Mã Nguồn' : 'Source Code'}</span>
              </a>
            )}
          </div>
          <button
            onClick={onClose}
            className={`text-xs font-mono cursor-pointer transition-colors ${
              isDark ? 'text-white/50 hover:text-white' : 'text-stone-500 hover:text-stone-900'
            }`}
          >
            {lang === 'vi' ? 'Đóng cửa sổ' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
