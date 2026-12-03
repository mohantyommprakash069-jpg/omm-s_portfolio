import React, { useState } from 'react';
import {
  Search, Zap, Sprout, BarChart3, Eye, ExternalLink
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectDemoModal from '../components/ProjectDemoModal';
import { GithubIcon } from '../components/BrandIcons';

const projectIcons = {
  'smart-energy-predictor': Zap,
  'krishimitra-agri-system': Sprout,
  'student-performance-analysis': BarChart3,
};

export default function ProjectsPage() {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDemoProject, setActiveDemoProject] = useState(null);

  const categories = ['All', 'AI & Machine Learning', 'Agri-Tech & Web', 'Data Analytics'];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-6 md:py-10 page-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-1">
              Projects Portfolio
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Featured Projects & Intelligent Systems
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-muted leading-relaxed">
              Click any project card to inspect full architecture, problem statement, engineered solution, features, and live demos.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="by-frame p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#FFD600] text-[#080808]'
                    : 'bg-[var(--bg-secondary)] text-muted hover:text-[var(--text-main)] border border-[var(--border-subtle)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-full bg-[var(--bg-secondary)] border border-[#FFD600]/40 focus:outline-none focus:border-[#FFD600]"
            />
          </div>
        </div>

        {/* Compact ~4x4 cm Equal-Dimension Project Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => {
            const IconComp = projectIcons[project.id] || BarChart3;
            return (
              <div
                key={project.id}
                onClick={() => setActiveDemoProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveDemoProject(project);
                  }
                }}
                className="by-card-compact p-4 min-h-[185px] flex flex-col justify-between gap-3 cursor-pointer group"
              >
                {/* Top Icon + Status */}
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/50 flex items-center justify-center text-[#FFD600] shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--bg-secondary)] text-yellow-accent border border-[var(--border-subtle)]">
                    {project.category}
                  </span>
                </div>

                {/* Title + Short Tech Tags */}
                <div className="space-y-1.5">
                  <h2 className="text-sm font-bold leading-snug group-hover:text-yellow-accent transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-[11px] text-muted line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {project.technologies.slice(0, 3).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-mono text-yellow-accent font-semibold">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div
                  className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setActiveDemoProject(project)}
                    className="px-3 py-1.5 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-[11px] font-bold flex items-center gap-1 transition-colors"
                  >
                    <Eye className="w-3 h-3" />
                    <span>View Details</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[#FFD600] text-[11px] font-semibold flex items-center gap-1 transition-colors"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="w-3 h-3" />
                      <span>Code</span>
                    </a>

                    {project.demoUrl && project.demoUrl.startsWith('http') && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[#FFD600]/60 hover:border-[#FFD600] text-yellow-accent text-[11px] font-bold flex items-center gap-1 transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Full Project Details & Simulator Modal */}
      {activeDemoProject && (
        <ProjectDemoModal
          project={activeDemoProject}
          onClose={() => setActiveDemoProject(null)}
        />
      )}

    </div>
  );
}
