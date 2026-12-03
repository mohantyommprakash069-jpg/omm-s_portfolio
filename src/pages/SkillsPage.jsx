import React from 'react';
import {
  Code2, Layout, Server, BrainCircuit, Database, Wrench, Sparkles
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { TechLogo } from '../components/TechIcons';

const categoryIcons = {
  'Programming Languages': Code2,
  'Frontend Development': Layout,
  'Backend Development': Server,
  'Data Science & AI/ML': BrainCircuit,
  'Databases': Database,
  'Development Tools': Wrench,
  'Other Existing Skills': Sparkles,
};

export default function SkillsPage() {
  const { technicalStackCategories } = portfolioData;

  return (
    <div className="py-4 md:py-5 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-4">
        
        {/* Compact Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#1E1E1E]">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold tracking-wider block">
              Technical Capabilities
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Skills & Technical Stack
            </h1>
          </div>
          <p className="text-xs text-[#BDBDBD]">
            Verified languages, frameworks, AI/ML libraries, databases, and tools.
          </p>
        </div>

        {/* Grouped Rectangular Panels — Balanced 2-Column Desktop Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {technicalStackCategories.map((group) => {
            const CatIcon = categoryIcons[group.category] || Code2;
            const isFullWidth = group.category === 'Other Existing Skills';

            return (
              <section
                key={group.category}
                className={`minimal-card p-4 space-y-2.5 ${
                  isFullWidth ? 'md:col-span-2' : ''
                }`}
              >
                {/* Category Panel Header */}
                <div className="flex items-center gap-2 pb-2 border-b border-[#1E1E1E]">
                  <CatIcon className="w-4 h-4 text-[#FFD600] shrink-0" />
                  <h2 className="text-xs sm:text-sm font-bold text-white tracking-tight">
                    {group.category}
                  </h2>
                </div>

                {/* Horizontal Skill Chips */}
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
              </section>
            );
          })}
        </div>

      </div>
    </div>
  );
}
