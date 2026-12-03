import React from 'react';
import { Code2, Layout, Server, BrainCircuit, Database, Wrench, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { TechLogo } from './TechIcons';

const categoryIcons = {
  'Programming Languages': Code2,
  'Frontend Development': Layout,
  'Backend Development': Server,
  'Data Science & AI/ML': BrainCircuit,
  'Databases': Database,
  'Development Tools': Wrench,
  'Other Existing Skills': Sparkles,
};

export default function Skills() {
  const { technicalStackCategories } = portfolioData;

  return (
    <section className="py-6 md:py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
        
        {/* Header */}
        <div>
          <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold tracking-wider block mb-0.5">
            Technical Capabilities
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Skills & Technical Stack
          </h2>
        </div>

        {/* Grouped Panels 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {technicalStackCategories.map((group) => {
            const CatIcon = categoryIcons[group.category] || Code2;
            const isFullWidth = group.category === 'Other Existing Skills';

            return (
              <div
                key={group.category}
                className={`minimal-card p-4 space-y-2.5 ${
                  isFullWidth ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-2 pb-2 border-b border-[#1E1E1E]">
                  <CatIcon className="w-4 h-4 text-[#FFD600] shrink-0" />
                  <h3 className="text-xs sm:text-sm font-bold text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={`${group.category}-${tech.name}`}
                      className="skill-chip inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-white font-medium"
                    >
                      <TechLogo iconKey={tech.iconKey} className="w-3.5 h-3.5 text-[#FFD600] shrink-0" />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
