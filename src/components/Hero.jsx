import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Download, MapPin, Code2, 
  Terminal, Sparkles, BookOpen, GraduationCap
} from 'lucide-react';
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
    let typingSpeed = isDeleting ? 30 : 65;

    if (!isDeleting && displayedText === currentPhrase) {
      typingSpeed = 2000;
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
    <section className="relative pt-6 pb-14 md:pt-12 md:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Intro */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Status pills */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-950/70 text-emerald-300 border border-emerald-800/80">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Open for Internships & Projects</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#111726] text-slate-300 border border-slate-800">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>Odisha, India</span>
              </span>
            </div>

            {/* Main Greeting & Name */}
            <div>
              <p className="text-xs uppercase font-mono text-sky-400 font-semibold tracking-wider mb-2">
                Student Portfolio • AI & Software Engineering
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-300">Omm Prakash Mohanty</span>
              </h1>
              
              {/* Typewriter subtitle */}
              <div className="mt-3 flex items-center justify-center lg:justify-start text-base sm:text-lg font-mono text-slate-300 min-h-[30px]">
                <span className="text-sky-400 mr-2 font-bold">&gt;</span>
                <span>{displayedText}</span>
                <span className="inline-block w-2 h-4 bg-sky-400 ml-1 animate-pulse"></span>
              </div>
            </div>

            {/* Tagline & Student Bio */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Computer Science & Engineering student specializing in <strong>Artificial Intelligence & Machine Learning</strong> at <strong>GIET University</strong> (2025–2029).
            </p>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              "Building intelligent solutions through Artificial Intelligence, Machine Learning, and Software Development to solve real-world problems."
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                to="/projects"
                className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-sky-500/10 transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/resume"
                className="px-5 py-2.5 rounded-xl bg-[#111726] hover:bg-slate-800 text-slate-200 font-semibold text-xs sm:text-sm flex items-center gap-2 border border-slate-700/80 transition-colors"
              >
                <Download className="w-4 h-4 text-sky-400" />
                <span>Resume / CV</span>
              </Link>

              {/* GitHub & LinkedIn */}
              <div className="flex items-center gap-2">
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#111726] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#111726] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
              {personal.stats.map((st, i) => (
                <div key={i} className="p-3 rounded-xl bg-[#111726] border border-slate-800/80">
                  <span className="block text-lg font-bold text-white font-mono">
                    {st.value}
                  </span>
                  <span className="text-[11px] font-medium text-slate-300 block">
                    {st.label}
                  </span>
                  <span className="text-[10px] text-slate-500 block truncate">
                    {st.hint}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Clean Student Developer Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-2xl bg-[#111726] border border-slate-800/90 p-6 space-y-5 shadow-xl">
              
              {/* Avatar & Header */}
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white text-lg font-bold font-mono shadow-md">
                  OPM
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Omm Prakash Mohanty
                  </h2>
                  <p className="text-xs text-sky-400 font-medium">
                    B.Tech CSE (AI & ML)
                  </p>
                  <p className="text-[11px] text-slate-400">
                    GIET University, Gunupur
                  </p>
                </div>
              </div>

              {/* Snapshot Details */}
              <div className="space-y-2 text-xs bg-[#0b0f19] p-3.5 rounded-xl border border-slate-800/80">
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-500">Degree</span>
                  <span className="font-semibold text-slate-200">B.Tech 2025–2029</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-500">Current CGPA</span>
                  <span className="font-mono font-bold text-emerald-400">8.20</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800">
                  <span className="text-slate-500">Primary Language</span>
                  <span className="font-semibold text-slate-200">Python</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Focus Areas</span>
                  <span className="text-slate-300">ML, Deep Learning, Web</span>
                </div>
              </div>

              {/* Code Snippet */}
              <div className="rounded-xl bg-[#080c14] p-3 text-[11px] font-mono text-slate-300 border border-slate-800/70 space-y-1">
                <div className="text-slate-500 text-[10px] pb-1 border-b border-slate-800 flex justify-between">
                  <span>student_info.py</span>
                  <span className="text-emerald-400">active</span>
                </div>
                <div className="text-slate-400 pt-1">
                  student = &#123;
                </div>
                <div className="pl-3 text-slate-300">
                  "name": <span className="text-sky-300">"Omm Prakash"</span>,
                </div>
                <div className="pl-3 text-slate-300">
                  "college": <span className="text-sky-300">"GIET University"</span>,
                </div>
                <div className="pl-3 text-slate-300">
                  "goal": <span className="text-emerald-300">"AI/ML Engineer"</span>
                </div>
                <div className="text-slate-400">&#125;</div>
              </div>

              {/* Quick links */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Link
                  to="/about"
                  className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-center text-slate-200 font-medium transition-colors"
                >
                  About Me
                </Link>
                <Link
                  to="/education"
                  className="py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-center text-slate-200 font-medium transition-colors"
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
