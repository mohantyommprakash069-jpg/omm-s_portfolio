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
    <section className="pt-8 pb-10 md:pt-12 md:pb-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            
            {/* Status pills */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-[#111111] border border-[#242424] text-white">
                <span className="w-2 h-2 rounded-full bg-[#FFD600] animate-pulse"></span>
                <span>{personal.availability}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-[#111111] border border-[#242424] text-[#BDBDBD]">
                <MapPin className="w-3 h-3 text-[#FFD600]" />
                <span>{personal.location}</span>
              </span>
            </div>

            {/* Name & Title */}
            <div>
              <p className="text-[11px] uppercase font-mono text-[#FFD600] font-bold tracking-wider mb-1.5">
                {personal.title}
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Hi, I'm <span className="text-[#FFD600]">{personal.name}</span>
              </h1>
              
              {/* Typewriter subtitle */}
              <div className="mt-2.5 flex items-center justify-center lg:justify-start text-sm sm:text-base font-mono text-[#BDBDBD] min-h-[28px]">
                <span className="text-[#FFD600] mr-2 font-bold">&gt;</span>
                <span>{displayedText}</span>
                <span className="inline-block w-2 h-4 bg-[#FFD600] ml-1 animate-pulse"></span>
              </div>
            </div>

            {/* Short Bio & Tagline */}
            <p className="text-xs sm:text-sm text-[#BDBDBD] leading-relaxed max-w-xl mx-auto lg:mx-0">
              {personal.bioShort}
            </p>
            <p className="text-xs italic text-[#BDBDBD] max-w-xl mx-auto lg:mx-0 border-l-2 border-[#FFD600] pl-3 text-left">
              "{personal.tagline}"
            </p>

            {/* Action Buttons */}
            <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <Link
                to="/projects"
                className="px-5 py-2.5 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                to="/resume"
                className="px-5 py-2.5 rounded-lg bg-[#111111] hover:border-[#FFD600] border border-[#242424] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#FFD600]" />
                <span>Resume / CV</span>
              </Link>

              <div className="flex items-center gap-2">
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-[#111111] border border-[#242424] hover:border-[#FFD600] text-white hover:text-[#FFD600] transition-colors"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-[#111111] border border-[#242424] hover:border-[#FFD600] text-white hover:text-[#FFD600] transition-colors"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Stats Row */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
              {personal.stats.map((st, i) => (
                <div key={i} className="minimal-card minimal-card-hover p-3">
                  <span className="block text-base font-extrabold text-[#FFD600] font-mono">
                    {st.value}
                  </span>
                  <span className="text-[11px] font-semibold text-white block">
                    {st.label}
                  </span>
                  <span className="text-[10px] text-[#BDBDBD] block truncate">
                    {st.hint}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Clean Profile Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="minimal-card minimal-card-hover w-full max-w-sm p-6 space-y-5">
              
              {/* Photo & Header */}
              <div className="flex items-center gap-3.5">
                <div className="w-20 h-20 rounded-xl border-2 border-[#FFD600] overflow-hidden shrink-0 bg-[#181818]">
                  <img
                    src="/profile.jpg"
                    alt={personal.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white leading-tight">
                    {personal.name}
                  </h2>
                  <p className="text-xs text-[#FFD600] font-semibold mt-0.5">
                    B.Tech CSE (AI & ML)
                  </p>
                  <p className="text-[11px] text-[#BDBDBD]">
                    GIET University, Gunupur
                  </p>
                </div>
              </div>

              {/* Snapshot Details */}
              <div className="p-3.5 rounded-xl bg-[#161616] border border-[#242424] space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-[#222222]">
                  <span className="text-[#BDBDBD]">Degree</span>
                  <span className="font-semibold text-white">B.Tech 2025–2029</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#222222]">
                  <span className="text-[#BDBDBD]">Current CGPA</span>
                  <span className="font-mono font-bold text-[#FFD600]">8.20</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#222222]">
                  <span className="text-[#BDBDBD]">Primary Language</span>
                  <span className="font-semibold text-white">Python</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#BDBDBD]">Focus Areas</span>
                  <span className="font-medium text-white">AI, ML, Python, Analytics</span>
                </div>
              </div>

              {/* Quick Navigation */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Link
                  to="/about"
                  className="py-2 rounded-lg bg-[#181818] hover:border-[#FFD600] border border-[#262626] text-center text-white font-semibold transition-colors"
                >
                  About Me
                </Link>
                <Link
                  to="/education"
                  className="py-2 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-center font-bold transition-colors"
                >
                  Education
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
