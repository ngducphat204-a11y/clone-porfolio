import React from 'react';
import { quickStats } from '../data/portfolioData';
import { Language, Theme } from '../types';
import { Activity, CheckCircle, Clock, Zap } from 'lucide-react';

interface StatsBarProps {
  lang: Language;
  theme: Theme;
}

export const StatsBar: React.FC<StatsBarProps> = ({ lang, theme }) => {
  const isDark = theme === 'dark';

  const icons = [Clock, CheckCircle, Activity, Zap];

  return (
    <section id="stats-section" className="relative py-12 border-y border-[#0f766e]/20 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {quickStats.map((stat, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={idx}
                id={`stat-card-${idx}`}
                className={`relative p-5 sm:p-6 rounded-2xl border transition-all duration-300 group hover:-translate-y-1 ${
                  isDark
                    ? 'bg-[#0d1315]/80 border-[#0f766e]/30 hover:border-[#2dd4bf]/60 hover:shadow-[0_0_20px_rgba(15,118,110,0.2)]'
                    : 'bg-white border-slate-200 hover:border-teal-400 hover:shadow-md'
                }`}
              >
                {/* Subtle top indicator icon */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#94A3A3]">
                    0{idx + 1} // METRIC
                  </span>
                  <div className="w-6 h-6 rounded-md bg-[#0f766e]/20 border border-[#0f766e]/40 flex items-center justify-center text-[#2dd4bf] group-hover:scale-110 transition-transform">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Big Number + Teal Suffix */}
                <div className="flex items-baseline gap-0.5">
                  <span
                    className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-mono tracking-tight ${
                      isDark ? 'text-[#F5F7F7]' : 'text-slate-900'
                    }`}
                  >
                    {stat.number}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#2dd4bf]">
                    {stat.suffix}
                  </span>
                </div>

                {/* Label & Sublabel */}
                <div className="mt-2 space-y-0.5">
                  <h2
                    className={`text-sm font-semibold tracking-tight ${
                      isDark ? 'text-[#F5F7F7]' : 'text-slate-800'
                    }`}
                  >
                    {stat.label[lang]}
                  </h2>
                  <p className="text-xs font-mono text-[#94A3A3] line-clamp-1">
                    {stat.sublabel[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
