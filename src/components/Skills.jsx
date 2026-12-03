import React, { useState } from 'react';
import {
  Code2, BrainCircuit, LineChart, Globe, Database, Search, CheckCircle2
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const categoryIconMap = {
  Code2,
  BrainCircuit,
  LineChart,
  Globe,
  Database
};

export default function Skills() {
  const { skillCategories } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const allCategories = ['All', ...skillCategories.map((c) => c.name)];

  const filteredCategories = skillCategories
    .map((category) => {
      const matchesCategory = selectedCategory === 'All' || category.name === selectedCategory;
      if (!matchesCategory) return null;

      const filteredSkills = category.skills.filter(
        (skill) =>
          skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          skill.level.toLowerCase().includes(searchQuery.toLowerCase())
      );

      if (searchQuery && filteredSkills.length === 0) return null;

      return { ...category, skills: filteredSkills };
    })
    .filter(Boolean);

  return (
    <section className="py-6 md:py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-0.5">
              Skills Matrix
            </span>
            <h2 className="text-xl sm:text-2xl font-bold">
              Skills & Applied Technologies
            </h2>
          </div>

          <div className="relative w-full md:w-60">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted" />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-full bg-[var(--bg-secondary)] border border-[#FFD600]/40 focus:border-[#FFD600] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#FFD600] text-[#080808]'
                  : 'bg-[var(--bg-secondary)] text-muted hover:text-[var(--text-main)] border border-[var(--border-subtle)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCategories.map((category) => {
            const IconComp = categoryIconMap[category.icon] || Code2;
            return (
              <div key={category.name} className="by-frame by-frame-hover p-5 space-y-3">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[var(--border-subtle)]">
                  <div className="w-8 h-8 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/50 text-[#FFD600] flex items-center justify-center shrink-0">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">{category.name}</h3>
                    <p className="text-[11px] text-muted">{category.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                        skill.highlight
                          ? 'bg-[#FFD600]/10 border-[#FFD600] font-semibold'
                          : 'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-muted'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#FFD600] shrink-0" />
                      <span>{skill.name}</span>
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
