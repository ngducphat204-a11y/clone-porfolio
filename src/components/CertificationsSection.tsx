import React from 'react';
import { certificationsList } from '../data/portfolioData';
import { Language, Theme } from '../types';
import {
  Award,
  CheckCircle,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

interface CertificationsSectionProps {
  lang: Language;
  theme: Theme;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  lang,
  theme,
}) => {
  const isDark = theme === 'dark';

  return (
    <section id="certifications" className="py-20 relative border-t border-[#0f766e]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 font-mono text-xs text-[#2dd4bf] uppercase tracking-widest mb-2 font-semibold">
            <Award className="w-4 h-4 text-[#2dd4bf]" />
            <span>{lang === 'vi' ? '// CHỨNG CHỈ QUỐC TẾ' : '// VERIFIED CERTIFICATIONS'}</span>
          </div>
          <h2
            id="certifications-title"
            className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
            }`}
          >
            {lang === 'vi' ? (
              <>
                Chứng Chỉ Chuyên Môn & <span className="text-[#2dd4bf]">Thành Tựu</span>
              </>
            ) : (
              <>
                Professional Certifications & <span className="text-[#2dd4bf]">Credentials</span>
              </>
            )}
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {certificationsList.map((cert) => (
            <div
              key={cert.id}
              id={`cert-card-${cert.id}`}
              className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 ${
                isDark
                  ? 'bg-[#0d1315] border-[#0f766e]/30 hover:border-[#2dd4bf] hover:shadow-[0_0_20px_rgba(15,118,110,0.25)]'
                  : 'bg-white border-slate-200 hover:border-teal-400 hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0f766e]/20 border border-[#0f766e]/40 flex items-center justify-center text-[#2dd4bf] group-hover:scale-105 transition-transform">
                    <ShieldCheck className="w-5 h-5 text-[#2dd4bf]" />
                  </div>
                  <span className="text-xs font-mono text-[#94A3A3] px-2 py-0.5 rounded bg-[#0a0e10] border border-[#0f766e]/20">
                    {cert.date}
                  </span>
                </div>

                <h3
                  className={`text-sm font-bold tracking-tight leading-snug group-hover:text-[#2dd4bf] transition-colors ${
                    isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
                  }`}
                >
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-[#94A3A3] mt-1.5">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#0f766e]/15 flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#94A3A3] truncate max-w-[120px]">
                  ID: {cert.credentialId}
                </span>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[#2dd4bf] hover:underline"
                  >
                    <span>{lang === 'vi' ? 'Xác thực' : 'Verify'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
