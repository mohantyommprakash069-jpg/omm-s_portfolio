import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Hero() {
  const { personal } = portfolioData;

  const typewriterPhrases = [
    "Aspiring AI & Machine Learning Engineer",
    "Python & Backend Developer",
    "B.Tech CSE (AI & ML) Student @ GIET University",
    "Building Real-World Machine Learning Projects"
  ];

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = typewriterPhrases[phraseIndex];
    let typingSpeed = isDeleting ? 28 : 60;

    if (!isDeleting && displayedText === currentPhrase) {
      typingSpeed = 1900;
      const timeout = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timeout);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % typewriterPhrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayedText((prev) =>
        isDeleting
          ? currentPhrase.substring(0, prev.length - 1)
          : currentPhrase.substring(0, prev.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, phraseIndex]);

  return (
    <section className="relative pt-5 pb-8 md:pt-8 md:pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          
          {/* Left Column: Intro (Compact for 1-screen laptop fit) */}
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            
            {/* Status pills */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[var(--bg-secondary)] border border-[#FFD600]/60">
                <span className="w-2 h-2 rounded-full bg-[#FFD600] animate-pulse"></span>
                <span>{personal.availability}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-muted">
                <MapPin className="w-3 h-3 text-[#FFD600]" />
                <span>{personal.location}</span>
              </span>
            </div>

            {/* Name & Title */}
            <div>
              <p className="text-[11px] uppercase font-mono text-yellow-accent font-bold tracking-wider mb-1">
                {personal.title}
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-tight">
                Hi, I'm <span className="text-yellow-accent">{personal.name}</span>
              </h1>
              
              {/* Typewriter subtitle */}
              <div className="mt-2 flex items-center justify-center lg:justify-start text-sm sm:text-base font-mono text-muted min-h-[26px]">
                <span className="text-yellow-accent mr-2 font-bold">&gt;</span>
                <span>{displayedText}</span>
                <span className="inline-block w-2 h-4 bg-[#FFD600] ml-1 animate-pulse"></span>
              </div>
            </div>

            {/* Tagline & Student Bio */}
            <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-xl mx-auto lg:mx-0">
              {personal.bioShort}
            </p>
            <p className="text-xs italic text-muted max-w-xl mx-auto lg:mx-0 border-l-2 border-[#FFD600] pl-3">
              "{personal.tagline}"
            </p>

            {/* Action Buttons */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <Link
                to="/projects"
                className="px-4 py-2 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                to="/resume"
                className="px-4 py-2 rounded-full bg-[var(--bg-card)] hover:bg-[var(--bg-secondary)] border-2 border-[#FFD600] font-semibold text-xs flex items-center gap-1.5 transition-all"
              >
                <FileText className="w-3.5 h-3.5 text-yellow-accent" />
                <span>Resume / CV</span>
              </Link>

              <div className="flex items-center gap-2">
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-[var(--bg-card)] border-2 border-[#FFD600] hover:shadow-[0_0_12px_rgba(255,214,0,0.28)] transition-all"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-[var(--bg-card)] border-2 border-[#FFD600] hover:shadow-[0_0_12px_rgba(255,214,0,0.28)] transition-all"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Compact Stats Row */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left">
              {personal.stats.map((st, i) => (
                <div key={i} className="by-frame by-frame-hover !rounded-[20px] p-3">
                  <span className="block text-base font-extrabold text-yellow-accent font-mono">
                    {st.value}
                  </span>
                  <span className="text-[11px] font-semibold block">
                    {st.label}
                  </span>
                  <span className="text-[10px] text-muted block truncate">
                    {st.hint}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Black & Yellow Student Profile Frame with Real Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="by-frame by-frame-hover w-full max-w-sm p-5 space-y-4">
              
              {/* Photo & Identity */}
              <div className="flex items-center gap-3.5">
                <div className="w-20 h-20 rounded-[20px] border-2 border-[#FFD600] overflow-hidden shrink-0 bg-[#151515]">
                  <img
                    src="/profile.jpg"
                    alt="Omm Prakash Mohanty"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h2 className="text-base font-bold leading-tight">
                    {personal.name}
                  </h2>
                  <p className="text-xs text-yellow-accent font-semibold mt-0.5">
                    B.Tech CSE (AI & ML)
                  </p>
                  <p className="text-[11px] text-muted">
                    GIET University, Gunupur
                  </p>
                </div>
              </div>

              {/* Snapshot Details */}
              <div className="by-secondary-box p-3 space-y-1.5 text-xs">
                <div className="flex justify-between py-1 border-b border-[var(--border-subtle)]">
                  <span className="text-muted">Degree</span>
                  <span className="font-semibold">B.Tech 2025–2029</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--border-subtle)]">
                  <span className="text-muted">Current CGPA</span>
                  <span className="font-mono font-bold text-yellow-accent">8.20</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--border-subtle)]">
                  <span className="text-muted">Primary Language</span>
                  <span className="font-semibold">Python</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-muted">Focus Areas</span>
                  <span className="font-medium">AI, ML, Python, Analytics</span>
                </div>
              </div>

              {/* Quick Navigation inside Card */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Link
                  to="/technical-stack"
                  className="py-2 rounded-full bg-[var(--bg-secondary)] hover:border-[#FFD600] border border-[var(--border-subtle)] text-center font-semibold transition-colors"
                >
                  Technical Stack
                </Link>
                <Link
                  to="/coding-profile"
                  className="py-2 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-center font-bold transition-colors"
                >
                  Coding Profile
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
