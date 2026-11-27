import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, ExternalLink, ArrowRight, Code2, 
  Terminal, Sparkles, CheckCircle2, Trophy, 
  GitBranch, BookOpen, Layers
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { 
  GithubIcon, LinkedinIcon, LeetCodeIcon, 
  HackerRankIcon, KaggleIcon 
} from '../components/BrandIcons';

export default function ProfilesPage() {
  const { profiles, personal } = portfolioData;

  const profileIcons = {
    Github: GithubIcon,
    Linkedin: LinkedinIcon,
    Code: LeetCodeIcon,
    TerminalSquare: HackerRankIcon,
    Database: KaggleIcon,
  };

  return (
    <div className="py-12 md:py-20 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 border border-brand-200 dark:border-brand-800 mb-4">
            <Globe className="w-3.5 h-3.5 text-brand-500" />
            <span>Developer Hub & Ecosystem</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Coding & Professional Profiles
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Direct access to my source code repositories, professional networking footprint, algorithmic problem-solving practice, and data science notebooks across the developer web.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {profiles.map((profile, idx) => {
            const IconComp = profileIcons[profile.icon] || Globe;
            return (
              <div
                key={idx}
                className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200/80 dark:border-slate-800 p-8 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-6 group hover:-translate-y-1"
              >
                <div className="space-y-5">
                  
                  {/* Top Icon & Handle */}
                  <div className="flex items-center justify-between">
                    <div 
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${profile.color} flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform`}
                    >
                      <IconComp className="w-7 h-7" />
                    </div>

                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-100 dark:bg-navy-950 text-slate-600 dark:text-slate-400 font-medium">
                      Verified Profile
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {profile.name}
                    </h2>
                    <p className="text-xs font-mono text-brand-600 dark:text-brand-400 mt-0.5">
                      @{profile.handle}
                    </p>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-1">
                      {profile.role}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {profile.description}
                  </p>

                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/60 dark:border-slate-800/60 text-xs font-mono text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-500"></span>
                    <span>{profile.stats}</span>
                  </div>

                </div>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-slate-100 hover:bg-brand-600 dark:bg-navy-800 dark:hover:bg-brand-600 text-slate-800 hover:text-white dark:text-slate-200 dark:hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

              </div>
            );
          })}
        </div>

        {/* Coding Routine & Competitive Strategy */}
        <div className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200/80 dark:border-slate-800 p-8 sm:p-10 shadow-sm space-y-6">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">
              Discipline & Practice
            </span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              My Problem-Solving & Coding Routine
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              How I systematically develop computational speed, algorithmic rigor, and version control discipline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/70 dark:border-slate-800/60 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                <Trophy className="w-4 h-4" />
                <span>DSA Benchmarks</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Daily Algorithmic Drills
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Solving LeetCode and HackerRank challenges in Python and Java focusing on time/space complexity tradeoffs, tree traversals, two pointers, and dynamic programming.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/70 dark:border-slate-800/60 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-brand-600 dark:text-brand-400">
                <GitBranch className="w-4 h-4" />
                <span>Git & GitHub Workflow</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Modular Commit Culture
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Writing clean atomic Git commits, descriptive pull request notes, and structured README documentation for every repository, ensuring team-ready codebases.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/70 dark:border-slate-800/60 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
                <Layers className="w-4 h-4" />
                <span>Data Science Notebooks</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Reproducible Exploratory EDA
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Structuring Jupyter & Google Colab notebooks with markdown annotations, explanatory cell comments, and reproducible data pipeline steps.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 to-navy-950 text-white border border-slate-800 text-center space-y-4 shadow-xl">
          <h3 className="text-2xl font-bold">
            Connect With Me on LinkedIn or GitHub
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            I am always eager to connect with engineering leaders, senior developers, and fellow students for collaborative building and software roles.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold flex items-center gap-2 shadow-md transition-all hover:scale-105"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Follow on GitHub</span>
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all hover:scale-105"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
