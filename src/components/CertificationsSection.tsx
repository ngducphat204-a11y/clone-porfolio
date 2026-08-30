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
    <section
      id="certifications"
      className={`py-24 relative border-t overflow-hidden ${
        isDark ? 'border-white/8' : 'border-stone-200 bg-stone-50/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div
            className={`flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-2 font-semibold ${
              isDark ? 'text-[#f0c06b]' : 'text-amber-700'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? '// CHỨNG CHỈ QUỐC TẾ · CREDENTIALS' : '// VERIFIED CERTIFICATIONS'}</span>
          </div>
          <h2
            id="certifications-title"
            className={`text-3xl sm:text-4xl font-serif tracking-tight ${
              isDark ? 'text-white' : 'text-stone-900'
            }`}
          >
            {lang === 'vi' ? (
              <>
                Chứng Chỉ Chuyên Môn &{' '}
                <span className={isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}>
                  Thành Tựu
                </span>
              </>
            ) : (
              <>
                Professional Certifications &{' '}
                <span className={isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}>
                  Credentials
                </span>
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
              className={`p-6 rounded-[1.8rem] border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 ${
                isDark
                  ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.75),rgba(10,16,19,0.85))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl hover:border-amber-400/40 hover:shadow-[0_0_25px_rgba(240,192,107,0.15)] text-white'
                  : 'border-stone-200/80 bg-white/95 shadow-[0_12px_36px_rgba(0,0,0,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-amber-400/60 hover:shadow-[0_16px_40px_rgba(217,119,6,0.1)] text-stone-900'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-2xl border flex items-center justify-center group-hover:scale-105 transition-transform ${
                      isDark
                        ? 'bg-amber-400/10 border-amber-400/30 text-[#f0c06b]'
                        : 'bg-amber-100 border-amber-300 text-amber-800'
                    }`}
                  >
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-[10px] font-mono px-2.5 py-1 rounded-full border ${
                      isDark
                        ? 'text-white/60 bg-white/[0.05] border-white/10'
                        : 'text-stone-700 bg-stone-100 border-stone-200'
                    }`}
                  >
                    {cert.date}
                  </span>
                </div>

                <h3
                  className={`text-sm font-semibold tracking-tight leading-snug transition-colors font-sans ${
                    isDark ? 'text-white group-hover:text-[#ffcd7f]' : 'text-stone-900 group-hover:text-amber-700'
                  }`}
                >
                  {cert.title}
                </h3>
                <p className={`text-xs font-mono mt-1.5 ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
                  {cert.issuer}
                </p>
              </div>

              <div
                className={`mt-5 pt-3.5 border-t flex items-center justify-between text-[11px] font-mono ${
                  isDark ? 'border-white/8' : 'border-stone-100'
                }`}
              >
                <span className={`truncate max-w-[120px] ${isDark ? 'text-white/40' : 'text-stone-400'}`}>
                  ID: {cert.credentialId}
                </span>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-1 font-semibold transition-colors ${
                      isDark
                        ? 'text-[#2dd4bf] hover:text-[#ffcd7f]'
                        : 'text-teal-700 hover:text-amber-800'
                    }`}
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
