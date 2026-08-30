import React from 'react';
import { ArticleItem, Language, Theme } from '../types';
import { BookOpen, Calendar, Clock, Sparkles, Tag, X } from 'lucide-react';

interface ArticleModalProps {
  article: ArticleItem | null;
  onClose: () => void;
  lang: Language;
  theme: Theme;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  lang,
  theme,
}) => {
  if (!article) return null;

  const isDark = theme === 'dark';

  return (
    <div
      id="article-detail-modal"
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-xl overflow-y-auto ${
        isDark ? 'bg-black/85' : 'bg-stone-900/60'
      }`}
      onClick={onClose}
    >
      <div
        id="article-modal-card"
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2.2rem] border p-6 sm:p-9 transition-all my-auto shadow-2xl ${
          isDark
            ? 'border-white/12 bg-[linear-gradient(180deg,rgba(18,28,32,0.95),rgba(10,16,19,0.98))] shadow-[0_24px_80px_rgba(0,0,0,0.6)] text-white'
            : 'border-stone-200 bg-white text-stone-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="close-article-modal"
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

        <div className={`flex items-center gap-3 mb-4 text-xs font-mono ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
          <span className={`flex items-center gap-1 font-semibold ${isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}`}>
            <Calendar className="w-3.5 h-3.5" />
            {article.date}
          </span>
          <span>•</span>
          <span className={`flex items-center gap-1 font-semibold ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}`}>
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
        </div>

        <h3 className={`text-2xl sm:text-3xl font-serif font-bold tracking-tight mb-4 ${isDark ? 'text-white' : 'text-stone-900'}`}>
          {article.title[lang]}
        </h3>

        <div className="flex flex-wrap gap-2 mb-6">
          {article.tags.map((tag, idx) => (
            <span
              key={idx}
              className={`px-3 py-1 rounded-full text-xs font-mono border ${
                isDark
                  ? 'bg-white/[0.04] text-[#2dd4bf] border-teal-400/30'
                  : 'bg-teal-50 text-teal-800 border-teal-200 font-medium'
              }`}
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className={`space-y-4 text-sm sm:text-base leading-relaxed font-sans ${isDark ? 'text-white/75' : 'text-stone-700'}`}>
          <p
            className={`font-serif italic border-l-2 pl-4 py-1 text-base sm:text-lg ${
              isDark ? 'text-white border-[#f0c06b]' : 'text-stone-900 border-amber-500'
            }`}
          >
            {article.summary[lang]}
          </p>

          <p>{article.contentSnippet[lang]}</p>

          <div
            className={`p-5 rounded-[1.4rem] border font-mono text-xs space-y-2.5 ${
              isDark ? 'bg-black/50 border-white/10 text-white/90' : 'bg-stone-900 border-stone-800 text-stone-100 shadow-md'
            }`}
          >
            <div className="text-[#ffcd7f] font-semibold">// Production Architecture Key Principle</div>
            <div className="text-white/80 space-y-1">
              <div>1. Asynchronous non-blocking message broker via Kafka / Redis Streams.</div>
              <div>2. Strict transactional idempotency and database row-level locking.</div>
              <div>3. Automated circuit breakers with graceful fallback states.</div>
            </div>
          </div>

          <p>
            {lang === 'vi'
              ? 'Để tìm hiểu thêm về bài toán triển khai cụ thể hoặc thảo luận sâu hơn về kiến trúc kỹ thuật này, bạn có thể kết nối với tôi qua LinkedIn hoặc Email.'
              : 'For in-depth architectural consultations or technical deep-dives into these production setups, feel free to reach out directly via LinkedIn or Email.'}
          </p>
        </div>

        <div className={`mt-8 pt-5 border-t flex justify-end ${isDark ? 'border-white/8' : 'border-stone-200'}`}>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[linear-gradient(180deg,#1c2428,#0f1619)] text-white font-mono text-xs uppercase tracking-wider hover:border-[#f0c06b]/60 transition-all cursor-pointer shadow-md"
          >
            {lang === 'vi' ? 'Đóng bài viết' : 'Close Article'}
          </button>
        </div>
      </div>
    </div>
  );
};
