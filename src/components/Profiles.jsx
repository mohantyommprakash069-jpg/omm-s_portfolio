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
          <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold tracking-wider block mb-0.5">
            Coding Profiles
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Developer & Coding Profiles
          </h2>
        </div>

        {/* Clean Compact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {profiles.map((profile, idx) => {
            const IconComp = iconMap[profile.icon] || Globe;
            return (
              <a
                key={idx}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="minimal-card minimal-card-hover p-4 flex flex-col justify-between gap-3 group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#181818] border border-[#282828] group-hover:border-[#FFD600] flex items-center justify-center text-[#FFD600] shrink-0 transition-colors">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-white leading-tight">
                      {profile.name}
                    </h3>
                    <p className="text-[10px] font-mono text-[#BDBDBD] truncate">
                      @{profile.handle}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-[#BDBDBD] leading-snug line-clamp-2">
                  {profile.stats}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[#1E1E1E] text-[11px] font-semibold text-[#FFD600]">
                  <span>View Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
