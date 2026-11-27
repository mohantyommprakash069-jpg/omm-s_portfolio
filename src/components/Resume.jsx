import React, { useState } from 'react';
import { 
  FileText, Download, Printer, Eye, CheckCircle2, 
  ExternalLink, Sparkles, Copy, Check, ShieldCheck, Mail, MapPin, Phone 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Resume({ setActivePage, onOpenCertificates }) {
  const { personal, education, skillCategories, projects, certifications } = portfolioData;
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

OBJECTIVE & GOAL:
"${personal.tagline}"
${personal.goal}

EDUCATION:
- B.Tech in CSE (AI & ML) - GIET University, Gunupur (2025–2029) | CGPA: 8.20
- Higher Secondary Education (Science) - Saraswati Science Higher Secondary School, Cuttack (2025) | 84.33%
- Secondary Education - Kalarabank High School (2023) | 74.99%

TECHNICAL SKILLS:
- Programming Languages: Python, Java, C, JavaScript, SQL, HTML, CSS
- AI & Machine Learning: Machine Learning, Deep Learning, ANN, CNN, RNN, LSTM, GRU, Data Preprocessing, Model Training & Evaluation
- Data Analytics: NumPy, Pandas, Matplotlib, Microsoft Excel, Tableau
- Web & Backend: HTML, CSS, JavaScript, Python Backend Development
- Database & Tools: MySQL, Git, GitHub, VS Code, Jupyter Notebook, Google Colab

FEATURED PROJECTS:
1. Smart Home Energy Consumption Predictor
   - Tech: Python, Pandas, NumPy, Scikit-learn, HTML, CSS, JavaScript, Chart.js
   - ML regression model analyzing smart-meter data to forecast energy consumption.
2. Smart Farming / Agri-Tech Website
   - Tech: HTML, CSS, JavaScript, Python
   - Integrated platform for crop/seed recommendations, plant disease detection, and mandi rates.
3. Student Performance Analysis
   - Tech: Python, Pandas, Matplotlib, Microsoft Excel, Tableau
   - Comprehensive exploratory analytics dashboard detecting student performance factors.

CERTIFICATIONS & SIMULATIONS:
- NPTEL Programming in Java – IIT Kharagpur (Elite Certificate, 73%)
- Deloitte Data Analytics Job Simulation
- Deloitte Cyber Job Simulation
- Data Analytics Training – CTTC Bhubaneswar
    `.trim();

    navigator.clipboard.writeText(plainResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 no-print">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 border border-brand-200 dark:border-brand-800 mb-3">
            <FileText className="w-3.5 h-3.5 text-brand-500" />
            <span>Document Hub</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Curriculum Vitae & Resume
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            A comprehensive, verified summary of academic qualifications, AI/ML skill stack, and software development projects.
          </p>
        </div>

        {/* Action Toolbar */}
        <div className="no-print mb-8 p-4 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Version: Latest ATS-Formatted Draft</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Copy Plain Text */}
            <button
              onClick={handleCopyPlainText}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-navy-800 dark:hover:bg-navy-700 text-slate-800 dark:text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
              title="Copy plain text for ATS portals"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied to Clipboard!" : "Copy Text"}</span>
            </button>

            {/* Print / Save to PDF */}
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-black dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>

            {/* View Certificates Link */}
            <button
              onClick={() => setActivePage('certificates')}
              className="px-4 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 dark:bg-brand-950/70 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-brand-500" />
              <span>View Certificates</span>
            </button>
          </div>
        </div>

        {/* Formatted Resume Sheet (Paper Style) */}
        <div className="rounded-3xl bg-white text-slate-900 p-8 sm:p-12 shadow-xl border border-slate-200/90 font-sans print:border-none print:shadow-none print:p-0">
          
          {/* Resume Header */}
          <div className="border-b-2 border-slate-900 pb-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                  {personal.name}
                </h1>
                <p className="text-sm font-semibold text-brand-700 mt-1">
                  {personal.title}
                </p>
              </div>

              <div className="text-xs space-y-1 text-slate-600 sm:text-right font-mono">
                <div className="flex items-center sm:justify-end gap-1.5">
                  <MapPin className="w-3 h-3 text-brand-600" />
                  <span>{personal.location}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Mail className="w-3 h-3 text-brand-600" />
                  <span>{personal.email}</span>
                </div>
                <div>
                  <a href={personal.githubUrl} className="text-brand-700 hover:underline">
                    github.com/{personal.githubUsername}
                  </a>
                </div>
              </div>
            </div>

            {/* Executive Statement */}
            <p className="mt-4 text-xs text-slate-700 leading-relaxed italic">
              "{personal.tagline}"
            </p>
          </div>

          {/* Education Section */}
          <div className="mb-6">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="text-xs">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{edu.degree}</span>
                    <span className="font-mono">{edu.period}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 mt-0.5">
                    <span>{edu.institution}</span>
                    <span className="font-semibold text-brand-800">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Section */}
          <div className="mb-6">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3">
              Technical Proficiencies
            </h2>
            <div className="space-y-1.5 text-xs text-slate-800">
              <div>
                <strong className="font-semibold text-slate-900">Programming Languages: </strong>
                <span>Python, Java, C, JavaScript, SQL, HTML, CSS</span>
              </div>
              <div>
                <strong className="font-semibold text-slate-900">AI & Machine Learning: </strong>
                <span>Machine Learning, Deep Learning, Artificial Neural Networks (ANN), CNN, RNN, LSTM, GRU, Data Preprocessing, Model Evaluation</span>
              </div>
              <div>
                <strong className="font-semibold text-slate-900">Data Analytics: </strong>
                <span>NumPy, Pandas, Matplotlib, Microsoft Excel (Dashboards, Slicers), Tableau</span>
              </div>
              <div>
                <strong className="font-semibold text-slate-900">Web & Backend: </strong>
                <span>HTML5, CSS3, Modern JavaScript, Python Backend Development</span>
              </div>
              <div>
                <strong className="font-semibold text-slate-900">Developer Tools: </strong>
                <span>MySQL, Git, GitHub, VS Code, Jupyter Notebook, Google Colab</span>
              </div>
            </div>
          </div>

          {/* Featured Projects Section */}
          <div className="mb-6">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3">
              Key Projects
            </h2>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id} className="text-xs">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span className="text-sm text-brand-900">{proj.title}</span>
                    <span className="text-[11px] font-mono font-normal text-slate-500">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-slate-700 mt-1 leading-relaxed">
                    {proj.summary}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-1 text-[11px] text-slate-600 font-mono">
                    <strong className="text-slate-800">Tech:</strong> {proj.technologies.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-3">
              Certifications & Simulations
            </h2>
            <div className="space-y-2 text-xs">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-900">{cert.title}</span>
                    <span className="text-slate-600"> – {cert.issuer}</span>
                    <span className="text-brand-700 font-semibold ml-2">({cert.score})</span>
                  </div>
                  <span className="font-mono text-slate-500 text-[11px] shrink-0 ml-2">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
