import React from 'react';
import { 
  Cpu, Bot, Terminal, BarChart3, Binary, Globe2, 
  Target, Compass, HeartHandshake, Sparkles, ArrowRight,
  GraduationCap, CheckCircle2
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Cpu,
  Bot,
  Terminal,
  BarChart3,
  Binary,
  Globe2
};

export default function About({ setActivePage }) {
  const { about, personal } = portfolioData;

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 border border-brand-200 dark:border-brand-800 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            <span>Curiosity • Rigor • Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About Me
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            I am a Computer Science and Engineering student specializing in <strong className="text-brand-600 dark:text-brand-400 font-semibold">Artificial Intelligence and Machine Learning</strong> at <strong className="text-slate-900 dark:text-white font-semibold">{about.institution}</strong>.
          </p>
        </div>

        {/* Vision & Mission Banner */}
        <div className="mb-14 relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-900 via-navy-900 to-indigo-950 text-white p-8 md:p-12 shadow-xl border border-brand-500/20">
          <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-64 h-64 bg-brand-500/20 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-mono font-medium mb-4 border border-brand-400/30">
              <Target className="w-3.5 h-3.5 text-brand-400" />
              <span>Core Long-Term Career Vision</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-snug">
              "{personal.goal}"
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              I believe true technological progress happens when complex artificial intelligence models transition out of research lab isolation and into pragmatic, lightweight software tools that empower everyday users, farmers, students, and businesses.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 items-center">
              <button
                onClick={() => setActivePage('projects')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold shadow-sm transition-all"
              >
                <span>Explore Featured Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActivePage('education')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium backdrop-blur-sm border border-white/20 transition-all"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>GIET University Academic Journey</span>
              </button>
            </div>
          </div>
        </div>

        {/* Passions & Focus Areas Grid */}
        <div className="mb-14">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Areas of Deep Passion & Active Study
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              What drives my daily programming sessions, algorithmic research, and projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {about.interests.map((item, index) => {
              const IconComponent = iconMap[item.icon] || Cpu;
              return (
                <div
                  key={index}
                  className="glass-card rounded-2xl p-6 hover:shadow-md hover:border-brand-500/40 dark:hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200 border border-brand-200/50 dark:border-brand-800/50">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 text-xs text-brand-600 dark:text-brand-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Active Focus</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Core Working Values */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 bg-slate-50/50 dark:bg-navy-900/30">
          <div className="max-w-2xl mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Engineering Principles & Mindset
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              The foundational values guiding my technical decisions and engineering growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.values.map((val, idx) => (
              <div key={idx} className="bg-white dark:bg-navy-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <div className="font-mono text-xs text-brand-600 dark:text-brand-400 font-bold mb-1">
                  0{idx + 1}. PRINCIPLE
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1.5">
                  {val.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
