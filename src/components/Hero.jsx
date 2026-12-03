import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section className="min-h-[calc(100vh-115px)] flex flex-col items-center justify-center text-center px-4 sm:px-6 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Minimal Availability Indicator */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#292929]">
          <span className="w-2 h-2 rounded-full bg-[#FFD600] animate-pulse"></span>
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#BDBDBD] font-medium">
            AVAILABLE FOR INTERNSHIPS & COLLABORATIONS
          </span>
        </div>

        {/* Small Refined Profile Photo */}
        <div className="flex justify-center">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#FFD600]/80 overflow-hidden bg-[#111111] shadow-[0_0_24px_rgba(255,214,0,0.12)]">
            <img
              src="/profile.jpg"
              alt={personal.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Large Bold Display Name */}
        <div className="space-y-3">
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight uppercase leading-[1.05]">
            <span className="text-white">OMM PRAKASH </span>
            <span className="text-[#FFD600]">MOHANTY</span>
          </h1>

          {/* Main Headline */}
          <p className="text-sm sm:text-base md:text-lg font-medium text-white/95 tracking-wide">
            {personal.title}
          </p>
        </div>

        {/* Short Centered Description */}
        <p className="text-xs sm:text-sm md:text-base text-[#BDBDBD] max-w-2xl mx-auto leading-relaxed">
          "{personal.tagline}"
        </p>

        {/* Three Action Buttons */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/projects"
            className="btn-yellow px-6 py-3 text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/resume"
            className="btn-outline px-6 py-3 text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <FileText className="w-4 h-4 text-[#FFD600]" />
            <span>View Resume</span>
          </Link>

          <Link
            to="/contact"
            className="btn-outline px-6 py-3 text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <Mail className="w-4 h-4 text-[#FFD600]" />
            <span>Contact Me</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
