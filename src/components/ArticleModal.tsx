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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="article-modal-card"
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 transition-all my-auto shadow-2xl ${
          isDark
            ? 'bg-[#0d1315] border-[#0f766e]/60 text-[#F5F7F7] shadow-[0_0_40px_rgba(15,118,110,0.3)]'
            : 'bg-white border-slate-200 text-slate-900 shadow-xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="close-article-modal"
          onClick={onClose}
          className={`absolute top-5 right-5 p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
            isDark
              ? 'border-[#0f766e]/40 bg-[#0a0e10] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf]'
              : 'border-slate-200 bg-slate-100 text-slate-600 hover:text-teal-700'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4 text-xs font-mono text-[#94A3A3]">
          <span className="flex items-center gap-1 text-[#2dd4bf]">
            <Calendar className="w-3.5 h-3.5" />
            {article.date}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
          {article.title[lang]}
        </h3>

        <div className="flex flex-wrap gap-2 mb-6">
          {article.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#0f766e]/20 text-[#2dd4bf] border border-[#0f766e]/40"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="prose prose-invert max-w-none space-y-4 text-sm sm:text-base leading-relaxed text-[#94A3A3]">
          <p className="font-medium text-[#F5F7F7] italic border-l-2 border-[#2dd4bf] pl-4 py-1">
            {article.summary[lang]}
          </p>

          <p>{article.contentSnippet[lang]}</p>

          <div className="p-4 rounded-xl bg-[#0a0e10] border border-[#0f766e]/30 font-mono text-xs text-[#2dd4bf] space-y-2">
            <div>// Production Architecture Key Principle</div>
            <div className="text-[#94A3A3]">
              1. Asynchronous non-blocking message broker via Kafka / Redis Streams.
              <br />
              2. Strict transactional idempotency and database row-level locking.
              <br />
              3. Automated circuit breakers with graceful fallback states.
            </div>
          </div>

          <p>
            {lang === 'vi'
              ? 'Để tìm hiểu thêm về bài toán triển khai cụ thể hoặc thảo luận sâu hơn về kiến trúc kỹ thuật này, bạn có thể kết nối với tôi qua LinkedIn hoặc Email.'
              : 'For in-depth architectural consultations or technical deep-dives into these production setups, feel free to reach out directly via LinkedIn or Email.'}
          </p>
        </div>

        <div className="mt-8 pt-4 border-t border-[#0f766e]/30 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#2dd4bf] text-[#0a0e10] font-mono text-xs font-bold hover:bg-[#14e8b8] cursor-pointer"
          >
            {lang === 'vi' ? 'Đóng bài viết' : 'Close Article'}
          </button>
        </div>
      </div>
    </div>
  );
};
