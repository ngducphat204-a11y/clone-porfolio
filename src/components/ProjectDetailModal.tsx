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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="project-detail-card"
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 transition-all my-auto shadow-2xl ${
          isDark
            ? 'bg-[#0d1315] border-[#0f766e]/60 text-[#F5F7F7] shadow-[0_0_40px_rgba(15,118,110,0.3)]'
            : 'bg-white border-slate-200 text-slate-900 shadow-xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          id="close-project-modal"
          onClick={onClose}
          className={`absolute top-5 right-5 p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
            isDark
              ? 'border-[#0f766e]/40 bg-[#0a0e10] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf]'
              : 'border-slate-200 bg-slate-100 text-slate-600 hover:text-teal-700'
          }`}
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Category Badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#0f766e]/25 text-[#2dd4bf] border border-[#0f766e]/50">
            {project.categoryLabel[lang]}
          </span>
          <span className="text-xs font-mono text-[#94A3A3]">
            // CASE STUDY & ARCHITECTURE
          </span>
        </div>

        {/* Project Title */}
        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
          {project.title}
        </h3>

        {/* Tagline */}
        <p className="text-sm font-mono text-[#2dd4bf] mb-6">
          {project.tagline[lang]}
        </p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6 p-4 rounded-xl bg-[#0a0e10]/60 border border-[#0f766e]/30">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="text-center">
              <div className="text-lg sm:text-xl font-bold font-mono text-[#2dd4bf]">
                {m.value}
              </div>
              <div className="text-[11px] font-mono text-[#94A3A3] mt-0.5">
                {m.label[lang]}
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mb-6 space-y-2">
          <h4 className="text-xs font-mono text-[#94A3A3] uppercase tracking-wider">
            {lang === 'vi' ? 'Tổng quan giải pháp' : 'Solution Overview'}
          </h4>
          <p className="text-sm leading-relaxed text-[#94A3A3]">
            {project.description[lang]}
          </p>
        </div>

        {/* System Architecture */}
        {project.architecture && (
          <div className="mb-6 p-4 rounded-xl border border-[#0f766e]/40 bg-[#0f766e]/10 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#2dd4bf] font-semibold">
              <Server className="w-4 h-4 text-[#2dd4bf]" />
              <span>{lang === 'vi' ? 'Kiến trúc hệ thống (System Architecture)' : 'System Architecture'}</span>
            </div>
            <p className="text-xs sm:text-sm font-mono leading-relaxed text-[#F5F7F7]">
              {project.architecture[lang]}
            </p>
          </div>
        )}

        {/* Key Engineering Highlights */}
        <div className="mb-6 space-y-2">
          <h4 className="text-xs font-mono text-[#94A3A3] uppercase tracking-wider">
            {lang === 'vi' ? 'Điểm nhấn kỹ thuật cốt lõi' : 'Key Engineering Highlights'}
          </h4>
          <ul className="space-y-2">
            {project.highlights[lang].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#94A3A3]">
                <CheckCircle2 className="w-4 h-4 text-[#2dd4bf] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Pills */}
        <div className="mb-8 space-y-2">
          <h4 className="text-xs font-mono text-[#94A3A3] uppercase tracking-wider">
            {lang === 'vi' ? 'Công nghệ áp dụng' : 'Technologies Used'}
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#0f766e]/20 text-[#2dd4bf] border border-[#0f766e]/40"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex items-center justify-between pt-4 border-t border-[#0f766e]/30">
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                id="modal-live-link"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2dd4bf] text-[#0a0e10] font-mono text-xs font-bold hover:bg-[#14e8b8] shadow-[0_0_15px_rgba(45,212,191,0.3)] transition-all"
              >
                <span>{lang === 'vi' ? 'Xem Live Demo' : 'View Live Demo'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                id="modal-github-link"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#0f766e]/60 bg-[#0a0e10] text-[#F5F7F7] font-mono text-xs hover:border-[#2dd4bf] hover:text-[#2dd4bf] transition-all"
              >
                <Github className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Xem Mã Nguồn' : 'Source Code'}</span>
              </a>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-xs font-mono text-[#94A3A3] hover:text-[#F5F7F7] cursor-pointer"
          >
            {lang === 'vi' ? 'Đóng cửa sổ' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
