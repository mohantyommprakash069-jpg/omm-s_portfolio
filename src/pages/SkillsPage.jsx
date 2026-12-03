import React from 'react';
import {
  Code2, Layout, Server, BrainCircuit, LineChart, Database, Wrench
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { TechLogo } from '../components/TechIcons';

const categoryIcons = {
  'Programming Languages': Code2,
  'Frontend Development': Layout,
  'Backend Development': Server,
  'AI & Machine Learning': BrainCircuit,
  'Data Science & Analytics': LineChart,
  'Databases': Database,
  'Development Tools': Wrench,
};

export default function SkillsPage() {
  const { technicalStackCategories } = portfolioData;

  return (
    <div className="py-10 md:py-14 page-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-[#292929]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFD600] font-semibold block mb-2">
              Technical Capabilities
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight uppercase">
              <span className="text-white">SKILLS &amp; </span>
              <span className="text-[#FFD600]">TECHNICAL STACK</span>
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#BDBDBD] max-w-sm">
            Verified languages, frameworks, AI/ML architectures, analytics libraries, databases, and developer tools.
          </p>
        </div>

        {/* Grouped Charcoal Panels (2-Column Balanced Desktop Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {technicalStackCategories.map((group) => {
            const CatIcon = categoryIcons[group.category] || Code2;
            const isLastOdd = group.category === 'Development Tools';

            return (
              <section
                key={group.category}
                className={`surface-panel p-5 space-y-3.5 ${
                  isLastOdd ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#242424]">
                  <CatIcon className="w-4 h-4 text-[#FFD600] shrink-0" />
                  <h2 className="font-display text-sm sm:text-base font-bold text-[#FFD600] tracking-tight">
                    {group.category}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={`${group.category}-${tech.name}`}
                      className="skill-chip inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-[13px] text-white font-medium"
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
