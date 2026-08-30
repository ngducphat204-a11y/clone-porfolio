import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Language, Theme } from '../types';
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Send,
  Sparkles,
  Terminal,
} from 'lucide-react';

interface ContactSectionProps {
  lang: Language;
  theme: Theme;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang, theme }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Project Consultation',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const isDark = theme === 'dark';

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.social.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setFormSubmitted(true);
    }, 800);
  };

  const templates = [
    {
      label: { vi: '💼 Tuyển dụng / Full-time', en: '💼 Full-time Role' },
      message:
        lang === 'vi'
          ? 'Chào Phát, bên mình đang tìm kiếm Senior Software Engineer cho dự án...'
          : 'Hi Phat, we are looking for a Senior Software Engineer for our team...',
    },
    {
      label: { vi: '🚀 Dự án Freelance / MVP', en: '🚀 Freelance / MVP Build' },
      message:
        lang === 'vi'
          ? 'Chào Phát, tôi cần tư vấn và phát triển một nền tảng SaaS/AI với các yêu cầu...'
          : 'Hi Phat, I would like to consult on developing an AI/SaaS platform...',
    },
    {
      label: { vi: '⚡ Tư vấn Kiến trúc Hệ thống', en: '⚡ Architecture Consulting' },
      message:
        lang === 'vi'
          ? 'Chào Phát, chúng tôi cần tư vấn tối ưu hóa cơ sở dữ liệu và hạ tầng Cloud Kubernetes...'
          : 'Hi Phat, we need technical advice on database optimization and cloud scalability...',
    },
  ];

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background Glow */}
      <div
        className="absolute bottom-0 left-1/4 w-[34rem] h-[34rem] rounded-full pointer-events-none blur-[180px] opacity-15"
        style={{
          background: isDark
            ? 'radial-gradient(circle, #f0c06b 0%, #0f766e 70%, transparent 85%)'
            : 'radial-gradient(circle, #d97706 0%, #0d9488 70%, transparent 85%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <div
            className={`inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-2 font-semibold px-4 py-1.5 rounded-full border ${
              isDark
                ? 'bg-white/[0.05] border-white/10 text-[#f0c06b]'
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{lang === 'vi' ? '// KẾT NỐI TRỰC TIẾP · COLLABORATE' : '// GET IN TOUCH'}</span>
          </div>
          <h2
            id="contact-title"
            className={`text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight ${
              isDark ? 'text-white' : 'text-stone-900'
            }`}
          >
            {lang === 'vi' ? (
              <>
                Sẵn Sàng Cho Những{' '}
                <span className={isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}>
                  Dự Án Đột Phá
                </span>
              </>
            ) : (
              <>
                Let’s Build Something{' '}
                <span className={isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}>
                  Extraordinary
                </span>
              </>
            )}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed font-sans ${
              isDark ? 'text-white/70' : 'text-stone-600'
            }`}
          >
            {lang === 'vi'
              ? 'Dù là dự án hợp tác mới, tư vấn kiến trúc công nghệ hay cơ hội nghề nghiệp, hãy để lại lời nhắn để bắt đầu thảo luận.'
              : 'Whether you have a new project, architecture consulting request, or a role opening, feel free to reach out.'}
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {/* Direct Email Card with One-Click Copy */}
            <div
              id="contact-card-email"
              className={`p-7 rounded-[2rem] border transition-all duration-300 ${
                isDark
                  ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.8),rgba(10,16,19,0.9))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl hover:border-amber-400/40 hover:shadow-[0_0_30px_rgba(240,192,107,0.15)] text-white'
                  : 'border-stone-200/80 bg-white/95 shadow-[0_12px_36px_rgba(0,0,0,0.04)] hover:border-amber-400/60 hover:shadow-[0_16px_40px_rgba(217,119,6,0.1)] text-stone-900'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${
                    isDark
                      ? 'bg-amber-400/10 border-amber-400/30 text-[#f0c06b]'
                      : 'bg-amber-100 border-amber-300 text-amber-800'
                  }`}
                >
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  id="copy-email-btn"
                  onClick={copyEmail}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono border transition-all cursor-pointer ${
                    isDark
                      ? 'border-white/10 bg-white/[0.05] text-white/80 hover:text-white hover:border-white/20'
                      : 'border-stone-200 bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className={`w-3.5 h-3.5 ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}`} />
                      <span className={`font-bold ${isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}`}>
                        {lang === 'vi' ? 'Đã sao chép!' : 'Copied!'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className={`w-3.5 h-3.5 ${isDark ? 'text-[#ffcd7f]' : 'text-amber-700'}`} />
                      <span>{lang === 'vi' ? 'Sao chép' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className={`text-xs font-mono uppercase tracking-wider ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
                {lang === 'vi' ? 'Hộp thư điện tử' : 'Email Address'}
              </div>
              <a
                href={`mailto:${personalInfo.social.email}`}
                className={`text-base sm:text-lg font-mono font-bold tracking-tight break-all mt-1 block transition-colors ${
                  isDark ? 'text-white hover:text-[#ffcd7f]' : 'text-stone-900 hover:text-amber-700'
                }`}
              >
                {personalInfo.social.email}
              </a>
            </div>

            {/* LinkedIn Card */}
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noreferrer"
              id="contact-card-linkedin"
              className={`p-6 rounded-[2rem] border transition-all duration-300 flex items-center justify-between group ${
                isDark
                  ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.8),rgba(10,16,19,0.9))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl hover:border-teal-400/40 hover:shadow-[0_0_30px_rgba(45,212,191,0.15)] text-white'
                  : 'border-stone-200/80 bg-white/95 shadow-[0_12px_36px_rgba(0,0,0,0.04)] hover:border-teal-400 hover:shadow-[0_16px_40px_rgba(13,148,136,0.1)] text-stone-900'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${
                    isDark
                      ? 'bg-teal-400/10 border-teal-400/30 text-[#2dd4bf]'
                      : 'bg-teal-100 border-teal-300 text-teal-800'
                  }`}
                >
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div
                    className={`text-sm font-bold transition-colors ${
                      isDark ? 'text-white group-hover:text-[#2dd4bf]' : 'text-stone-900 group-hover:text-teal-700'
                    }`}
                  >
                    LinkedIn Profile
                  </div>
                  <div className={`text-xs font-mono ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
                    {lang === 'vi' ? 'Kết nối mạng lưới chuyên gia' : 'Professional network'}
                  </div>
                </div>
              </div>
              <ExternalLink
                className={`w-4 h-4 group-hover:translate-x-0.5 transition-all ${
                  isDark ? 'text-white/40 group-hover:text-[#2dd4bf]' : 'text-stone-400 group-hover:text-teal-700'
                }`}
              />
            </a>

            {/* GitHub Card */}
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noreferrer"
              id="contact-card-github"
              className={`p-6 rounded-[2rem] border transition-all duration-300 flex items-center justify-between group ${
                isDark
                  ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.8),rgba(10,16,19,0.9))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl hover:border-amber-400/40 hover:shadow-[0_0_30px_rgba(240,192,107,0.15)] text-white'
                  : 'border-stone-200/80 bg-white/95 shadow-[0_12px_36px_rgba(0,0,0,0.04)] hover:border-amber-400 hover:shadow-[0_16px_40px_rgba(217,119,6,0.1)] text-stone-900'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${
                    isDark
                      ? 'bg-amber-400/10 border-amber-400/30 text-[#f0c06b]'
                      : 'bg-amber-100 border-amber-300 text-amber-800'
                  }`}
                >
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div
                    className={`text-sm font-bold transition-colors ${
                      isDark ? 'text-white group-hover:text-[#ffcd7f]' : 'text-stone-900 group-hover:text-amber-700'
                    }`}
                  >
                    GitHub Repositories
                  </div>
                  <div className={`text-xs font-mono ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
                    {lang === 'vi' ? 'Khám phá mã nguồn & đóng góp' : 'Open-source contributions'}
                  </div>
                </div>
              </div>
              <ExternalLink
                className={`w-4 h-4 group-hover:translate-x-0.5 transition-all ${
                  isDark ? 'text-white/40 group-hover:text-[#ffcd7f]' : 'text-stone-400 group-hover:text-amber-700'
                }`}
              />
            </a>

            {/* Location & Status Card */}
            <div
              className={`p-6 rounded-[2rem] border ${
                isDark
                  ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.7),rgba(10,16,19,0.85))] backdrop-blur-xl text-white'
                  : 'border-stone-200 bg-stone-100 text-stone-900'
              }`}
            >
              <div
                className={`text-[10px] font-mono font-semibold uppercase tracking-[0.25em] mb-1.5 ${
                  isDark ? 'text-[#f0c06b]' : 'text-amber-800'
                }`}
              >
                {lang === 'vi' ? 'ĐỊA ĐIỂM & THỜI GIAN LÀM VIỆC' : 'LOCATION & TIMEZONE'}
              </div>
              <div className={`text-xs font-mono ${isDark ? 'text-white/80' : 'text-stone-800'}`}>
                {personalInfo.location[lang]}
              </div>
              <div
                className={`text-xs font-mono mt-2.5 flex items-center gap-2 font-medium ${
                  isDark ? 'text-[#2dd4bf]' : 'text-teal-800'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#2dd4bf] animate-ping" />
                <span>UTC+7 (Hanoi Time) · Flexible for US/EU overlaps</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div
              id="contact-form-container"
              className={`p-7 sm:p-9 rounded-[2.2rem] border ${
                isDark
                  ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.85),rgba(10,16,19,0.92))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl text-white'
                  : 'border-stone-200/80 bg-white/95 shadow-[0_12px_36px_rgba(0,0,0,0.04)] text-stone-900'
              }`}
            >
              {formSubmitted ? (
                <div className="py-14 flex flex-col items-center text-center space-y-4 animate-fadeIn">
                  <div
                    className={`w-16 h-16 rounded-full border flex items-center justify-center ${
                      isDark
                        ? 'bg-amber-400/10 border-[#f0c06b] text-[#f0c06b] shadow-[0_0_25px_rgba(240,192,107,0.3)]'
                        : 'bg-amber-100 border-amber-400 text-amber-800 shadow-md'
                    }`}
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className={`text-2xl font-serif font-bold ${isDark ? 'text-white' : 'text-stone-900'}`}>
                    {lang === 'vi' ? 'Đã Gửi Lời Nhắn Thành Công!' : 'Message Sent Successfully!'}
                  </h3>
                  <p className={`text-sm max-w-md font-sans ${isDark ? 'text-white/70' : 'text-stone-600'}`}>
                    {lang === 'vi'
                      ? 'Cảm ơn bạn đã liên hệ. Tôi sẽ xem xét và phản hồi qua email trong vòng 24 giờ làm việc.'
                      : 'Thank you for reaching out. I will review your message and respond within 24 business hours.'}
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', subject: 'Project Consultation', message: '' });
                    }}
                    className={`mt-4 px-6 py-2.5 rounded-full border font-mono text-xs uppercase tracking-wider cursor-pointer ${
                      isDark
                        ? 'bg-white/[0.06] border-white/15 text-[#ffcd7f] hover:bg-white/[0.12]'
                        : 'bg-stone-100 border-stone-300 text-stone-800 hover:bg-stone-200'
                    }`}
                  >
                    {lang === 'vi' ? 'Gửi tin nhắn khác' : 'Send Another Message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <span className={`text-[11px] font-mono block mb-2 uppercase tracking-wider ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
                      {lang === 'vi' ? 'MẪU TIN NHẮN NHANH:' : 'QUICK TEMPLATES:'}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {templates.map((tpl, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setFormData({ ...formData, message: tpl.message })}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-mono border transition-all cursor-pointer ${
                            isDark
                              ? 'border-white/10 bg-white/[0.04] text-white/75 hover:text-white hover:border-white/20'
                              : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                          }`}
                        >
                          {tpl.label[lang]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {/* Name input */}
                    <div>
                      <label
                        htmlFor="sender-name"
                        className={`block text-xs font-mono mb-1.5 ${isDark ? 'text-white/60' : 'text-stone-700 font-semibold'}`}
                      >
                        {lang === 'vi' ? 'Họ và tên *' : 'Your Name *'}
                      </label>
                      <input
                        type="text"
                        id="sender-name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={lang === 'vi' ? 'VD: Alex Morgan' : 'e.g. Alex Morgan'}
                        className={`w-full px-4 py-3 rounded-xl text-xs font-mono border focus:outline-none transition-all ${
                          isDark
                            ? 'border-white/10 bg-[#080d10] text-white placeholder-white/30 focus:border-amber-400/60'
                            : 'border-stone-300 bg-stone-50 text-stone-900 placeholder-stone-400 focus:bg-white focus:border-amber-500 shadow-xs'
                        }`}
                      />
                    </div>

                    {/* Email input */}
                    <div>
                      <label
                        htmlFor="sender-email"
                        className={`block text-xs font-mono mb-1.5 ${isDark ? 'text-white/60' : 'text-stone-700 font-semibold'}`}
                      >
                        {lang === 'vi' ? 'Địa chỉ Email *' : 'Email Address *'}
                      </label>
                      <input
                        type="email"
                        id="sender-email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={lang === 'vi' ? 'name@company.com' : 'name@company.com'}
                        className={`w-full px-4 py-3 rounded-xl text-xs font-mono border focus:outline-none transition-all ${
                          isDark
                            ? 'border-white/10 bg-[#080d10] text-white placeholder-white/30 focus:border-amber-400/60'
                            : 'border-stone-300 bg-stone-50 text-stone-900 placeholder-stone-400 focus:bg-white focus:border-amber-500 shadow-xs'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Subject input */}
                  <div>
                    <label
                      htmlFor="sender-subject"
                      className={`block text-xs font-mono mb-1.5 ${isDark ? 'text-white/60' : 'text-stone-700 font-semibold'}`}
                    >
                      {lang === 'vi' ? 'Chủ đề trao đổi' : 'Subject'}
                    </label>
                    <input
                      type="text"
                      id="sender-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder={lang === 'vi' ? 'Chủ đề dự án...' : 'Project Subject...'}
                      className={`w-full px-4 py-3 rounded-xl text-xs font-mono border focus:outline-none transition-all ${
                        isDark
                          ? 'border-white/10 bg-[#080d10] text-white placeholder-white/30 focus:border-amber-400/60'
                          : 'border-stone-300 bg-stone-50 text-stone-900 placeholder-stone-400 focus:bg-white focus:border-amber-500 shadow-xs'
                      }`}
                    />
                  </div>

                  {/* Message input */}
                  <div>
                    <label
                      htmlFor="sender-message"
                      className={`block text-xs font-mono mb-1.5 ${isDark ? 'text-white/60' : 'text-stone-700 font-semibold'}`}
                    >
                      {lang === 'vi' ? 'Nội dung tin nhắn *' : 'Message *'}
                    </label>
                    <textarea
                      id="sender-message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={lang === 'vi' ? 'Mô tả tóm tắt mục tiêu dự án, tech stack mong muốn...' : 'Describe your project scope, timeline, and requirements...'}
                      className={`w-full px-4 py-3 rounded-xl text-xs font-mono border focus:outline-none transition-all resize-none ${
                        isDark
                          ? 'border-white/10 bg-[#080d10] text-white placeholder-white/30 focus:border-amber-400/60'
                          : 'border-stone-300 bg-stone-50 text-stone-900 placeholder-stone-400 focus:bg-white focus:border-amber-500 shadow-xs'
                      }`}
                    />
                  </div>

                  {/* Submit CTA Button */}
                  <button
                    type="submit"
                    id="submit-contact-form"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-full border border-white/15 bg-[linear-gradient(180deg,#1c2428,#0f1619)] text-white font-mono text-xs uppercase tracking-[0.22em] shadow-lg hover:border-[#f0c06b]/60 hover:shadow-[0_0_30px_rgba(240,192,107,0.25)] transition-all cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#f0c06b]" />
                        <span>{lang === 'vi' ? 'Gửi tin nhắn trực tiếp' : 'Send Message'}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
