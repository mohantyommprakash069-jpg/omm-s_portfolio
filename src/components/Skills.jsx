import React, { useState } from 'react';
import { 
  Code2, BrainCircuit, LineChart, Globe, Database, 
  Search, CheckCircle2, Sparkles, Filter, Terminal, Cpu 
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

  const allCategories = ['All', ...skillCategories.map(c => c.name)];

  const filteredCategories = skillCategories.map(category => {
    const matchesCategory = selectedCategory === 'All' || category.name === selectedCategory;
    if (!matchesCategory) return null;

    const filteredSkills = category.skills.filter(skill => 
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.level.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (searchQuery && filteredSkills.length === 0) return null;

    return {
      ...category,
      skills: filteredSkills
    };
  }).filter(Boolean);

  return (
    <section className="py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block mb-1">
            Technical Stack
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Skills & Applied Technologies
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400">
            Categorized technical capabilities and tools used throughout my degree and projects.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="mb-8 flex flex-col md:flex-row gap-3 items-center justify-between">
          
          {/* Category Chips */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {allCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-slate-950 font-bold'
                    : 'bg-[#111726] text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg bg-[#111726] border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

        </div>

        {/* Categories Grid */}
        <div className="space-y-6">
          {filteredCategories.map((category) => {
            const IconComp = categoryIconMap[category.icon] || Code2;
            return (
              <div 
                key={category.name}
                className="rounded-2xl bg-[#111726] border border-slate-800 p-5 sm:p-6 shadow-sm"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-800">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {category.name}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className={`p-3 rounded-xl border flex items-start justify-between gap-2 ${
                        skill.highlight
                          ? 'bg-sky-950/20 border-sky-800/60'
                          : 'bg-[#0b0f19] border-slate-800/80'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-xs text-white">
                            {skill.name}
                          </span>
                          {skill.highlight && (
                            <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-sky-500/20 text-sky-300">
                              Core
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400">
                          {skill.level}
                        </p>
                      </div>

                      <span className="shrink-0 text-sky-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                    </div>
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
