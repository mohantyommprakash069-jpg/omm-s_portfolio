import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CheckCircle2, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AboutPage() {
  const { personal, about } = portfolioData;

  return (
    <div className="py-4 md:py-5 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#1E1E1E]">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold tracking-wider block">
              About Me
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Background & Career Vision
            </h1>
          </div>

          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111] border border-[#242424] hover:border-[#FFD600] text-xs font-semibold text-white transition-colors self-start sm:self-auto"
          >
            <FileText className="w-3.5 h-3.5 text-[#FFD600]" />
            <span>View Resume / CV</span>
          </Link>
        </div>

        {/* Main 2-Column Compact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          
          {/* Left: Identity & Academic Info */}
          <div className="lg:col-span-4 minimal-card p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl border border-[#FFD600] overflow-hidden shrink-0 bg-[#181818]">
                <img
                  src="/profile.jpg"
                  alt={personal.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">{personal.name}</h2>
                <p className="text-xs text-[#FFD600] font-medium">B.Tech CSE (AI & ML)</p>
                <div className="flex items-center gap-1 text-[11px] text-[#BDBDBD] mt-0.5">
                  <MapPin className="w-3 h-3 text-[#FFD600]" />
                  <span>{personal.location}</span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#161616] border border-[#242424] text-xs text-[#BDBDBD] leading-relaxed">
              <span className="block text-[10px] font-mono uppercase text-[#FFD600] font-bold mb-1">
                Career Goal
              </span>
              "{personal.goal}"
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between py-1 border-b border-[#1E1E1E]">
                <span className="text-[#BDBDBD]">University</span>
                <span className="text-white font-medium">{about.institution}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#1E1E1E]">
                <span className="text-[#BDBDBD]">Duration</span>
                <span className="text-white font-medium">{about.tenure}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#BDBDBD]">Current CGPA</span>
                <span className="font-mono font-bold text-[#FFD600]">8.20</span>
              </div>
            </div>
          </div>

          {/* Right: Story + Values + Passions */}
          <div className="lg:col-span-8 minimal-card p-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-2.5 text-xs sm:text-sm text-[#BDBDBD] leading-relaxed">
              <p>
                I am a passionate Computer Science and Engineering student specializing in <strong className="text-white">Artificial Intelligence and Machine Learning</strong> at <strong className="text-white">GIET University, Gunupur</strong>.
              </p>
              <p>
                My passion lies at the intersection of AI, Machine Learning, and backend software development. Rather than treating machine learning as a black box, I enjoy digging into the underlying mathematics—neural architectures, linear algebra, loss functions, and optimization algorithms—and wrapping them into useful, accessible applications.
              </p>
              <p>
                My goal is to grow into an <strong className="text-[#FFD600]">AI/ML Engineer</strong> and develop affordable, useful, and responsible technology that benefits society.
              </p>
            </div>

            {/* Areas of Passion (Compact List) */}
            <div className="pt-3 border-t border-[#1E1E1E] space-y-2">
              <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold block">
                Areas of Focus & Interest
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                {about.interests.map((interest, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[#BDBDBD]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD600] shrink-0" />
                    <span className="text-white font-medium">{interest.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Values (Compact Row) */}
            <div className="pt-3 border-t border-[#1E1E1E] grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {about.values.map((val, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#161616] border border-[#242424]">
                  <div className="text-[11px] font-bold text-[#FFD600] font-mono mb-0.5">
                    {val.title}
                  </div>
                  <p className="text-[11px] text-[#BDBDBD] leading-snug">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
