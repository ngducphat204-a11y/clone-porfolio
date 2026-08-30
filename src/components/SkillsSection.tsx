import React, { useState } from 'react';
import { skillCategories, skillsList } from '../data/portfolioData';
import { Language, Theme } from '../types';
import { Check, Cpu, Layers, Search, Sparkles, Terminal } from 'lucide-react';

interface SkillsSectionProps {
  lang: Language;
  theme: Theme;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ lang, theme }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const isDark = theme === 'dark';

  const filteredSkills = skillsList.filter((skill) => {
    const matchesCategory =
      selectedCategory === 'all' || skill.category === selectedCategory;
    const matchesSearch = skill.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div
              className={`flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-2 font-semibold ${
                isDark ? 'text-[#2dd4bf]' : 'text-teal-700'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>{lang === 'vi' ? '// NĂNG LỰC CÔNG NGHỆ · TECH STACK' : '// TECHNICAL EXPERTISE'}</span>
            </div>
            <h2
              id="skills-title"
              className={`text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight ${
                isDark ? 'text-white' : 'text-stone-900'
              }`}
            >
              {lang === 'vi' ? (
                <>
                  Kỹ Năng & <span className={isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}>Tech Stack Cốt Lõi</span>
                </>
              ) : (
                <>
                  Skills & <span className={isDark ? 'text-[#2dd4bf]' : 'text-teal-700'}>Core Tech Stack</span>
                </>
              )}
            </h2>
            <p
              className={`mt-3 text-sm sm:text-base max-w-xl leading-relaxed font-sans ${
                isDark ? 'text-white/70' : 'text-stone-600'
              }`}
            >
              {lang === 'vi'
                ? 'Tổng hợp các công nghệ, framework hiện đại và công cụ phân tán được áp dụng trong các dự án thực chiến quy mô lớn.'
                : 'Modern frameworks, distributed architectures, and developer tooling mastered across production scale projects.'}
            </p>
          </div>

          {/* Search Input Filter */}
          <div className="relative w-full md:w-80">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 ${isDark ? 'text-white/40' : 'text-stone-400'}`} />
            <input
              type="text"
              id="skills-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'vi' ? 'Tìm công nghệ (VD: React, Go, K8s)...' : 'Search tech (e.g. React, Go, K8s)...'}
              className={`w-full pl-11 pr-4 py-3 rounded-full text-xs font-mono border backdrop-blur-md focus:outline-none transition-all ${
                isDark
                  ? 'border-white/10 bg-white/[0.04] text-white placeholder-white/40 focus:border-teal-400/60 focus:bg-white/[0.07]'
                  : 'border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:border-teal-600 shadow-xs'
              }`}
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {skillCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`skill-cat-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? isDark
                      ? 'bg-white/[0.14] border-teal-400/50 text-[#2dd4bf] shadow-[0_0_15px_rgba(45,212,191,0.25)] font-semibold'
                      : 'bg-teal-100 border-teal-500 text-teal-900 font-semibold shadow-xs'
                    : isDark
                    ? 'bg-white/[0.04] border-white/8 text-white/70 hover:text-white hover:border-white/20'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50 hover:text-stone-900'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Skills Grid Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              id={`skill-badge-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              className={`p-4 rounded-[1.4rem] border transition-all duration-200 group flex flex-col justify-between cursor-default hover:-translate-y-1 ${
                isDark
                  ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.7),rgba(10,16,19,0.85))] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-xl hover:border-teal-400/40 hover:shadow-[0_0_20px_rgba(45,212,191,0.18)]'
                  : 'border-stone-200/80 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.03)] hover:border-teal-500 hover:shadow-[0_8px_24px_rgba(13,148,136,0.12)]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`text-sm font-semibold tracking-tight transition-colors ${
                    isDark ? 'text-white group-hover:text-[#2dd4bf]' : 'text-stone-900 group-hover:text-teal-700'
                  }`}
                >
                  {skill.name}
                </span>
                {skill.popular && (
                  <span
                    className="w-2 h-2 rounded-full bg-[#f0c06b] shadow-[0_0_8px_#f0c06b]"
                    title="Core Focus"
                  />
                )}
              </div>

              <div
                className={`flex items-center justify-between mt-3 pt-2.5 border-t text-[11px] font-mono ${
                  isDark ? 'border-white/8' : 'border-stone-100'
                }`}
              >
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] ${
                    skill.level === 'Expert'
                      ? isDark
                        ? 'bg-amber-400/10 text-[#ffcd7f] border border-amber-400/30'
                        : 'bg-amber-100 text-amber-900 border border-amber-300 font-medium'
                      : isDark
                      ? 'text-white/60 bg-white/[0.05]'
                      : 'text-stone-600 bg-stone-100 border border-stone-200'
                  }`}
                >
                  {skill.level}
                </span>
                <span className={isDark ? 'text-white/40' : 'text-stone-400'}>{skill.years}</span>
              </div>
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div
            className={`text-center py-12 border border-dashed rounded-[2rem] ${
              isDark ? 'border-white/10' : 'border-stone-300 bg-stone-50'
            }`}
          >
            <p className={`text-sm font-mono ${isDark ? 'text-white/50' : 'text-stone-500'}`}>
              {lang === 'vi' ? 'Không tìm thấy kỹ năng phù hợp.' : 'No matching skills found.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
