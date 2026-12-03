import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AboutPage() {
  const { personal, about } = portfolioData;

  return (
    <div className="py-10 md:py-14 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#292929]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFD600] font-semibold block mb-2">
              Introduction & Background
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight uppercase">
              <span className="text-white">ABOUT </span>
              <span className="text-[#FFD600]">ME</span>
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/projects"
              className="btn-yellow px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <span>View Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/resume"
              className="btn-outline px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#FFD600]" />
              <span>Resume</span>
            </Link>
          </div>
        </div>

        {/* Clean Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Portrait & Key Facts */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl border-2 border-[#FFD600]/80 overflow-hidden shrink-0 bg-[#111111]">
                <img
                  src="/profile.jpg"
                  alt={personal.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-white leading-tight">
                  {personal.name}
                </h2>
                <p className="text-xs text-[#FFD600] font-semibold mt-0.5">
                  B.Tech CSE (AI & ML)
                </p>
                <p className="text-xs text-[#BDBDBD] inline-flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#FFD600]" />
                  <span>{personal.location}</span>
                </p>
              </div>
            </div>

            <div className="border-t border-[#292929] pt-4 space-y-2.5 text-xs">
              <div className="flex justify-between py-1.5 border-b border-[#1D1D1D]">
                <span className="text-[#BDBDBD]">University</span>
                <span className="text-white font-semibold">{about.institution}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#1D1D1D]">
                <span className="text-[#BDBDBD]">Duration</span>
                <span className="text-white font-semibold">{about.tenure}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#BDBDBD]">Current CGPA</span>
                <span className="font-mono font-bold text-[#FFD600]">8.20</span>
              </div>
            </div>

            <blockquote className="border-l-2 border-[#FFD600] pl-4 py-1 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#FFD600] font-bold block">
                Career Goal
              </span>
              <p className="text-xs sm:text-sm text-[#BDBDBD] italic leading-relaxed">
                "{personal.goal}"
              </p>
            </blockquote>
          </div>

          {/* Right: Story, Focus Areas & Principles */}
          <div className="lg:col-span-8 space-y-8 lg:border-l lg:border-[#292929] lg:pl-8">
            <div className="space-y-4 text-sm text-[#BDBDBD] leading-relaxed">
              <p>
                I am a Computer Science and Engineering student specializing in{' '}
                <span className="text-[#FFD600] font-semibold">Artificial Intelligence and Machine Learning</span> at{' '}
                <span className="text-white font-semibold">{about.institution}</span>.
              </p>
              <p>
                My passion lies at the intersection of{' '}
                <span className="text-white font-medium">AI, Machine Learning, and backend software development</span>.
                Rather than treating machine learning as a black box, I enjoy digging into the underlying mathematics—neural architectures, linear algebra, loss functions, and optimization algorithms—and wrapping them into useful, accessible applications.
              </p>
              <p>
                My goal is to become an{' '}
                <span className="text-[#FFD600] font-semibold">AI/ML Engineer</span> and develop affordable, useful, and responsible technology that benefits society. Whether it is predicting household energy usage or supporting farmers with intelligent agriculture tools, I focus on building practical solutions for real-world problems.
              </p>
            </div>

            {/* Passions & Technical Focus */}
            <div className="pt-6 border-t border-[#292929] space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#FFD600] font-bold">
                Passions & Technical Focus
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                {about.interests.map((interest, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#FFD600] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-white font-semibold block">{interest.title}</span>
                      <span className="text-xs text-[#BDBDBD] leading-snug">{interest.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Values */}
            <div className="pt-6 border-t border-[#292929] grid grid-cols-1 sm:grid-cols-3 gap-5">
              {about.values.map((val, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="text-xs font-mono font-bold text-[#FFD600] block">
                    0{idx + 1}. {val.title}
                  </span>
                  <p className="text-xs text-[#BDBDBD] leading-relaxed">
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
