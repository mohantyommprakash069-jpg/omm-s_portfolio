import React from 'react';
import { 
  GraduationCap, Calendar, Award, Building, 
  CheckCircle2, Sparkles, MapPin, BookOpen 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 border border-brand-200 dark:border-brand-800 mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-brand-500" />
            <span>Academic Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Education Journey
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Formal engineering schooling and scholastic background establishing a strong footing in mathematics, computation, and artificial intelligence.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Guide Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-500 via-blue-400 to-indigo-600 -translate-x-1/2 hidden sm:block"></div>

          <div className="space-y-12">
            {education.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col sm:flex-row items-center gap-8 ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Badge */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-navy-900 border-4 border-brand-500 shadow-md items-center justify-center text-brand-600 z-10">
                    <GraduationCap className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                  </div>

                  {/* Empty spacer column for alternating grid */}
                  <div className="hidden sm:block w-1/2"></div>

                  {/* Card Content */}
                  <div className="w-full sm:w-1/2">
                    <div className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 shadow-sm hover:shadow-lg hover:border-brand-500/40 transition-all duration-300 group">
                      
                      {/* Top Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950/80 dark:text-brand-300 border border-brand-200/60 dark:border-brand-800/60">
                          <Calendar className="w-3 h-3 text-brand-500" />
                          <span>{item.period}</span>
                        </span>

                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          item.status === 'In Progress'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-800 dark:bg-navy-800 dark:text-slate-300'
                        }`}>
                          {item.status}
                        </span>
                      </div>

                      {/* Degree Title */}
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                        {item.degree}
                      </h3>

                      {/* Institution */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1">
                        <Building className="w-3.5 h-3.5 text-brand-500" />
                        <span className="font-medium text-slate-700 dark:text-slate-300">{item.institution}</span>
                      </div>

                      {/* Score Highlight Box */}
                      <div className="mt-4 p-3 rounded-2xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Score / Performance:</span>
                        <div className="text-right">
                          <span className="text-sm font-mono font-bold text-brand-600 dark:text-brand-400">
                            {item.score}
                          </span>
                          {item.scoreNote && (
                            <span className="block text-[10px] text-slate-400 font-sans">
                              ({item.scoreNote})
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Highlights */}
                      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                          {item.highlights.map((point, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
