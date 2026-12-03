import React, { useState } from 'react';
import {
  Zap, Sprout, BarChart3, Eye, ExternalLink
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';

const projectIcons = {
  'smart-energy-predictor': Zap,
  'krishimitra-agri-system': Sprout,
  'student-performance-analysis': BarChart3,
};

export default function Projects({ onOpenInteractiveDemo }) {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'AI & Machine Learning', 'Agri-Tech & Web', 'Data Analytics'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="py-6 md:py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-0.5">
              Real-World Work
            </span>
            <h2 className="text-xl sm:text-2xl font-bold">
              Featured Projects
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#FFD600] text-[#080808]'
                    : 'bg-[var(--bg-secondary)] text-muted hover:text-[var(--text-main)] border border-[var(--border-subtle)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Compact ~4x4 cm Equal-Proportion Project Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => {
            const IconComp = projectIcons[project.id] || BarChart3;
            return (
              <div
                key={project.id}
                onClick={() => onOpenInteractiveDemo(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenInteractiveDemo(project);
                  }
                }}
                className="by-card-compact p-4 min-h-[176px] flex flex-col justify-between gap-2.5 cursor-pointer group"
              >
                {/* Top Icon + Category */}
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/50 flex items-center justify-center text-[#FFD600] shrink-0">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--bg-secondary)] text-yellow-accent border border-[var(--border-subtle)]">
                    {project.category}
                  </span>
                </div>

                {/* Title & Concise Tech */}
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold leading-snug group-hover:text-yellow-accent transition-colors line-clamp-2">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--bg-secondary)] text-muted border border-[var(--border-subtle)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-mono text-yellow-accent">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Compact Footer Actions */}
                <div
                  className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => onOpenInteractiveDemo(project)}
                    className="px-2.5 py-1 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-[10px] font-bold flex items-center gap-1 transition-colors"
                  >
                    <Eye className="w-3 h-3" />
                    <span>View Details</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[#FFD600] transition-colors"
                      title="GitHub Repository"
                      aria-label={`${project.title} GitHub`}
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                    </a>

                    {project.demoUrl && project.demoUrl.startsWith('http') && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-full bg-[var(--bg-secondary)] border border-[#FFD600]/50 hover:border-[#FFD600] text-yellow-accent transition-colors"
                        title="Live Demo"
                        aria-label={`${project.title} Live Demo`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
