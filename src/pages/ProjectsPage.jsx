import React, { useState } from 'react';
import { Zap, Sprout, BarChart3, Bot, ExternalLink, Play, Eye } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectDemoModal from '../components/ProjectDemoModal';
import { GithubIcon } from '../components/BrandIcons';

const projectVisuals = {
  'smart-energy-predictor': { icon: Zap, tag: 'ML Regression' },
  'krishimitra-agri-system': { icon: Sprout, tag: 'Agri-Tech AI' },
  'student-performance-analysis': { icon: BarChart3, tag: 'BI & Analytics' },
  'nexa-ai': { icon: Bot, tag: 'GenAI & RAG' },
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
    <div className="py-10 md:py-14 page-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Page Heading & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#292929]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFD600] font-semibold block mb-2">
              Selected Work
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight uppercase">
              <span className="text-white">FEATURED </span>
              <span className="text-[#FFD600]">PROJECTS</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#FFD600] text-[#080808] font-bold'
                    : 'bg-[#111111] text-[#BDBDBD] hover:text-white border border-[#292929]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => {
            const visual = projectVisuals[project.id] || { icon: Bot, tag: project.category };
            const IconComp = visual.icon;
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
                className="surface-panel surface-panel-hover overflow-hidden flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  {/* Consistent Minimal Visual Header */}
                  <div className="h-28 px-5 bg-[#0C0C0C] border-b border-[#242424] flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-[#161616] border border-[#292929] group-hover:border-[#FFD600] flex items-center justify-center text-[#FFD600] transition-colors">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#FFD600] font-bold block">
                          0{idx + 1} • {visual.tag}
                        </span>
                        <span className="text-xs text-[#BDBDBD] font-mono">
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-[#161616] border border-[#292929] text-[#BDBDBD]">
                      {project.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 space-y-3">
                    <h2 className="font-display text-lg font-bold text-white group-hover:text-[#FFD600] transition-colors leading-snug">
                      {project.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#BDBDBD] leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[#161616] text-white/90 border border-[#292929]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Links */}
                <div
                  className="px-5 py-3.5 bg-[#0D0D0D] border-t border-[#242424] flex items-center justify-between gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setActiveProject(project)}
                    className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1.5"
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
                        className="btn-outline px-3 py-1.5 text-xs inline-flex items-center gap-1.5"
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
                        className="btn-yellow px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : project.hasInteractiveDemo ? (
                      <button
                        onClick={() => setActiveProject(project)}
                        className="btn-yellow px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5"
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

      {/* Project Detail Modal */}
      {activeProject && (
        <ProjectDemoModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}

    </div>
  );
}
