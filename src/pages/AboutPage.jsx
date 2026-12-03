import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin, ArrowRight, Terminal, Cpu, Bot,
  BarChart3, Binary, Globe2, CheckCircle2
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AboutPage() {
  const { personal, about } = portfolioData;

  const passionIcons = {
    Cpu,
    Bot,
    Terminal,
    BarChart3,
    Binary,
    Globe2
  };

  return (
    <div className="py-6 md:py-10 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-1">
            About Me
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Engineering Journey & Ambitions
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
            I'm a B.Tech Computer Science & Engineering student specializing in AI & Machine Learning at GIET University, Gunupur.
          </p>
        </div>

        {/* Profile Card & Bio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* Left: Summary Card with Real Photo */}
          <div className="md:col-span-5 by-frame by-frame-hover p-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-2xl border-2 border-[#FFD600] overflow-hidden shrink-0 bg-[#151515]">
                <img
                  src="/profile.jpg"
                  alt={personal.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h2 className="text-base font-bold">{personal.name}</h2>
                <p className="text-xs text-yellow-accent font-semibold">
                  B.Tech CSE (AI & ML)
                </p>
                <div className="flex items-center gap-1 text-xs text-muted mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FFD600]" />
                  <span>{personal.location}</span>
                </div>
              </div>
            </div>

            {/* Mission Statement */}
            <div className="by-secondary-box p-3.5 text-xs text-muted leading-relaxed">
              <span className="block font-bold text-yellow-accent text-[10px] uppercase font-mono mb-1">
                My Career Goal
              </span>
              "{personal.goal}"
            </div>

            {/* Academic Summary */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-[var(--border-subtle)]">
                <span className="text-muted">University</span>
                <span className="font-semibold">{about.institution}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[var(--border-subtle)]">
                <span className="text-muted">Degree Tenure</span>
                <span className="font-semibold">{about.tenure}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-muted">Current CGPA</span>
                <span className="font-mono font-bold text-yellow-accent">8.20</span>
              </div>
            </div>

            <Link
              to="/projects"
              className="w-full py-2.5 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold text-center flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Right: Narrative Story */}
          <div className="md:col-span-7 by-frame p-6 space-y-4">
            <h2 className="text-lg font-bold">
              My Story & Background
            </h2>

            <div className="text-xs sm:text-sm text-muted leading-relaxed space-y-3">
              <p>
                I am a passionate Computer Science and Engineering student specializing in <strong className="text-[var(--text-main)]">Artificial Intelligence and Machine Learning</strong> at <strong className="text-[var(--text-main)]">GIET University, Gunupur</strong>.
              </p>
              <p>
                My passion lies at the intersection of AI, Machine Learning, and backend software development. Rather than treating machine learning as a black box, I enjoy digging into the underlying mathematics—neural architectures, linear algebra, loss functions, and optimization algorithms—and wrapping them into useful, accessible applications.
              </p>
              <p>
                My goal is to grow into an <strong className="text-yellow-accent">AI/ML Engineer</strong> and develop affordable, useful, and responsible technology that benefits society. Whether it is predicting household energy usage to optimize power consumption or helping farmers diagnose crop diseases, I believe the best engineering is built to solve everyday real-world problems.
              </p>
            </div>

            {/* Core Values */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-[var(--border-subtle)]">
              {about.values.map((val, idx) => (
                <div key={idx} className="by-secondary-box p-3 space-y-1">
                  <div className="text-yellow-accent font-bold text-xs font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#FFD600] shrink-0" />
                    <span>{val.title}</span>
                  </div>
                  <p className="text-[11px] text-muted leading-normal">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 6 Areas of Technical Passion */}
        <div className="space-y-4">
          <div>
            <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-0.5">
              What I Am Passionate About
            </span>
            <h2 className="text-xl font-bold">
              Areas of Focus & Deep Interest
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {about.interests.map((interest, idx) => {
              const IconComp = passionIcons[interest.icon] || Cpu;
              return (
                <div
                  key={idx}
                  className="by-frame by-frame-hover p-5 space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/50 text-[#FFD600] flex items-center justify-center">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold">{interest.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">
                    {interest.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
