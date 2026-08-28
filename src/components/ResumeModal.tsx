import React from 'react';
import { experienceTimeline, personalInfo, skillsList } from '../data/portfolioData';
import { Language, Theme } from '../types';
import {
  Award,
  Briefcase,
  Cpu,
  Download,
  FileText,
  Mail,
  MapPin,
  Printer,
  Sparkles,
  X,
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  theme: Theme;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  lang,
  theme,
}) => {
  if (!isOpen) return null;

  const isDark = theme === 'dark';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="resume-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="resume-modal-container"
        className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border p-6 sm:p-10 transition-all my-auto shadow-2xl ${
          isDark
            ? 'bg-[#0d1315] border-[#0f766e]/60 text-[#F5F7F7] shadow-[0_0_40px_rgba(15,118,110,0.3)]'
            : 'bg-white border-slate-200 text-slate-900 shadow-xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Controls top bar */}
        <div className="flex items-center justify-between pb-6 border-b border-[#0f766e]/30 mb-6">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#2dd4bf]" />
            <span className="font-mono text-sm font-bold text-[#2dd4bf]">
              CURRICULUM VITAE // {personalInfo.name.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                isDark
                  ? 'border-[#0f766e]/40 bg-[#0a0e10] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf]'
                  : 'border-slate-300 text-slate-700 hover:text-teal-700'
              }`}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'vi' ? 'In CV / PDF' : 'Print / PDF'}</span>
            </button>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isDark
                  ? 'border-[#0f766e]/40 bg-[#0a0e10] text-[#94A3A3] hover:text-[#2dd4bf]'
                  : 'border-slate-300 text-slate-600 hover:text-teal-700'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight">
            {personalInfo.fullName}
          </h2>
          <p className="text-sm font-mono text-[#2dd4bf] mt-1 font-semibold">
            {personalInfo.title[lang]}
          </p>

          <div className="flex flex-wrap gap-4 mt-3 text-xs font-mono text-[#94A3A3]">
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-[#2dd4bf]" />
              {personalInfo.social.email}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#2dd4bf]" />
              {personalInfo.location[lang]}
            </span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="mb-8 space-y-2">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#2dd4bf] font-bold border-b border-[#0f766e]/30 pb-1">
            {lang === 'vi' ? '01 // TỔNG QUAN NĂNG LỰC (SUMMARY)' : '01 // EXECUTIVE SUMMARY'}
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-[#94A3A3]">
            {personalInfo.bio[lang]}
          </p>
        </div>

        {/* Skills Matrix */}
        <div className="mb-8 space-y-2">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#2dd4bf] font-bold border-b border-[#0f766e]/30 pb-1">
            {lang === 'vi' ? '02 // TECH STACK CHÍNH' : '02 // CORE TECHNOLOGIES'}
          </h3>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {skillsList.map((s, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#0f766e]/20 text-[#2dd4bf] border border-[#0f766e]/40"
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>

        {/* Experience Section */}
        <div className="mb-8 space-y-6">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#2dd4bf] font-bold border-b border-[#0f766e]/30 pb-1">
            {lang === 'vi' ? '03 // KINH NGHIỆM LÀM VIỆC' : '03 // WORK EXPERIENCE'}
          </h3>
          <div className="space-y-6">
            {experienceTimeline.map((exp) => (
              <div key={exp.id} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-sm font-bold text-[#F5F7F7]">
                    {exp.role[lang]} <span className="text-[#2dd4bf]">@ {exp.company}</span>
                  </h4>
                  <span className="text-xs font-mono text-[#2dd4bf] shrink-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-[#94A3A3]">{exp.summary[lang]}</p>
                <ul className="list-disc list-inside text-xs text-[#94A3A3] space-y-1 pt-1">
                  {exp.achievements[lang].map((ach, aIdx) => (
                    <li key={aIdx}>{ach}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certs */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono uppercase tracking-widest text-[#2dd4bf] font-bold border-b border-[#0f766e]/30 pb-1">
            {lang === 'vi' ? '04 // HỌC VẤN & BẰNG CẤP' : '04 // EDUCATION & CERTS'}
          </h3>
          <div className="text-xs text-[#94A3A3] space-y-1">
            <div className="font-bold text-[#F5F7F7]">
              Cử nhân Kỹ thuật Phần mềm (B.S. in Software Engineering) · Đại học Bách Khoa
            </div>
            <div>AWS Certified Solutions Architect Professional · Google Cloud Professional Cloud Architect</div>
          </div>
        </div>
      </div>
    </div>
  );
};
