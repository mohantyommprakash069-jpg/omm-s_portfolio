import React from 'react';
import { GraduationCap, School } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function EducationPage() {
  const { education } = portfolioData;

  return (
    <div className="py-10 md:py-14 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Page Heading */}
        <div className="pb-6 border-b border-[#292929]">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFD600] font-semibold block mb-2">
            Academic Milestones
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white">
            EDUCAT<span className="text-[#FFD600]">ION</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#BDBDBD] mt-2">
            Engineering degree and school academics in Odisha, India.
          </p>
        </div>

        {/* Minimal Structured Timeline */}
        <div className="relative pl-6 border-l border-[#292929] space-y-8">
          {education.map((item, idx) => (
            <div key={item.id} className="relative">
              <div
                className={`absolute -left-[30px] top-1.5 w-3 h-3 rounded-full border-2 border-[#080808] ${
                  idx === 0 ? 'bg-[#FFD600] shadow-[0_0_12px_rgba(255,214,0,0.45)]' : 'bg-[#444444]'
                }`}
              />

              <div className="pb-6 border-b border-[#1E1E1E] last:border-b-0 space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    {idx === 0 ? (
                      <GraduationCap className="w-5 h-5 text-[#FFD600] shrink-0" />
                    ) : (
                      <School className="w-4 h-4 text-[#FFD600] shrink-0" />
                    )}
                    <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                      {item.degree}
                    </h2>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="px-3 py-1 rounded-md bg-[#111111] border border-[#FFD600]/50 text-[#FFD600] font-mono text-xs font-bold">
                      {item.score}
                    </span>
                    <span className="text-xs font-mono text-[#BDBDBD]">
                      {item.period}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-white/90 font-medium">
                  {item.institution}
                </p>

                <ul className="space-y-1 text-xs sm:text-sm text-[#BDBDBD] pt-1">
                  {item.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFD600] mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
