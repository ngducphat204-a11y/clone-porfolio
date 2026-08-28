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
      label: { vi: '💼 Tuyển dụng / Dự án Full-time', en: '💼 Full-time / Recruitment' },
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
    <section id="contact" className="py-24 relative">
      {/* Background Teal Glow */}
      <div
        className="absolute bottom-0 left-1/4 w-[30rem] h-[30rem] rounded-full pointer-events-none blur-[180px] opacity-10"
        style={{ background: 'radial-gradient(circle, #2DD4BF 0%, #0F766E 70%, transparent 85%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#2dd4bf] uppercase tracking-widest mb-2 font-semibold px-3 py-1 rounded-full bg-[#0f766e]/20 border border-[#0f766e]/40">
            <Mail className="w-3.5 h-3.5 text-[#2dd4bf]" />
            <span>{lang === 'vi' ? '// KẾT NỐI TRỰC TIẾP' : '// GET IN TOUCH'}</span>
          </div>
          <h2
            id="contact-title"
            className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
            }`}
          >
            {lang === 'vi' ? (
              <>
                Sẵn Sàng Cho Những <span className="text-[#2dd4bf]">Dự Án Đột Phá</span>
              </>
            ) : (
              <>
                Let’s Build Something <span className="text-[#2dd4bf]">Extraordinary</span>
              </>
            )}
          </h2>
          <p
            className={`mt-2 text-sm sm:text-base ${
              isDark ? 'text-[#94A3A3]' : 'text-slate-600'
            }`}
          >
            {lang === 'vi'
              ? 'Dù là dự án hợp tác mới, tư vấn kiến trúc công nghệ hay cơ hội nghề nghiệp, hãy để lại lời nhắn để bắt đầu thảo luận.'
              : 'Whether you have a new project, architecture consulting request, or a role opening, feel free to reach out.'}
          </p>
        </div>

        {/* 2-Column Grid: Left Contact Channels & Cards, Right Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Contact Cards (Email, LinkedIn, GitHub, Calendar) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {/* Direct Email Card with One-Click Copy */}
            <div
              id="contact-card-email"
              className={`p-6 rounded-2xl border transition-all duration-300 ${
                isDark
                  ? 'bg-[#0d1315] border-[#0f766e]/40 hover:border-[#2dd4bf] hover:shadow-[0_0_20px_rgba(15,118,110,0.25)]'
                  : 'bg-white border-slate-200 hover:border-teal-400 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#0f766e]/20 border border-[#0f766e]/40 flex items-center justify-center text-[#2dd4bf]">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  id="copy-email-btn"
                  onClick={copyEmail}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                    copiedEmail
                      ? 'bg-[#2dd4bf] text-[#0a0e10] border-[#2dd4bf] font-bold'
                      : isDark
                      ? 'border-[#0f766e]/40 text-[#2dd4bf] hover:bg-[#162529]'
                      : 'border-teal-200 text-teal-700 hover:bg-teal-50'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{lang === 'vi' ? 'Đã sao chép!' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{lang === 'vi' ? 'Sao chép' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-xs font-mono text-[#94A3A3]">
                {lang === 'vi' ? 'Hộp thư điện tử' : 'Email Address'}
              </div>
              <a
                href={`mailto:${personalInfo.social.email}`}
                className={`text-sm sm:text-base font-mono font-semibold tracking-tight hover:text-[#2dd4bf] transition-colors break-all ${
                  isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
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
              className={`p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                isDark
                  ? 'bg-[#0d1315] border-[#0f766e]/40 hover:border-[#2dd4bf] hover:shadow-[0_0_20px_rgba(15,118,110,0.25)]'
                  : 'bg-white border-slate-200 hover:border-teal-400 hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#0f766e]/20 border border-[#0f766e]/40 flex items-center justify-center text-[#2dd4bf]">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className={`text-sm font-bold ${isDark ? 'text-[#F5F7F7]' : 'text-slate-900'} group-hover:text-[#2dd4bf] transition-colors`}>
                    LinkedIn Profile
                  </div>
                  <div className="text-xs font-mono text-[#94A3A3]">
                    {lang === 'vi' ? 'Kết nối mạng lưới chuyên gia' : 'Professional network'}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#94A3A3] group-hover:text-[#2dd4bf] group-hover:translate-x-0.5 transition-all" />
            </a>

            {/* GitHub Card */}
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noreferrer"
              id="contact-card-github"
              className={`p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                isDark
                  ? 'bg-[#0d1315] border-[#0f766e]/40 hover:border-[#2dd4bf] hover:shadow-[0_0_20px_rgba(15,118,110,0.25)]'
                  : 'bg-white border-slate-200 hover:border-teal-400 hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#0f766e]/20 border border-[#0f766e]/40 flex items-center justify-center text-[#2dd4bf]">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className={`text-sm font-bold ${isDark ? 'text-[#F5F7F7]' : 'text-slate-900'} group-hover:text-[#2dd4bf] transition-colors`}>
                    GitHub Repositories
                  </div>
                  <div className="text-xs font-mono text-[#94A3A3]">
                    {lang === 'vi' ? 'Khám phá mã nguồn & đóng góp' : 'Open-source contributions'}
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#94A3A3] group-hover:text-[#2dd4bf] group-hover:translate-x-0.5 transition-all" />
            </a>

            {/* Location & Status Card */}
            <div
              className={`p-5 rounded-2xl border ${
                isDark
                  ? 'bg-[#0d1315] border-[#0f766e]/30 text-[#94A3A3]'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <div className="text-xs font-mono text-[#2dd4bf] font-semibold mb-1">
                {lang === 'vi' ? 'ĐỊA ĐIỂM & THỜI GIAN LÀM VIỆC' : 'LOCATION & TIMEZONE'}
              </div>
              <div className="text-xs font-mono">
                {personalInfo.location[lang]}
              </div>
              <div className="text-xs font-mono text-[#2dd4bf] mt-2 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#2dd4bf]" />
                <span>UTC+7 (Hanoi Time) · Flexible for US/EU overlaps</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form with templates */}
          <div className="lg:col-span-7">
            <div
              id="contact-form-container"
              className={`p-6 sm:p-8 rounded-2xl border transition-all ${
                isDark
                  ? 'bg-[#0d1315] border-[#0f766e]/40 shadow-[0_0_30px_rgba(15,118,110,0.15)]'
                  : 'bg-white border-slate-200 shadow-md'
              }`}
            >
              {formSubmitted ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-[#0f766e]/30 border border-[#2dd4bf] flex items-center justify-center text-[#2dd4bf] shadow-[0_0_25px_rgba(45,212,191,0.3)]">
                    <CheckCircle2 className="w-8 h-8 text-[#2dd4bf]" />
                  </div>
                  <h3
                    className={`text-xl font-bold ${
                      isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
                    }`}
                  >
                    {lang === 'vi' ? 'Đã Gửi Lời Nhắn Thành Công!' : 'Message Sent Successfully!'}
                  </h3>
                  <p className="text-sm text-[#94A3A3] max-w-md">
                    {lang === 'vi'
                      ? 'Cảm ơn bạn đã liên hệ. Tôi sẽ xem xét và phản hồi qua email trong vòng 24 giờ làm việc.'
                      : 'Thank you for reaching out. I will review your message and respond within 24 business hours.'}
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', subject: 'Project Consultation', message: '' });
                    }}
                    className="mt-4 px-5 py-2.5 rounded-xl bg-[#0f766e]/20 border border-[#0f766e]/50 text-[#2dd4bf] font-mono text-xs font-semibold hover:bg-[#0f766e]/40 cursor-pointer"
                  >
                    {lang === 'vi' ? 'Gửi tin nhắn khác' : 'Send Another Message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <span className="text-xs font-mono text-[#94A3A3] block mb-2">
                      {lang === 'vi' ? 'MẪU TIN NHẮN NHANH:' : 'QUICK TEMPLATES:'}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {templates.map((tpl, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setFormData({ ...formData, message: tpl.message })}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-all cursor-pointer ${
                            isDark
                              ? 'border-[#0f766e]/30 bg-[#0a0e10] text-[#94A3A3] hover:text-[#2dd4bf] hover:border-[#2dd4bf]'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:text-teal-700'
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
                        className="block text-xs font-mono text-[#94A3A3] mb-1.5"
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
                        className={`w-full px-4 py-2.5 rounded-xl text-xs font-mono border transition-all duration-200 focus:outline-none ${
                          isDark
                            ? 'bg-[#0a0e10] border-[#0f766e]/40 text-[#F5F7F7] focus:border-[#2dd4bf] focus:shadow-[0_0_12px_rgba(45,212,191,0.2)]'
                            : 'bg-white border-slate-300 text-slate-900 focus:border-teal-500'
                        }`}
                      />
                    </div>

                    {/* Email input */}
                    <div>
                      <label
                        htmlFor="sender-email"
                        className="block text-xs font-mono text-[#94A3A3] mb-1.5"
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
                        className={`w-full px-4 py-2.5 rounded-xl text-xs font-mono border transition-all duration-200 focus:outline-none ${
                          isDark
                            ? 'bg-[#0a0e10] border-[#0f766e]/40 text-[#F5F7F7] focus:border-[#2dd4bf] focus:shadow-[0_0_12px_rgba(45,212,191,0.2)]'
                            : 'bg-white border-slate-300 text-slate-900 focus:border-teal-500'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Subject input */}
                  <div>
                    <label
                      htmlFor="sender-subject"
                      className="block text-xs font-mono text-[#94A3A3] mb-1.5"
                    >
                      {lang === 'vi' ? 'Chủ đề trao đổi' : 'Subject'}
                    </label>
                    <input
                      type="text"
                      id="sender-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder={lang === 'vi' ? 'Chủ đề dự án...' : 'Project Subject...'}
                      className={`w-full px-4 py-2.5 rounded-xl text-xs font-mono border transition-all duration-200 focus:outline-none ${
                        isDark
                          ? 'bg-[#0a0e10] border-[#0f766e]/40 text-[#F5F7F7] focus:border-[#2dd4bf] focus:shadow-[0_0_12px_rgba(45,212,191,0.2)]'
                          : 'bg-white border-slate-300 text-slate-900 focus:border-teal-500'
                      }`}
                    />
                  </div>

                  {/* Message input */}
                  <div>
                    <label
                      htmlFor="sender-message"
                      className="block text-xs font-mono text-[#94A3A3] mb-1.5"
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
                      className={`w-full px-4 py-2.5 rounded-xl text-xs font-mono border transition-all duration-200 focus:outline-none resize-none ${
                        isDark
                          ? 'bg-[#0a0e10] border-[#0f766e]/40 text-[#F5F7F7] focus:border-[#2dd4bf] focus:shadow-[0_0_12px_rgba(45,212,191,0.2)]'
                          : 'bg-white border-slate-300 text-slate-900 focus:border-teal-500'
                      }`}
                    />
                  </div>

                  {/* Submit CTA Button */}
                  <button
                    type="submit"
                    id="submit-contact-form"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#2dd4bf] text-[#0a0e10] font-mono font-bold text-sm shadow-[0_0_20px_rgba(45,212,191,0.3)] hover:bg-[#14e8b8] hover:shadow-[0_0_25px_rgba(20,232,184,0.45)] transition-all cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="animate-spin inline-block w-4 h-4 border-2 border-[#0a0e10] border-t-transparent rounded-full" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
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
