import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';
import Hero from '../components/Hero';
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

export default function HomePage() {
  const { profiles } = portfolioData;

  return (
    <div className="page-enter">
      {/* Clean Full-Viewport Hero Landing Section */}
      <Hero />

      {/* Below-the-Fold Coding & Developer Profiles Strip */}
      <section className="border-t border-[#292929] py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#FFD600] font-semibold block">
                Developer Presence
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                CODING <span className="text-[#FFD600]">PROFILES</span>
              </h2>
            </div>
            <p className="text-xs text-[#BDBDBD]">
              Repositories, algorithmic practice, and data science notebooks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {profiles.map((profile) => {
              const IconComp = profileIcons[profile.icon] || Globe;
              return (
                <a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-panel surface-panel-hover p-4 flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#161616] border border-[#292929] group-hover:border-[#FFD600] flex items-center justify-center text-[#FFD600] shrink-0 transition-colors">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-white group-hover:text-[#FFD600] transition-colors">
                        {profile.name}
                      </h3>
                      <p className="text-[11px] font-mono text-[#BDBDBD] truncate">
                        @{profile.handle}
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#BDBDBD] leading-snug">
                    {profile.stats}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-[#222222] text-[11px] font-semibold text-[#FFD600]">
                    <span>View Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
