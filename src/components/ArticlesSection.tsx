import React, { useState } from 'react';
import { articlesList } from '../data/portfolioData';
import { ArticleItem, Language, Theme } from '../types';
import { ArticleModal } from './ArticleModal';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  FileText,
  Sparkles,
} from 'lucide-react';

interface ArticlesSectionProps {
  lang: Language;
  theme: Theme;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({
  lang,
  theme,
}) => {
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  const isDark = theme === 'dark';

  return (
    <section id="articles" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 font-mono text-xs text-[#2dd4bf] uppercase tracking-widest mb-2 font-semibold">
            <FileText className="w-4 h-4 text-[#2dd4bf]" />
            <span>{lang === 'vi' ? '// CHIA SẺ KỸ THUẬT' : '// TECHNICAL INSIGHTS'}</span>
          </div>
          <h2
            id="articles-title"
            className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
            }`}
          >
            {lang === 'vi' ? (
              <>
                Bài Viết & <span className="text-[#2dd4bf]">Kinh Nghiệm Kiến Trúc</span>
              </>
            ) : (
              <>
                Articles & <span className="text-[#2dd4bf]">Architectural Deep Dives</span>
              </>
            )}
          </h2>
          <p
            className={`mt-2 text-sm sm:text-base max-w-2xl ${
              isDark ? 'text-[#94A3A3]' : 'text-slate-600'
            }`}
          >
            {lang === 'vi'
              ? 'Tổng hợp các bài phân tích chuyên sâu về tối ưu hóa hệ thống, Multi-Agent AI và xử lý dữ liệu quy mô lớn.'
              : 'Technical deep-dives on system performance tuning, Multi-Agent AI orchestrations, and scalable architectures.'}
          </p>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {articlesList.map((art) => (
            <div
              key={art.id}
              id={`article-card-${art.id}`}
              onClick={() => setSelectedArticle(art)}
              className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1 ${
                isDark
                  ? 'bg-[#0d1315] border-[#0f766e]/30 hover:border-[#2dd4bf] hover:shadow-[0_0_25px_rgba(15,118,110,0.25)]'
                  : 'bg-white border-slate-200 hover:border-teal-400 hover:shadow-lg'
              }`}
            >
              <div>
                {/* Meta info: Date & Read Time */}
                <div className="flex items-center justify-between text-xs font-mono text-[#94A3A3] mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#2dd4bf]" />
                    {art.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#2dd4bf]" />
                    {art.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className={`text-base sm:text-lg font-bold tracking-tight line-clamp-2 group-hover:text-[#2dd4bf] transition-colors ${
                    isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
                  }`}
                >
                  {art.title[lang]}
                </h3>

                {/* Summary */}
                <p
                  className={`mt-2 text-xs sm:text-sm leading-relaxed line-clamp-3 ${
                    isDark ? 'text-[#94A3A3]' : 'text-slate-600'
                  }`}
                >
                  {art.summary[lang]}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#0f766e]/20">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {art.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0f766e]/20 text-[#2dd4bf] border border-[#0f766e]/30"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Read Action */}
                <div className="flex items-center justify-between text-xs font-mono text-[#2dd4bf] font-semibold">
                  <span>{lang === 'vi' ? 'Đọc bài viết' : 'Read Article'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        lang={lang}
        theme={theme}
      />
    </section>
  );
};
