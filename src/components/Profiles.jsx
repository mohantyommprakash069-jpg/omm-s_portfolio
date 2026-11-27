import React from 'react';
import { 
  Code, TerminalSquare, Database, 
  ExternalLink, Globe, Sparkles, CheckCircle2 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, LeetCodeIcon, HackerRankIcon, KaggleIcon } from './BrandIcons';

const iconMap = {
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
  Code: LeetCodeIcon,
  TerminalSquare: HackerRankIcon,
  Database: KaggleIcon
};

export default function Profiles() {
  const { profiles } = portfolioData;

  return (
    <section className="py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block mb-1">
            Coding Profiles
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Developer & Coding Profiles
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400">
            Check my code repositories, competitive coding practice, and professional networks.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {profiles.map((profile, idx) => {
            const IconComp = iconMap[profile.icon] || Globe;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#111726] border border-slate-800 p-6 flex flex-col justify-between space-y-4 hover:border-slate-700 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white border border-slate-700">
                      <IconComp className="w-5 h-5 text-sky-400" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-400">
                      Verified
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white">
                      {profile.name}
                    </h3>
                    <p className="text-xs font-mono text-sky-400">
                      @{profile.handle}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {profile.description}
                  </p>

                  <div className="text-[11px] font-mono text-slate-400">
                    {profile.stats}
                  </div>
                </div>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-slate-700"
                >
                  <span>Visit Profile</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
