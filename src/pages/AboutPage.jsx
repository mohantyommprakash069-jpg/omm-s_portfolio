import React from 'react';
import { Link } from 'react-router-dom';
import { 
  User, Sparkles, Target, Heart, Award, 
  MapPin, GraduationCap, ArrowRight, Code2, 
  Terminal, Cpu, Bot, BarChart3, Binary, Globe2, 
  CheckCircle2, BookOpen
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AboutPage() {
  const { personal, about, education } = portfolioData;

  const passionIcons = {
    Cpu: Cpu,
    Bot: Bot,
    Terminal: Terminal,
    BarChart3: BarChart3,
    Binary: Binary,
    Globe2: Globe2
  };

  return (
    <div className="py-8 md:py-14 animate-in fade-in duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block mb-1">
            About Me
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Engineering Journey & Ambitions
          </h1>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            I'm a B.Tech Computer Science & Engineering student specializing in AI & Machine Learning at GIET University, Gunupur.
          </p>
        </div>

        {/* Profile Card & Bio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left: Summary Card */}
          <div className="md:col-span-5 rounded-2xl bg-[#111726] border border-slate-800 p-6 space-y-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-mono font-bold text-base shadow-sm">
                OPM
              </div>
              <div>
                <h2 className="text-base font-bold text-white">
                  {personal.name}
                </h2>
                <p className="text-xs text-sky-400">
                  B.Tech CSE (AI & ML)
                </p>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" />
                  <span>Odisha, India</span>
                </div>
              </div>
            </div>

            {/* Mission Statement */}
            <div className="p-3.5 rounded-xl bg-[#0b0f19] border border-slate-800 text-xs text-slate-300 leading-relaxed">
              <span className="block font-bold text-sky-400 text-[10px] uppercase font-mono mb-1">
                My Career Goal
              </span>
              "{personal.goal}"
            </div>

            {/* Academic Summary */}
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-500">University</span>
                <span className="font-semibold text-white">GIET University, Gunupur</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-500">Degree Tenure</span>
                <span className="font-semibold text-white">2025 – 2029</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">Current CGPA</span>
                <span className="font-mono font-bold text-emerald-400">8.20</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <Link
                to="/projects"
                className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Narrative Story */}
          <div className="md:col-span-7 rounded-2xl bg-[#111726] border border-slate-800 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-white">
              My Story & Background
            </h2>

            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed space-y-3">
              <p>
                I am a passionate Computer Science and Engineering student specializing in <strong>Artificial Intelligence and Machine Learning</strong> at <strong>GIET University, Gunupur</strong>.
              </p>
              <p>
                My passion lies at the intersection of AI, Machine Learning, and backend software development. Rather than treating machine learning as a black box, I enjoy digging into the underlying mathematics—neural architectures, linear algebra, loss functions, and optimization algorithms—and wrapping them into useful, accessible applications.
              </p>
              <p>
                My goal is to grow into an <strong>AI/ML Engineer</strong> and develop affordable, useful, and responsible technology that benefits society. Whether it is predicting household energy usage to optimize power consumption or helping farmers diagnose crop diseases, I believe the best engineering is built to solve everyday real-world problems.
              </p>
            </div>

            {/* Core Values */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-slate-800">
              {about.values.map((val, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#0b0f19] border border-slate-800/80 space-y-1">
                  <div className="text-sky-400 font-bold text-xs font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>{val.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 6 Areas of Technical Passion */}
        <div className="space-y-5">
          <div>
            <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block mb-1">
              What I Am Passionate About
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Areas of Focus & Deep Interest
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {about.interests.map((interest, idx) => {
              const IconComp = passionIcons[interest.icon] || Cpu;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#111726] border border-slate-800 p-5 space-y-2.5 hover:border-slate-700 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-white">
                    {interest.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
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
