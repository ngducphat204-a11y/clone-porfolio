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
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#2dd4bf] uppercase tracking-widest mb-2 font-semibold">
              <Cpu className="w-4 h-4 text-[#2dd4bf]" />
              <span>{lang === 'vi' ? '// NĂNG LỰC CÔNG NGHỆ' : '// TECHNICAL EXPERTISE'}</span>
            </div>
            <h2
              id="skills-title"
              className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight ${
                isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
              }`}
            >
              {lang === 'vi' ? (
                <>
                  Kỹ Năng & <span className="text-[#2dd4bf]">Tech Stack Cốt Lõi</span>
                </>
              ) : (
                <>
                  Skills & <span className="text-[#2dd4bf]">Core Tech Stack</span>
                </>
              )}
            </h2>
            <p
              className={`mt-2 text-sm sm:text-base max-w-xl ${
                isDark ? 'text-[#94A3A3]' : 'text-slate-600'
              }`}
            >
              {lang === 'vi'
                ? 'Tổng hợp các công nghệ, framework hiện đại và công cụ phân tán được áp dụng trong các dự án thực chiến quy mô lớn.'
                : 'Modern frameworks, distributed architectures, and developer tooling mastered across production scale projects.'}
            </p>
          </div>

          {/* Search Input Filter */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3A3]" />
            <input
              type="text"
              id="skills-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'vi' ? 'Tìm công nghệ (VD: React, Go)...' : 'Search tech (e.g. React, Go)...'}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs font-mono border transition-all duration-200 focus:outline-none ${
                isDark
                  ? 'bg-[#0d1315] border-[#0f766e]/40 text-[#F5F7F7] placeholder-[#94A3A3]/60 focus:border-[#2dd4bf] focus:shadow-[0_0_12px_rgba(45,212,191,0.2)]'
                  : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-teal-500 shadow-sm'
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
                className={`px-4 py-2 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#0f766e]/30 border-[#2dd4bf] text-[#2dd4bf] shadow-[0_0_12px_rgba(45,212,191,0.2)] font-semibold'
                    : isDark
                    ? 'bg-[#0d1315]/80 border-[#0f766e]/30 text-[#94A3A3] hover:text-[#F5F7F7] hover:border-[#0f766e]'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-teal-700 hover:border-teal-300'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Skills Grid Badges: 1px teal border, dark navy background, hover turns to subtle dark teal bg */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              id={`skill-badge-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              className={`p-4 rounded-xl border transition-all duration-200 group flex flex-col justify-between cursor-default hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-[#0d1315] border-[#0f766e]/30 hover:border-[#2dd4bf] hover:bg-[#0f766e]/15 hover:shadow-[0_0_15px_rgba(15,118,110,0.25)]'
                  : 'bg-white border-slate-200 hover:border-teal-400 hover:bg-teal-50/50 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`text-sm font-semibold tracking-tight transition-colors ${
                    isDark
                      ? 'text-[#F5F7F7] group-hover:text-[#2dd4bf]'
                      : 'text-slate-900 group-hover:text-teal-700'
                  }`}
                >
                  {skill.name}
                </span>
                {skill.popular && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2dd4bf] shadow-[0_0_6px_#2dd4bf]" title="Core Focus" />
                )}
              </div>

              <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#0f766e]/15 text-[11px] font-mono">
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] ${
                    skill.level === 'Expert'
                      ? 'bg-[#0f766e]/30 text-[#2dd4bf] border border-[#0f766e]/50'
                      : 'text-[#94A3A3] bg-[#162529]'
                  }`}
                >
                  {skill.level}
                </span>
                <span className="text-[#94A3A3]">{skill.years}</span>
              </div>
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 border border-dashed border-[#0f766e]/30 rounded-2xl">
            <p className="text-sm font-mono text-[#94A3A3]">
              {lang === 'vi' ? 'Không tìm thấy kỹ năng phù hợp.' : 'No matching skills found.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
