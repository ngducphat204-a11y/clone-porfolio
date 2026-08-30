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
    <section id="articles" className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div
            className={`flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-2 font-semibold ${
              isDark ? 'text-[#f0c06b]' : 'text-amber-700'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? '// CHIA SẺ KỸ THUẬT · ARTICLES' : '// TECHNICAL INSIGHTS'}</span>
          </div>
          <h2
            id="articles-title"
            className={`text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight ${
              isDark ? 'text-white' : 'text-stone-900'
            }`}
          >
            {lang === 'vi' ? (
              <>
                Bài Viết &{' '}
                <span className={isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}>
                  Kinh Nghiệm Kiến Trúc
                </span>
              </>
            ) : (
              <>
                Articles &{' '}
                <span className={isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}>
                  Architectural Deep Dives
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
              className={`p-6 sm:p-7 rounded-[2rem] border transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1.5 ${
                isDark
                  ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.8),rgba(10,16,19,0.9))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl hover:border-amber-400/40 hover:shadow-[0_0_30px_rgba(240,192,107,0.15)] text-white'
                  : 'border-stone-200/80 bg-white/95 shadow-[0_12px_36px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-amber-400/60 hover:shadow-[0_16px_40px_rgba(217,119,6,0.1)] text-stone-900'
              }`}
            >
              <div>
                {/* Meta info: Date & Read Time */}
                <div
                  className={`flex items-center justify-between text-xs font-mono mb-3.5 ${
                    isDark ? 'text-white/50' : 'text-stone-500'
                  }`}
                >
                  <span className="flex items-center gap-1 font-semibold">
                    <Calendar className={`w-3 h-3 ${isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}`} />
                    {art.date}
                  </span>
                  <span className="flex items-center gap-1 font-semibold">
                    <Clock className={`w-3 h-3 ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}`} />
                    {art.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className={`text-lg sm:text-xl font-serif font-bold tracking-tight transition-colors line-clamp-2 ${
                    isDark ? 'text-white group-hover:text-[#ffcd7f]' : 'text-stone-900 group-hover:text-amber-700'
                  }`}
                >
                  {art.title[lang]}
                </h3>

                {/* Summary */}
                <p
                  className={`mt-3 text-xs sm:text-sm leading-relaxed line-clamp-3 font-sans ${
                    isDark ? 'text-white/70' : 'text-stone-600'
                  }`}
                >
                  {art.summary[lang]}
                </p>
              </div>

              <div className={`mt-6 pt-4 border-t ${isDark ? 'border-white/8' : 'border-stone-100'}`}>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {art.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${
                        isDark
                          ? 'bg-white/[0.04] text-white/75 border-white/8'
                          : 'bg-stone-100 text-stone-700 border-stone-200'
                      }`}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Read Action */}
                <div
                  className={`flex items-center justify-between text-xs font-mono font-semibold ${
                    isDark ? 'text-[#ffcd7f]' : 'text-amber-700'
                  }`}
                >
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
