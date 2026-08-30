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
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-xl overflow-y-auto ${
        isDark ? 'bg-black/85' : 'bg-stone-900/60'
      }`}
      onClick={onClose}
    >
      <div
        id="resume-modal-container"
        className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[2.2rem] border p-6 sm:p-10 transition-all my-auto shadow-2xl ${
          isDark
            ? 'border-white/12 bg-[linear-gradient(180deg,rgba(18,28,32,0.96),rgba(10,16,19,0.98))] text-white shadow-[0_24px_80px_rgba(0,0,0,0.6)]'
            : 'border-stone-200 bg-white text-stone-900 shadow-2xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Controls top bar */}
        <div
          className={`flex items-center justify-between pb-6 border-b mb-6 ${
            isDark ? 'border-white/10' : 'border-stone-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <FileText className={`w-5 h-5 ${isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}`} />
            <span
              className={`font-mono text-xs sm:text-sm font-bold tracking-wider uppercase ${
                isDark ? 'text-[#ffcd7f]' : 'text-amber-800'
              }`}
            >
              CURRICULUM VITAE // {personalInfo.name.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono border transition-all cursor-pointer ${
                isDark
                  ? 'border-white/12 bg-white/[0.05] text-white/80 hover:text-white hover:border-white/25'
                  : 'border-stone-300 bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-900'
              }`}
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'vi' ? 'In CV / PDF' : 'Print / PDF'}</span>
            </button>
            <button
              onClick={onClose}
              className={`p-2 rounded-full border transition-all cursor-pointer ${
                isDark
                  ? 'border-white/12 bg-white/[0.05] text-white/70 hover:text-white hover:border-white/25'
                  : 'border-stone-300 bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200'
              }`}
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Header */}
        <div className="mb-8">
          <h2
            className={`text-3xl font-serif font-bold tracking-tight ${
              isDark ? 'text-white' : 'text-stone-900'
            }`}
          >
            {personalInfo.fullName}
          </h2>
          <p
            className={`text-sm font-mono mt-1 font-semibold ${
              isDark ? 'text-[#2dd4bf]' : 'text-teal-700'
            }`}
          >
            {personalInfo.title[lang]}
          </p>

          <div
            className={`flex flex-wrap gap-4 mt-3 text-xs font-mono ${
              isDark ? 'text-white/60' : 'text-stone-600'
            }`}
          >
            <span className="flex items-center gap-1">
              <Mail className={`w-3.5 h-3.5 ${isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}`} />
              {personalInfo.social.email}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className={`w-3.5 h-3.5 ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}`} />
              {personalInfo.location[lang]}
            </span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="mb-8 space-y-2">
          <h3
            className={`text-xs font-mono uppercase tracking-widest font-bold border-b pb-1.5 ${
              isDark ? 'text-[#ffcd7f] border-white/10' : 'text-amber-800 border-stone-200'
            }`}
          >
            {lang === 'vi' ? '01 // TỔNG QUAN NĂNG LỰC (SUMMARY)' : '01 // EXECUTIVE SUMMARY'}
          </h3>
          <p
            className={`text-xs sm:text-sm leading-relaxed font-sans ${
              isDark ? 'text-white/75' : 'text-stone-700'
            }`}
          >
            {personalInfo.bio[lang]}
          </p>
        </div>

        {/* Skills Matrix */}
        <div className="mb-8 space-y-2">
          <h3
            className={`text-xs font-mono uppercase tracking-widest font-bold border-b pb-1.5 ${
              isDark ? 'text-[#2dd4bf] border-white/10' : 'text-teal-800 border-stone-200'
            }`}
          >
            {lang === 'vi' ? '02 // TECH STACK CHÍNH' : '02 // CORE TECHNOLOGIES'}
          </h3>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {skillsList.map((s, idx) => (
              <span
                key={idx}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                  isDark
                    ? 'bg-white/[0.04] text-white/85 border-white/10'
                    : 'bg-stone-100 text-stone-800 border-stone-200'
                }`}
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>

        {/* Experience Section */}
        <div className="mb-8 space-y-6">
          <h3
            className={`text-xs font-mono uppercase tracking-widest font-bold border-b pb-1.5 ${
              isDark ? 'text-[#ffcd7f] border-white/10' : 'text-amber-800 border-stone-200'
            }`}
          >
            {lang === 'vi' ? '03 // KINH NGHIỆM LÀM VIỆC' : '03 // WORK EXPERIENCE'}
          </h3>
          <div className="space-y-6">
            {experienceTimeline.map((exp) => (
              <div key={exp.id} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-stone-900'}`}>
                    {exp.role[lang]}{' '}
                    <span className={isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}>
                      @ {exp.company}
                    </span>
                  </h4>
                  <span
                    className={`text-xs font-mono shrink-0 font-medium ${
                      isDark ? 'text-[#ffcd7f]' : 'text-amber-800'
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>
                <p className={`text-xs font-sans ${isDark ? 'text-white/70' : 'text-stone-600'}`}>
                  {exp.summary[lang]}
                </p>
                <ul
                  className={`list-disc list-inside text-xs space-y-1 pt-1 font-sans ${
                    isDark ? 'text-white/75' : 'text-stone-700'
                  }`}
                >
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
          <h3
            className={`text-xs font-mono uppercase tracking-widest font-bold border-b pb-1.5 ${
              isDark ? 'text-[#2dd4bf] border-white/10' : 'text-teal-800 border-stone-200'
            }`}
          >
            {lang === 'vi' ? '04 // HỌC VẤN & BẰNG CẤP' : '04 // EDUCATION & CERTS'}
          </h3>
          <div className={`text-xs space-y-1 font-sans ${isDark ? 'text-white/70' : 'text-stone-700'}`}>
            <div className={`font-bold ${isDark ? 'text-white' : 'text-stone-900'}`}>
              Cử nhân Kỹ thuật Phần mềm (B.S. in Software Engineering) · Đại học Bách Khoa
            </div>
            <div>AWS Certified Solutions Architect Professional · Google Cloud Professional Cloud Architect</div>
          </div>
        </div>
      </div>
    </div>
  );
};
