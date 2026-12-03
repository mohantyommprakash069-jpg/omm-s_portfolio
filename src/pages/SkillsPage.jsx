import React, { useState } from 'react';
import {
  Code2, BrainCircuit, LineChart, Globe, Database,
  Search, Sparkles, CheckCircle2
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function SkillsPage() {
  const { skillCategories } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryIcons = {
    'Programming Languages': Code2,
    'AI & Machine Learning': BrainCircuit,
    'Data Analytics': LineChart,
    'Web Development': Globe,
    'Database & Developer Tools': Database,
  };

  const filteredCategories = skillCategories
    .filter((cat) => selectedCategory === 'All' || cat.name === selectedCategory)
    .map((cat) => {
      if (!searchQuery.trim()) return cat;
      const filteredSkills = cat.skills.filter(
        (skill) =>
          skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          skill.level.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...cat, skills: filteredSkills };
    })
    .filter((cat) => cat.skills.length > 0);

  return (
    <div className="py-6 md:py-10 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-1">
            Skills & Competencies
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Technical Skills & Tooling
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
            Organized by category with clean competency notes—no invented percentages.
          </p>
        </div>

        {/* Search & Tabs */}
        <div className="by-frame p-4 sm:p-5 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                placeholder="Search skills (e.g. Python, Pandas, MySQL)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-full bg-[var(--bg-secondary)] border border-[#FFD600]/40 focus:outline-none focus:border-[#FFD600]"
              />
            </div>

            <div className="text-xs font-mono text-yellow-accent font-semibold">
              25+ Competencies & Tools
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-1.5">
            {['All', ...skillCategories.map((c) => c.name)].map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-[#FFD600] text-[#080808]'
                      : 'bg-[var(--bg-secondary)] text-muted hover:text-[var(--text-main)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="space-y-5">
          {filteredCategories.map((cat, idx) => {
            const IconComp = categoryIcons[cat.name] || Code2;
            return (
              <div key={idx} className="by-frame by-frame-hover p-5 space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-subtle)]">
                  <div className="w-8 h-8 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/50 text-[#FFD600] flex items-center justify-center">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold">{cat.name}</h2>
                    <p className="text-[11px] text-muted">{cat.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className={`p-3 rounded-2xl border flex flex-col justify-between gap-1 ${
                        skill.highlight
                          ? 'bg-[var(--bg-secondary)] border-[#FFD600]/70'
                          : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD600] shrink-0" />
                          <span className="font-semibold text-xs">{skill.name}</span>
                        </div>
                        {skill.highlight && (
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-[#FFD600] text-[#080808] font-bold">
                            Core
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-muted pl-5">{skill.level}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Currently Exploring Note */}
        <div className="by-frame p-5 space-y-2">
          <h3 className="text-sm font-bold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#FFD600]" />
            <span>Currently Exploring / Daily Learning</span>
          </h3>
          <p className="text-xs text-muted leading-relaxed">
            Beyond standard coursework, I am actively experimenting with <strong className="text-[var(--text-main)]">Generative AI</strong>, <strong className="text-[var(--text-main)]">Agentic AI workflows</strong>, and practicing <strong className="text-[var(--text-main)]">Data Structures & Algorithms</strong> in Python and Java.
          </p>
        </div>

      </div>
    </div>
  );
}
