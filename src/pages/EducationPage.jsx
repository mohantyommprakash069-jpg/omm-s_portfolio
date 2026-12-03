import React from 'react';
import { GraduationCap, School } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function EducationPage() {
  const { education } = portfolioData;

  return (
    <div className="py-4 md:py-5 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
        
        {/* Header */}
        <div className="pb-2 border-b border-[#1E1E1E]">
          <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold tracking-wider block">
            Academic Background
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Education
          </h1>
        </div>

        {/* Clean Compact Timeline */}
        <div className="relative pl-5 border-l border-[#2A2A2A] space-y-3.5">
          {education.map((item, idx) => (
            <div key={item.id} className="relative">
              <div
                className={`absolute -left-[25px] top-4 w-2.5 h-2.5 rounded-full border-2 border-[#080808] ${
                  idx === 0 ? 'bg-[#FFD600]' : 'bg-[#555555]'
                }`}
              />

              <div className="minimal-card minimal-card-hover p-4 sm:p-5 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <div className="flex items-center gap-2">
                    {idx === 0 ? (
                      <GraduationCap className="w-4 h-4 text-[#FFD600] shrink-0" />
                    ) : (
                      <School className="w-4 h-4 text-[#FFD600] shrink-0" />
                    )}
                    <h2 className="text-sm sm:text-base font-bold text-white">
                      {item.degree}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-0.5 rounded bg-[#181818] border border-[#FFD600]/50 text-[#FFD600] font-mono text-xs font-bold">
                      {item.score}
                    </span>
                    <span className="text-xs font-mono text-[#BDBDBD]">
                      {item.period}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-[#BDBDBD] font-medium">
                  {item.institution}
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[11px] text-[#BDBDBD]">
                  {item.highlights.map((point, pIdx) => (
                    <span key={pIdx} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#FFD600]" />
                      <span>{point}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
