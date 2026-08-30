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
  const darkAccents = ['#f0c06b', '#2dd4bf', '#7dd3fc', '#a78bfa'];
  const lightAccents = ['#b45309', '#0f766e', '#0284c7', '#7c3aed'];

  return (
    <section
      id="stats-section"
      className={`relative py-14 border-y z-20 overflow-hidden ${
        isDark ? 'border-white/8' : 'border-stone-200/80 bg-stone-50/50'
      }`}
    >
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,180,100,0.04),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {quickStats.map((stat, idx) => {
            const Icon = icons[idx % icons.length];
            const accent = isDark ? darkAccents[idx % darkAccents.length] : lightAccents[idx % lightAccents.length];
            return (
              <div
                key={idx}
                id={`stat-card-${idx}`}
                className={`relative p-6 sm:p-7 rounded-[1.8rem] border backdrop-blur-xl transition-all duration-300 group hover:-translate-y-1 ${
                  isDark
                    ? 'border-white/8 bg-[linear-gradient(180deg,rgba(18,28,32,0.75),rgba(10,16,19,0.85))] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_50px_rgba(0,0,0,0.35)] hover:border-white/20 hover:shadow-[0_0_30px_rgba(240,192,107,0.15)] text-white'
                    : 'border-stone-200/80 bg-white/90 shadow-[0_12px_36px_rgba(0,0,0,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-amber-400/50 hover:shadow-[0_16px_40px_rgba(217,119,6,0.08)] text-stone-900'
                }`}
              >
                {/* Metric index badge */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-[10px] font-mono tracking-[0.25em] uppercase ${
                      isDark ? 'text-white/50' : 'text-stone-400'
                    }`}
                  >
                    0{idx + 1} // METRIC
                  </span>
                  <div
                    className={`w-7 h-7 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-110 ${
                      isDark ? 'border-white/10' : 'border-stone-200'
                    }`}
                    style={{ backgroundColor: `${accent}18`, color: accent }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Big Metric Number + Suffix */}
                <div className="flex items-baseline gap-1">
                  <span
                    className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight ${
                      isDark ? 'text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]' : 'text-stone-900'
                    }`}
                  >
                    {stat.number}
                  </span>
                  <span
                    className="text-2xl sm:text-3xl font-mono font-bold"
                    style={{ color: accent }}
                  >
                    {stat.suffix}
                  </span>
                </div>

                {/* Label & Sublabel */}
                <div className="mt-3 space-y-1">
                  <h3
                    className={`text-sm font-semibold tracking-tight ${
                      isDark ? 'text-white/90' : 'text-stone-800'
                    }`}
                  >
                    {stat.label[lang]}
                  </h3>
                  <p
                    className={`text-xs font-mono line-clamp-1 ${
                      isDark ? 'text-white/50' : 'text-stone-500'
                    }`}
                  >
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
