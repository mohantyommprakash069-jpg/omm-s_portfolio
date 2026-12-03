import React, { useState } from 'react';
import { Zap, Sprout, BarChart3, Bot, ExternalLink, Play, Eye } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectDemoModal from '../components/ProjectDemoModal';
import { GithubIcon } from '../components/BrandIcons';

const projectIcons = {
  'smart-energy-predictor': Zap,
  'krishimitra-agri-system': Sprout,
  'student-performance-analysis': BarChart3,
  'nexa-ai': Bot,
};

export default function ProjectsPage() {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = ['All', 'AI & Machine Learning', 'Generative AI', 'Agri-Tech & Web', 'Data Analytics'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-6 md:py-8 page-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Header + Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-[#1E1E1E]">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold tracking-wider block">
              Selected Work
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Projects
            </h1>
            <p className="text-xs text-[#BDBDBD] mt-0.5">
              Click any project card to view full details, features, and architecture.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#FFD600] text-[#080808] font-bold'
                    : 'bg-[#111111] text-[#BDBDBD] hover:text-white border border-[#242424]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Compact Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {filteredProjects.map((project) => {
            const IconComp = projectIcons[project.id] || Bot;
            const isExternalDemo = project.demoUrl && project.demoUrl.startsWith('http');

            return (
              <div
                key={project.id}
                onClick={() => setActiveProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                className="minimal-card minimal-card-hover p-5 flex flex-col justify-between gap-4 cursor-pointer group"
              >
                <div className="space-y-3">
                  {/* Icon & Category */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-[#181818] border border-[#282828] group-hover:border-[#FFD600] flex items-center justify-center text-[#FFD600] transition-colors">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono text-[#BDBDBD] px-2 py-0.5 rounded bg-[#181818] border border-[#262626]">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Existing Short Description */}
                  <div className="space-y-1.5">
                    <h2 className="text-sm sm:text-base font-bold text-white group-hover:text-[#FFD600] transition-colors leading-snug">
                      {project.title}
                    </h2>
                    <p className="text-xs text-[#BDBDBD] leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  {/* Technologies Used */}
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#181818] text-[#BDBDBD] border border-[#262626]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links Row */}
                <div
                  className="pt-3 border-t border-[#1E1E1E] flex items-center justify-between gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setActiveProject(project)}
                    className="px-3 py-1.5 rounded-lg bg-[#181818] hover:border-[#FFD600] text-white text-xs font-medium flex items-center gap-1.5 border border-[#282828] transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#FFD600]" />
                    <span>View Details</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#181818] hover:border-[#FFD600] text-white text-xs font-medium flex items-center gap-1.5 border border-[#282828] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {isExternalDemo ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold flex items-center gap-1.5 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : project.hasInteractiveDemo ? (
                      <button
                        onClick={() => setActiveProject(project)}
                        className="px-3 py-1.5 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold flex items-center gap-1.5 transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Live Demo</span>
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Project Detail & Simulator Modal */}
      {activeProject && (
        <ProjectDemoModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}

    </div>
  );
}
