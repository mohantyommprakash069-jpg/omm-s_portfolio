import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { TechLogo } from '../components/TechIcons';
import { Layers } from 'lucide-react';

export default function TechnicalStackPage() {
  const { technicalStackCategories } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categoryNames = ['All', ...technicalStackCategories.map((c) => c.category)];

  const visibleCategories =
    selectedCategory === 'All'
      ? technicalStackCategories
      : technicalStackCategories.filter((c) => c.category === selectedCategory);

  return (
    <div className="py-6 md:py-10 page-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-bold text-yellow-accent mb-1">
              <Layers className="w-3.5 h-3.5 text-[#FFD600]" />
              <span>Verified Technologies</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Technical Stack
            </h1>
            <p className="text-xs sm:text-sm text-muted mt-1">
              Core languages, frameworks, ML libraries, databases, and developer tools used in my academic work and projects.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {categoryNames.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#FFD600] text-[#080808]'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-main)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-7">
          {visibleCategories.map((group) => (
            <section key={group.category} className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm sm:text-base font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FFD600]"></span>
                  <span>{group.category}</span>
                </h2>
                <span className="text-[11px] font-mono text-muted">
                  {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              {/* Compact ~4x4 cm Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3.5">
                {group.items.map((tech) => (
                  <div
                    key={`${group.category}-${tech.name}`}
                    className="by-card-compact p-3.5 min-h-[148px] flex flex-col items-center justify-center text-center gap-2.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/40 flex items-center justify-center text-[#FFD600] shrink-0">
                      <TechLogo iconKey={tech.iconKey} className="w-5 h-5" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xs font-bold leading-tight">
                        {tech.name}
                      </h3>
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--bg-secondary)] text-yellow-accent border border-[var(--border-subtle)]">
                        {tech.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

      </div>
    </div>
  );
}
