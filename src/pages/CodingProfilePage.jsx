import React from 'react';
import { ExternalLink, Globe, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import {
  GithubIcon,
  LinkedinIcon,
  LeetCodeIcon,
  HackerRankIcon,
  KaggleIcon
} from '../components/BrandIcons';

const profileIcons = {
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
  Code: LeetCodeIcon,
  TerminalSquare: HackerRankIcon,
  Database: KaggleIcon,
};

export default function CodingProfilePage() {
  const { profiles } = portfolioData;

  return (
    <div className="py-6 md:py-10 page-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Compact Header */}
        <div className="pb-4 border-b border-[var(--border-subtle)]">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-bold text-yellow-accent mb-1">
            <Terminal className="w-3.5 h-3.5 text-[#FFD600]" />
            <span>Verified Accounts</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Coding Profile
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            Verified coding platforms, repositories, data science notebooks, and developer profiles.
          </p>
        </div>

        {/* Equal-Sized ~4x4 cm Compact Profile Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {profiles.map((profile) => {
            const IconComp = profileIcons[profile.icon] || Globe;
            return (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="by-card-compact p-4 min-h-[175px] flex flex-col items-center justify-between text-center group cursor-pointer"
              >
                {/* Logo + Name */}
                <div className="flex flex-col items-center gap-2 w-full">
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/40 flex items-center justify-center text-[#FFD600] group-hover:scale-105 transition-transform">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <div className="w-full">
                    <h2 className="text-xs sm:text-sm font-bold leading-tight">
                      {profile.name}
                    </h2>
                    <p className="text-[10px] font-mono text-yellow-accent truncate mt-0.5" title={`@${profile.handle}`}>
                      @{profile.handle}
                    </p>
                  </div>
                </div>

                {/* Existing Stats (preserved verbatim) */}
                <p className="text-[10px] font-mono text-muted leading-snug line-clamp-2 my-1">
                  {profile.stats}
                </p>

                {/* Small View Profile Button */}
                <span className="w-full py-1.5 px-2.5 rounded-full bg-[#FFD600] group-hover:bg-[#FFE44D] text-[#080808] text-[10px] font-bold flex items-center justify-center gap-1 transition-colors">
                  <span>View Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            );
          })}
        </div>

      </div>
    </div>
  );
}
