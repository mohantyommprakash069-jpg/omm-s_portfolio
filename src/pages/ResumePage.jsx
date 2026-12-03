import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Printer, Copy, Check, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumePage() {
  const { personal, education, projects, certifications } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [downloadToast, setDownloadToast] = useState(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = (docType) => {
    setDownloadToast(`Preparing ${docType} for download.`);
    setTimeout(() => {
      setDownloadToast(null);
    }, 3500);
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
- AI & Machine Learning: Machine Learning, Deep Learning, ANN, CNN, RNN, LSTM, GRU, Data Preprocessing, Model Training & Evaluation
- Data Analytics: NumPy, Pandas, Matplotlib, Microsoft Excel, Tableau
- Web & Backend: HTML, CSS, JavaScript, Python Backend Development
- Database & Tools: MySQL, Git, GitHub, VS Code, Jupyter Notebook, Google Colab

PROJECTS:
1. Smart Home Energy Consumption Predictor (Python, Scikit-learn, Chart.js)
2. Krishi Mitra – Smart Agriculture Platform (HTML, CSS, JavaScript, AI/ML, TensorFlow.js)
3. Student Performance Analysis (Python, Pandas, Matplotlib, Microsoft Excel, Tableau)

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
    <div className="py-6 md:py-10 page-enter">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-5">
        
        {/* Header */}
        <div className="max-w-2xl no-print">
          <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block mb-1">
            Documents
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            Resume & Curriculum Vitae
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
            Standard ATS-ready student resume for software engineering internships and AI/ML apprenticeships.
          </p>
        </div>

        {/* Download Toast */}
        {downloadToast && (
          <div className="no-print by-frame p-3 text-xs flex items-center justify-between">
            <span>{downloadToast}</span>
            <button onClick={() => setDownloadToast(null)} className="text-yellow-accent font-bold">✕</button>
          </div>
        )}

        {/* Action Toolbar */}
        <div className="no-print by-frame p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="text-xs font-mono text-muted">
            Student ATS Format • Updated 2026
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopyPlainText}
              className="px-3 py-1.5 rounded-full bg-[var(--bg-secondary)] hover:border-[#FFD600] text-xs font-medium flex items-center gap-1.5 transition-colors border border-[var(--border-subtle)]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#FFD600]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied!" : "Copy Text"}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-full bg-[var(--bg-secondary)] hover:border-[#FFD600] text-xs font-medium flex items-center gap-1.5 transition-colors border border-[var(--border-subtle)]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={() => handleDownload("Resume (PDF)")}
              className="px-3.5 py-1.5 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>

            <Link
              to="/certificates"
              className="px-3 py-1.5 rounded-full bg-[var(--bg-secondary)] hover:border-[#FFD600] text-xs font-medium flex items-center gap-1.5 border border-[var(--border-subtle)]"
            >
              <Award className="w-3.5 h-3.5 text-yellow-accent" />
              <span>Certifications</span>
            </Link>
          </div>
        </div>

        {/* ATS Resume Sheet (Screen & Print) */}
        <div className="by-frame p-6 sm:p-10 print:bg-white print:text-black print:p-0 print:border-none">
          
          {/* Header */}
          <div className="border-b border-[var(--border-subtle)] print:border-black pb-4 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h2 className="text-2xl font-bold print:text-black">{personal.name}</h2>
              <span className="text-xs font-mono text-yellow-accent print:text-slate-800 font-semibold">
                B.Tech CSE (AI & ML)
              </span>
            </div>

            <p className="text-xs text-muted print:text-slate-800">{personal.title}</p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted print:text-slate-700 font-mono">
              <span>{personal.location}</span>
              <span>•</span>
              <a href={`mailto:${personal.email}`} className="text-yellow-accent print:text-black hover:underline">{personal.email}</a>
              <span>•</span>
              <a href={personal.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">github.com/{personal.githubUsername}</a>
              <span>•</span>
              <a href={personal.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
            </div>
          </div>

          {/* Objective */}
          <div className="py-4 border-b border-[var(--border-subtle)] print:border-slate-300 space-y-1">
            <h3 className="text-xs font-mono font-bold uppercase text-yellow-accent print:text-black">
              Objective
            </h3>
            <p className="text-xs text-muted print:text-slate-800 leading-relaxed">
              Aspiring AI/ML Engineer and Python developer seeking software engineering internships. Passionate about machine learning pipelines, deep neural architectures, and software engineering to develop affordable, useful, technology.
            </p>
          </div>

          {/* Education */}
          <div className="py-4 border-b border-[var(--border-subtle)] print:border-slate-300 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase text-yellow-accent print:text-black">
              Education
            </h3>
            
            <div className="space-y-2.5 text-xs">
              {education.map((edu) => (
                <div key={edu.id} className="space-y-0.5">
                  <div className="flex justify-between font-bold print:text-black">
                    <span>{edu.degree}</span>
                    <span className="font-mono text-muted print:text-slate-700">{edu.period}</span>
                  </div>
                  <div className="flex justify-between text-muted print:text-slate-700">
                    <span>{edu.institution}</span>
                    <span className="font-mono font-bold text-yellow-accent print:text-black">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="py-4 border-b border-[var(--border-subtle)] print:border-slate-300 space-y-2">
            <h3 className="text-xs font-mono font-bold uppercase text-yellow-accent print:text-black">
              Technical Skills
            </h3>

            <div className="space-y-1.5 text-xs">
              <div>
                <strong className="print:text-black">Languages: </strong>
                <span className="text-muted print:text-slate-800">Python, Java, C, JavaScript, SQL, HTML, CSS</span>
              </div>
              <div>
                <strong className="print:text-black">AI & ML: </strong>
                <span className="text-muted print:text-slate-800">Machine Learning, Deep Learning, ANN, CNN, RNN, LSTM, GRU, Data Preprocessing, Model Training</span>
              </div>
              <div>
                <strong className="print:text-black">Data Analytics: </strong>
                <span className="text-muted print:text-slate-800">NumPy, Pandas, Matplotlib, Microsoft Excel, Tableau</span>
              </div>
              <div>
                <strong className="print:text-black">Tools: </strong>
                <span className="text-muted print:text-slate-800">MySQL, Git, GitHub, VS Code, Jupyter Notebook, Google Colab</span>
              </div>
            </div>
          </div>

          {/* Projects */}
          <div className="py-4 border-b border-[var(--border-subtle)] print:border-slate-300 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase text-yellow-accent print:text-black">
              Key Projects
            </h3>

            <div className="space-y-3 text-xs">
              {projects.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex justify-between font-bold print:text-black">
                    <span>{proj.title}</span>
                    <span className="font-mono text-[11px] text-muted print:text-slate-700">
                      {proj.technologies.slice(0, 4).join(', ')}
                    </span>
                  </div>
                  <p className="text-muted print:text-slate-800 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="pt-4 space-y-2">
            <h3 className="text-xs font-mono font-bold uppercase text-yellow-accent print:text-black">
              Certifications & Simulations
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {certifications.map((cert) => (
                <div key={cert.id} className="by-secondary-box p-2.5 print:bg-transparent print:p-0 print:border-none">
                  <div className="font-bold print:text-black">{cert.title}</div>
                  <div className="text-[11px] text-muted print:text-slate-700">
                    {cert.issuer} • <span className="text-yellow-accent print:text-black font-semibold font-mono">{cert.score}</span>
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
