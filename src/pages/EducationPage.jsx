import React from 'react';
import { School, Code2, Binary, Cpu } from 'lucide-react';

export default function EducationPage() {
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
    <div className="py-6 md:py-10 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-1">
            Academic Background
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Education Journey
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
            Academic qualifications from schooling in Odisha to specializing in Artificial Intelligence and Machine Learning at GIET University.
          </p>
        </div>

        {/* Highlight Score Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="by-frame by-frame-hover p-5 space-y-1">
            <span className="text-[11px] font-mono text-muted block uppercase">Undergraduate (Current)</span>
            <div className="text-2xl font-extrabold font-mono text-yellow-accent">
              8.20 <span className="text-xs font-sans text-muted">CGPA</span>
            </div>
            <p className="text-xs text-muted">
              GIET University, Gunupur (2025–2029)
            </p>
          </div>

          <div className="by-frame by-frame-hover p-5 space-y-1">
            <span className="text-[11px] font-mono text-muted block uppercase">Higher Secondary (Science)</span>
            <div className="text-2xl font-extrabold font-mono text-yellow-accent">
              84.33%
            </div>
            <p className="text-xs text-muted">
              Saraswati Science H.S.S., Cuttack (2025)
            </p>
          </div>

          <div className="by-frame by-frame-hover p-5 space-y-1">
            <span className="text-[11px] font-mono text-muted block uppercase">Secondary Education</span>
            <div className="text-2xl font-extrabold font-mono text-yellow-accent">
              74.99%
            </div>
            <p className="text-xs text-muted">
              Kalarabank High School (2023)
            </p>
          </div>
        </div>

        {/* Education Timeline */}
        <div className="relative pl-6 border-l-2 border-[#FFD600]/60 space-y-6">
          
          {/* Card 1: B.Tech */}
          <div className="relative">
            <div className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-[#FFD600] border-2 border-[var(--bg-main)]"></div>
            
            <div className="by-frame by-frame-hover p-5 sm:p-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono font-bold text-yellow-accent uppercase tracking-wider block">
                    Undergraduate • In Progress
                  </span>
                  <h2 className="text-base sm:text-lg font-bold mt-0.5">
                    B.Tech in Computer Science and Engineering (AI & ML)
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#FFD600] text-[#080808]">
                    CGPA: 8.20
                  </span>
                  <span className="text-xs font-mono text-muted">
                    2025 – 2029
                  </span>
                </div>
              </div>

              <div className="text-xs font-medium flex items-center gap-1.5">
                <School className="w-4 h-4 text-[#FFD600]" />
                <span>GIET University, Gunupur, Odisha</span>
              </div>

              <p className="text-xs text-muted leading-relaxed">
                Specializing in Artificial Intelligence and Machine Learning with core focus on neural network architectures, data science pipelines, algorithms, and practical software applications.
              </p>

              <div className="pt-2.5 border-t border-[var(--border-subtle)]">
                <span className="text-[10px] font-mono text-yellow-accent uppercase block mb-1.5 font-bold">
                  Coursework Highlights:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {["Deep Learning", "Machine Learning", "Data Structures", "Java OOP", "Python Backend", "MySQL"].map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--bg-secondary)] border border-[var(--border-subtle)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Higher Secondary */}
          <div className="relative">
            <div className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-[#FFD600]/80 border-2 border-[var(--bg-main)]"></div>
            
            <div className="by-frame by-frame-hover p-5 sm:p-6 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono font-bold text-yellow-accent uppercase tracking-wider block">
                    Higher Secondary • Science
                  </span>
                  <h3 className="text-base font-bold mt-0.5">
                    Higher Secondary Education – Science
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[var(--bg-secondary)] border border-[#FFD600]/50 text-yellow-accent">
                    84.33%
                  </span>
                  <span className="text-xs font-mono text-muted">2025</span>
                </div>
              </div>

              <div className="text-xs font-medium">
                Saraswati Science Higher Secondary School, Cuttack
              </div>

              <p className="text-xs text-muted leading-relaxed">
                Physics, Chemistry, Mathematics, and Computer Science. Graduated with 84.33% First Class distinction.
              </p>
            </div>
          </div>

          {/* Card 3: Secondary */}
          <div className="relative">
            <div className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-[#FFD600]/60 border-2 border-[var(--bg-main)]"></div>
            
            <div className="by-frame by-frame-hover p-5 sm:p-6 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono font-bold text-yellow-accent uppercase tracking-wider block">
                    Secondary Education • Matriculation
                  </span>
                  <h3 className="text-base font-bold mt-0.5">
                    Secondary Education
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[var(--bg-secondary)] border border-[#FFD600]/50 text-yellow-accent">
                    74.99%
                  </span>
                  <span className="text-xs font-mono text-muted">2023</span>
                </div>
              </div>

              <div className="text-xs font-medium">
                Kalarabank High School
              </div>

              <p className="text-xs text-muted leading-relaxed">
                Foundational sciences and mathematics with 74.99%.
              </p>
            </div>
          </div>

        </div>

        {/* Academic Coursework Pillars */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">
            Core Coursework Disciplines
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {courseworkPillars.map((pillar, idx) => (
              <div key={idx} className="by-frame by-frame-hover p-5 space-y-3">
                <div className="flex items-center gap-2 font-bold text-xs">
                  <pillar.icon className="w-4 h-4 text-[#FFD600]" />
                  <span>{pillar.category}</span>
                </div>

                <ul className="space-y-1.5 text-xs text-muted">
                  {pillar.courses.map((course, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFD600] shrink-0 mt-1.5"></span>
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
