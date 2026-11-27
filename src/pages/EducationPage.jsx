import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, GraduationCap, School, CheckCircle2, 
  Award, ArrowRight, Code2, Binary, Cpu
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function EducationPage() {
  const { education } = portfolioData;

  const courseworkPillars = [
    {
      category: "Computer Science Core",
      icon: Code2,
      courses: [
        "Data Structures & Algorithms (DSA)",
        "Object-Oriented Programming (Java & Python)",
        "Database Management Systems (MySQL)",
        "Operating Systems Fundamentals"
      ]
    },
    {
      category: "AI & Machine Learning",
      icon: Cpu,
      courses: [
        "Foundations of Machine Learning",
        "Neural Networks & Deep Learning (ANN, CNN, RNN)",
        "Data Preprocessing & Feature Engineering",
        "Model Training & Evaluation Metrics"
      ]
    },
    {
      category: "Mathematics & Analytics",
      icon: Binary,
      courses: [
        "Linear Algebra & Matrix Operations",
        "Multivariable Calculus & Optimization",
        "Probability & Statistics",
        "Vectorized Scientific Computing (NumPy/Pandas)"
      ]
    }
  ];

  return (
    <div className="py-8 md:py-14 animate-in fade-in duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block mb-1">
            Academic Background
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Education Journey
          </h1>
          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
            Academic qualifications from schooling in Odisha to specializing in Artificial Intelligence and Machine Learning at GIET University.
          </p>
        </div>

        {/* Highlight Score Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#111726] border border-slate-800 space-y-1">
            <span className="text-[11px] font-mono text-slate-400 block uppercase">Undergraduate (Current)</span>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              8.20 <span className="text-xs font-sans text-slate-400">CGPA</span>
            </div>
            <p className="text-xs text-slate-300">
              GIET University, Gunupur (2025–2029)
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#111726] border border-slate-800 space-y-1">
            <span className="text-[11px] font-mono text-slate-400 block uppercase">Higher Secondary (Science)</span>
            <div className="text-2xl font-bold font-mono text-white">
              84.33%
            </div>
            <p className="text-xs text-slate-300">
              Saraswati Science H.S.S., Cuttack (2025)
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#111726] border border-slate-800 space-y-1">
            <span className="text-[11px] font-mono text-slate-400 block uppercase">Secondary Education</span>
            <div className="text-2xl font-bold font-mono text-white">
              74.99%
            </div>
            <p className="text-xs text-slate-300">
              Kalarabank High School (2023)
            </p>
          </div>
        </div>

        {/* Education Timeline */}
        <div className="space-y-6">
          <div className="relative pl-6 border-l-2 border-slate-800 space-y-8">
            
            {/* Card 1: B.Tech */}
            <div className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-[#0b0f19]"></div>
              
              <div className="rounded-2xl bg-[#111726] border border-slate-800 p-6 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-sky-400 uppercase tracking-wider block">
                      Undergraduate • In Progress
                    </span>
                    <h2 className="text-lg font-bold text-white mt-0.5">
                      B.Tech in Computer Science and Engineering (AI & ML)
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-800">
                      CGPA: 8.20
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      2025 – 2029
                    </span>
                  </div>
                </div>

                <div className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                  <School className="w-4 h-4 text-sky-400" />
                  <span>GIET University, Gunupur, Odisha</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Specializing in Artificial Intelligence and Machine Learning with core focus on neural network architectures, data science pipelines, algorithms, and practical software applications.
                </p>

                <div className="pt-2 border-t border-slate-800">
                  <span className="text-[11px] font-mono text-slate-400 uppercase block mb-1.5">
                    Coursework Highlights:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {["Deep Learning", "Machine Learning", "Data Structures", "Java OOP", "Python Backend", "MySQL"].map((item, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#0b0f19] text-slate-300 border border-slate-800">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Higher Secondary */}
            <div className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-600 border-2 border-[#0b0f19]"></div>
              
              <div className="rounded-2xl bg-[#111726] border border-slate-800 p-6 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                      Higher Secondary • Science
                    </span>
                    <h3 className="text-base font-bold text-white mt-0.5">
                      Higher Secondary Education – Science
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-[#0b0f19] text-slate-200 border border-slate-800">
                      84.33%
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      2025
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-400">
                  Saraswati Science Higher Secondary School, Cuttack
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Physics, Chemistry, Mathematics, and Computer Science. Graduated with 84.33% First Class distinction.
                </p>
              </div>
            </div>

            {/* Card 3: Secondary */}
            <div className="relative group">
              <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-600 border-2 border-[#0b0f19]"></div>
              
              <div className="rounded-2xl bg-[#111726] border border-slate-800 p-6 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                      Secondary Education • Matriculation
                    </span>
                    <h3 className="text-base font-bold text-white mt-0.5">
                      Secondary Education
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-[#0b0f19] text-slate-200 border border-slate-800">
                      74.99%
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      2023
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-400">
                  Kalarabank High School
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Foundational sciences and mathematics with 74.99%.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Academic Coursework Pillars */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">
            Core Coursework Disciplines
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {courseworkPillars.map((pillar, idx) => (
              <div key={idx} className="rounded-2xl bg-[#111726] border border-slate-800 p-5 space-y-3">
                <div className="flex items-center gap-2 text-white font-bold text-xs">
                  <pillar.icon className="w-4 h-4 text-sky-400" />
                  <span>{pillar.category}</span>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-300">
                  {pillar.courses.map((course, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0 mt-1.5"></span>
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
