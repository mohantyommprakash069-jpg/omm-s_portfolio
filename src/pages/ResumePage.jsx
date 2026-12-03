import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Printer, Copy, Check, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumePage() {
  const { personal, education, projects, certifications } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyPlainText = () => {
    const plainResume = `
${personal.name}
${personal.title}
Location: ${personal.location} | Email: ${personal.email}
GitHub: ${personal.githubUrl} | LinkedIn: ${personal.linkedinUrl}

OBJECTIVE:
"${personal.tagline}"

EDUCATION:
- B.Tech in CSE (AI & ML) - GIET University, Gunupur (2025–2029) | CGPA: 8.20
- Higher Secondary Education (Science) - Saraswati Science H.S.S., Cuttack (2025) | 84.33%
- Secondary Education - Kalarabank High School (2023) | 74.99%

TECHNICAL SKILLS:
- Programming Languages: Python, Java, C, JavaScript, SQL, HTML, CSS
- AI & Machine Learning: Machine Learning, Deep Learning, ANN, CNN, RNN, LSTM, GRU, Generative AI, LLMs, LangChain, RAG, Scikit-learn, TensorFlow.js
- Data Science & Analytics: NumPy, Pandas, Matplotlib, Data Preprocessing, Model Training & Evaluation, Microsoft Excel, Tableau
- Web & Backend: HTML5, CSS3, React, Tailwind CSS, Chart.js, Python Backend Development, Flask/FastAPI
- Databases & Tools: MySQL, Vector Database, Git, GitHub, VS Code, Jupyter Notebook, Google Colab

PROJECTS:
1. Smart Home Energy Consumption Predictor (Python, Scikit-learn, Chart.js)
2. Krishi Mitra – Smart Agriculture Platform (HTML, CSS, JavaScript, AI/ML, TensorFlow.js)
3. Student Performance Analysis (Python, Pandas, Matplotlib, Microsoft Excel, Tableau)
4. NexaAI – All-in-One Generative AI Assistant (Python, Generative AI, LLMs, LangChain, RAG, Vector Database, Flask/FastAPI)

CERTIFICATIONS:
- NPTEL Programming in Java – IIT Kharagpur (Elite, 73%)
- Deloitte Data Analytics Job Simulation
- Deloitte Cybersecurity Job Simulation
- Data Analytics Training – CTTC Bhubaneswar
    `.trim();

    navigator.clipboard.writeText(plainResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="py-10 md:py-14 page-enter">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Header & Action Toolbar */}
        <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#292929]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFD600] font-semibold block mb-2">
              Curriculum Vitae
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight uppercase">
              <span className="text-white">ATS </span>
              <span className="text-[#FFD600]">RESUME</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopyPlainText}
              className="btn-outline px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#FFD600]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="btn-yellow px-4 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <Link
              to="/certificates"
              className="btn-outline px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
            >
              <Award className="w-3.5 h-3.5 text-[#FFD600]" />
              <span>Certifications</span>
            </Link>
          </div>
        </div>

        {/* ATS Resume Sheet */}
        <div className="surface-panel p-6 sm:p-10 print:bg-white print:text-black print:p-0 print:border-none">
          
          {/* Header */}
          <div className="border-b border-[#292929] print:border-black pb-4 space-y-1.5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h2 className="font-display text-2xl font-bold text-white print:text-black">{personal.name}</h2>
              <span className="text-xs font-mono text-[#FFD600] print:text-slate-800 font-semibold">
                B.Tech CSE (AI & ML)
              </span>
            </div>

            <p className="text-xs text-[#BDBDBD] print:text-slate-800">{personal.title}</p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#BDBDBD] print:text-slate-700 font-mono">
              <span>{personal.location}</span>
              <span>•</span>
              <a href={`mailto:${personal.email}`} className="text-[#FFD600] print:text-black hover:underline">{personal.email}</a>
              <span>•</span>
              <a href={personal.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">github.com/{personal.githubUsername}</a>
              <span>•</span>
              <a href={personal.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
            </div>
          </div>

          {/* Education */}
          <div className="py-4 border-b border-[#292929] print:border-slate-300 space-y-2.5">
            <h3 className="text-xs font-mono font-bold uppercase text-[#FFD600] print:text-black">
              Education
            </h3>
            <div className="space-y-2 text-xs">
              {education.map((edu) => (
                <div key={edu.id} className="space-y-0.5">
                  <div className="flex justify-between font-bold text-white print:text-black">
                    <span>{edu.degree}</span>
                    <span className="font-mono text-[#BDBDBD] print:text-slate-700">{edu.period}</span>
                  </div>
                  <div className="flex justify-between text-[#BDBDBD] print:text-slate-700">
                    <span>{edu.institution}</span>
                    <span className="font-mono font-bold text-[#FFD600] print:text-black">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="py-4 border-b border-[#292929] print:border-slate-300 space-y-1.5 text-xs">
            <h3 className="text-xs font-mono font-bold uppercase text-[#FFD600] print:text-black">
              Technical Skills
            </h3>
            <div>
              <strong className="text-white print:text-black">Languages: </strong>
              <span className="text-[#BDBDBD] print:text-slate-800">Python, Java, C, JavaScript, SQL, HTML, CSS</span>
            </div>
            <div>
              <strong className="text-white print:text-black">AI &amp; ML: </strong>
              <span className="text-[#BDBDBD] print:text-slate-800">Machine Learning, Deep Learning, ANN, CNN, RNN, LSTM, GRU, Generative AI, LLMs, LangChain, RAG, Scikit-learn, TensorFlow.js</span>
            </div>
            <div>
              <strong className="text-white print:text-black">Data, Databases &amp; Tools: </strong>
              <span className="text-[#BDBDBD] print:text-slate-800">NumPy, Pandas, Matplotlib, Microsoft Excel, Tableau, MySQL, Vector Database, Git, GitHub, VS Code, Jupyter Notebook, Google Colab</span>
            </div>
          </div>

          {/* Projects */}
          <div className="py-4 border-b border-[#292929] print:border-slate-300 space-y-2.5 text-xs">
            <h3 className="text-xs font-mono font-bold uppercase text-[#FFD600] print:text-black">
              Projects
            </h3>
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-0.5">
                <div className="flex justify-between font-bold text-white print:text-black gap-2">
                  <span>{proj.title}</span>
                  <span className="font-mono text-[11px] text-[#BDBDBD] print:text-slate-700 shrink-0">
                    {proj.technologies.slice(0, 4).join(', ')}
                  </span>
                </div>
                <p className="text-[#BDBDBD] print:text-slate-800 leading-relaxed">
                  {proj.summary}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="pt-4 space-y-2 text-xs">
            <h3 className="text-xs font-mono font-bold uppercase text-[#FFD600] print:text-black">
              Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {certifications.map((cert) => (
                <div key={cert.id} className="p-2.5 rounded-lg bg-[#161616] border border-[#292929] print:bg-transparent print:p-0 print:border-none">
                  <div className="font-bold text-white print:text-black">{cert.title}</div>
                  <div className="text-[11px] text-[#BDBDBD] print:text-slate-700">
                    {cert.issuer} • <span className="text-[#FFD600] print:text-black font-semibold font-mono">{cert.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
