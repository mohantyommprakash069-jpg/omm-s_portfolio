import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Code2, BrainCircuit, LineChart, Globe, Database, 
  Search, CheckCircle2, Sparkles, Star, ArrowRight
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
      const filteredSkills = cat.skills.filter((skill) =>
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.level.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...cat, skills: filteredSkills };
    })
    .filter((cat) => cat.skills.length > 0);

  return (
    <div className="py-8 md:py-14 animate-in fade-in duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block mb-1">
            Technical Stack
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Technical Skills & Tooling
          </h1>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Organized by category with clean competency notes—no invented percentages.
          </p>
        </div>

        {/* Search & Tabs */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#111726] border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            {/* Search */}
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search skills (e.g. Python, Pandas, MySQL)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#0b0f19] border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="text-xs font-mono text-slate-400">
              25+ Competencies & Tools
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {['All', ...skillCategories.map(c => c.name)].map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950 font-bold'
                      : 'bg-[#0b0f19] text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="space-y-6">
          {filteredCategories.map((cat, idx) => {
            const IconComp = categoryIcons[cat.name] || Code2;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#111726] border border-slate-800 p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">
                      {cat.name}
                    </h2>
                    <p className="text-[11px] text-slate-400">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className={`p-3 rounded-xl border flex flex-col justify-between gap-1.5 ${
                        skill.highlight
                          ? 'bg-sky-950/20 border-sky-800/60'
                          : 'bg-[#0b0f19] border-slate-800/80'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-xs text-white">
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 font-bold">
                            Core
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {skill.level}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Currently Exploring Note */}
        <div className="p-6 rounded-2xl bg-[#111726] border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>Currently Exploring / Daily Learning</span>
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Beyond standard coursework, I am actively experimenting with <strong>Generative AI</strong>, <strong>Agentic AI workflows</strong>, and practicing <strong>Data Structures & Algorithms</strong> in Python and Java.
          </p>
        </div>

      </div>
    </div>
  );
}
