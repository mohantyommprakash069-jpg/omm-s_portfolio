import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import {
  GithubIcon,
  LeetCodeIcon,
  HackerRankIcon,
  KaggleIcon
} from '../components/BrandIcons';

const profileIcons = {
  Github: GithubIcon,
  Code: LeetCodeIcon,
  TerminalSquare: HackerRankIcon,
  Database: KaggleIcon,
};

export default function HomePage() {
  const { personal, profiles } = portfolioData;

  // Include only verified coding platform accounts (exclude LinkedIn since it's in top-right header)
  const codingProfiles = profiles.filter((p) => p.name !== 'LinkedIn');

  return (
    <div className="py-4 md:py-6 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Essential Personal Identity Card */}
        <section className="minimal-card p-6 sm:p-8 flex flex-col md:flex-row items-center md:items-start gap-6">
          
          {/* Profile Photograph */}
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl border-2 border-[#FFD600] overflow-hidden shrink-0 bg-[#181818]">
            <img
              src="/profile.jpg"
              alt={personal.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Name, Headline, Short Intro */}
          <div className="space-y-2.5 text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              {personal.name}
            </h1>

            <p className="text-xs sm:text-sm font-mono font-semibold text-[#FFD600]">
              {personal.title}
            </p>

            <p className="text-xs sm:text-sm text-[#BDBDBD] leading-relaxed max-w-2xl">
              {personal.bioShort}
            </p>

            <p className="text-xs text-[#BDBDBD]/90 italic border-l-2 border-[#FFD600] pl-3 text-left max-w-xl mx-auto md:mx-0">
              "{personal.tagline}"
            </p>
          </div>
        </section>

        {/* Compact Coding Profiles Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider font-mono text-[#FFD600]">
              Coding Profiles
            </h2>
            <span className="text-[11px] text-[#BDBDBD]">
              Verified Accounts
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {codingProfiles.map((profile) => {
              const IconComp = profileIcons[profile.icon] || Globe;
              return (
                <a
                  key={profile.name}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="minimal-card minimal-card-hover p-4 flex flex-col justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#181818] border border-[#2A2A2A] group-hover:border-[#FFD600] flex items-center justify-center text-[#FFD600] shrink-0 transition-colors">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-white leading-tight">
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

                  <div className="flex items-center justify-between pt-2 border-t border-[#1F1F1F] text-[11px] font-semibold text-[#FFD600]">
                    <span>View Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </a>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
