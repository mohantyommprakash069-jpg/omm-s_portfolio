import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, ExternalLink, Play, CheckCircle2, 
  Search, ArrowRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectDemoModal from '../components/ProjectDemoModal';
import { GithubIcon } from '../components/BrandIcons';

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
      project.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-8 md:py-14 animate-in fade-in duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Page Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block mb-1">
            Projects Portfolio
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Featured Projects & Intelligent Systems
          </h1>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Practical applications built to solve problems using Machine Learning, Data Analytics, and Web Engineering.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#111726] border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-slate-950 font-bold'
                    : 'bg-[#0b0f19] text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg bg-[#0b0f19] border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Projects Cards List */}
        <div className="space-y-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-[#111726] border border-slate-800 overflow-hidden shadow-sm hover:border-slate-700 transition-colors"
            >
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-sky-500/10 text-sky-300 border border-sky-500/20">
                        {project.badge}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        {project.category}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                      {project.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.hasInteractiveDemo ? (
                      <button
                        onClick={() => setActiveDemoProject(project)}
                        className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Live Demo</span>
                      </button>
                    ) : project.demoUrl && project.demoUrl.startsWith('http') ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : null}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  </div>
                </div>

                {/* Description & Problem/Solution */}
                <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <p>{project.summary}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-[#0b0f19] border border-slate-800/80 space-y-1">
                      <span className="font-bold text-slate-200 block text-[11px] font-mono">
                        Problem Statement:
                      </span>
                      <p className="text-slate-400 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#0b0f19] border border-slate-800/80 space-y-1">
                      <span className="font-bold text-sky-400 block text-[11px] font-mono">
                        Engineered Solution:
                      </span>
                      <p className="text-slate-400 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Features & Tech */}
                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                    Features & Technologies
                  </h4>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-300">
                    {project.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded text-xs font-mono bg-[#0b0f19] border border-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.repoNote && (
                    <p className="text-[11px] text-amber-400/90 font-mono pt-1">
                      ℹ {project.repoNote}
                    </p>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Embedded Live Demo Modal */}
      {activeDemoProject && (
        <ProjectDemoModal
          project={activeDemoProject}
          onClose={() => setActiveDemoProject(null)}
        />
      )}

    </div>
  );
}
