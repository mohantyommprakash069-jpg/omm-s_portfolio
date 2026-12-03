import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';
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
    <section className="py-6 md:py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-5">
          <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-0.5">
            Coding Profiles
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">
            Developer & Coding Profiles
          </h2>
        </div>

        {/* Compact ~4x4 cm Equal-Sized Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {profiles.map((profile, idx) => {
            const IconComp = iconMap[profile.icon] || Globe;
            return (
              <a
                key={idx}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="by-card-compact p-3.5 min-h-[162px] flex flex-col items-center justify-between text-center group"
              >
                <div className="flex flex-col items-center gap-1.5 w-full">
                  <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/40 flex items-center justify-center text-[#FFD600]">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold leading-tight">
                    {profile.name}
                  </h3>
                  <p className="text-[10px] font-mono text-yellow-accent truncate w-full">
                    @{profile.handle}
                  </p>
                </div>

                <p className="text-[10px] font-mono text-muted line-clamp-2">
                  {profile.stats}
                </p>

                <span className="w-full py-1 px-2 rounded-full bg-[#FFD600] group-hover:bg-[#FFE44D] text-[#080808] text-[10px] font-bold flex items-center justify-center gap-1 transition-colors">
                  <span>View Profile</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </span>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
