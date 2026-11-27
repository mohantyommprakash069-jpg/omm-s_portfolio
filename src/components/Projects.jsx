import React, { useState } from 'react';
import { 
  ExternalLink, Sparkles, Layers, Cpu, 
  CheckCircle2, ArrowRight, Zap, Play 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';

export default function Projects({ onOpenInteractiveDemo }) {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'AI & Machine Learning', 'Agri-Tech & Web', 'Data Analytics'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block mb-1">
            Real-World Work
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Featured Projects
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400">
            Systems developed using Python, Scikit-learn, Web technologies, and data analytics tools.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-sky-500 text-slate-950 font-bold'
                  : 'bg-[#111726] text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-[#111726] border border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div>
                {/* Project Header */}
                <div className="p-5 bg-[#0e1424] border-b border-slate-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-sky-500/10 text-sky-300 border border-sky-500/20">
                      {project.badge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug">
                    {project.title}
                  </h3>
                </div>

                {/* Project Body */}
                <div className="p-5 space-y-3.5">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Problem & Solution Snip */}
                  <div className="bg-[#0b0f19] p-3 rounded-xl border border-slate-800/80 text-xs space-y-1">
                    <span className="font-semibold text-slate-200 block text-[11px]">Problem Statement:</span>
                    <p className="text-slate-400 text-[11px] leading-relaxed line-clamp-2">
                      {project.problem}
                    </p>
                  </div>

                  {/* Key Features List */}
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 font-mono">
                      Highlights:
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0b0f19] text-slate-300 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 space-y-2">
                {project.repoNote && (
                  <p className="text-[10px] text-amber-400/90 font-mono">
                    ℹ {project.repoNote}
                  </p>
                )}

                <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-slate-700"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>

                  {project.hasInteractiveDemo ? (
                    <button
                      onClick={() => onOpenInteractiveDemo(project)}
                      className="py-2 px-3 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Play className="w-3 h-3 text-sky-400 fill-current" />
                      <span>Live Demo</span>
                    </button>
                  ) : project.demoUrl && project.demoUrl.startsWith('http') ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3 text-sky-400" />
                      <span>Live Demo</span>
                    </a>
                  ) : null}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
