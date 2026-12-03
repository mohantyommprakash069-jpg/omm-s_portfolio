import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Printer, Copy, Check, Award } from 'lucide-react';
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
- AI & Machine Learning: Machine Learning, Deep Learning, ANN, CNN, RNN, LSTM, GRU, Scikit-learn, TensorFlow.js, NumPy, Pandas, Matplotlib
- Data & BI: Data Preprocessing, Model Training & Evaluation, Microsoft Excel, Tableau
- Web & Database: HTML5, CSS3, React, Tailwind CSS, Chart.js, Python Backend Development, MySQL
- Tools: Git, GitHub, VS Code, Jupyter Notebook, Google Colab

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
    <div className="py-5 page-enter">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
        
        {/* Action Toolbar */}
        <div className="no-print minimal-card p-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#FFD600] font-bold block">
              Curriculum Vitae
            </span>
            <h1 className="text-base font-bold text-white">Resume (ATS Format)</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopyPlainText}
              className="px-3 py-1.5 rounded-lg bg-[#181818] border border-[#282828] hover:border-[#FFD600] text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#FFD600]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <Link
              to="/certificates"
              className="px-3 py-1.5 rounded-lg bg-[#181818] border border-[#282828] hover:border-[#FFD600] text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <Award className="w-3.5 h-3.5 text-[#FFD600]" />
              <span>Certifications</span>
            </Link>
          </div>
        </div>

        {/* ATS Resume Sheet */}
        <div className="minimal-card p-6 sm:p-8 print:bg-white print:text-black print:p-0 print:border-none">
          
          {/* Header */}
          <div className="border-b border-[#242424] print:border-black pb-4 space-y-1.5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h2 className="text-xl font-bold text-white print:text-black">{personal.name}</h2>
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
          <div className="py-3.5 border-b border-[#242424] print:border-slate-300 space-y-2">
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
          <div className="py-3.5 border-b border-[#242424] print:border-slate-300 space-y-1.5 text-xs">
            <h3 className="text-xs font-mono font-bold uppercase text-[#FFD600] print:text-black">
              Technical Skills
            </h3>
            <div>
              <strong className="text-white print:text-black">Languages: </strong>
              <span className="text-[#BDBDBD] print:text-slate-800">Python, Java, C, JavaScript, SQL, HTML, CSS</span>
            </div>
            <div>
              <strong className="text-white print:text-black">AI & ML: </strong>
              <span className="text-[#BDBDBD] print:text-slate-800">Machine Learning, Deep Learning, ANN, CNN, RNN, LSTM, GRU, Scikit-learn, TensorFlow.js, NumPy, Pandas, Matplotlib</span>
            </div>
            <div>
              <strong className="text-white print:text-black">Tools & Databases: </strong>
              <span className="text-[#BDBDBD] print:text-slate-800">MySQL, Git, GitHub, VS Code, Jupyter Notebook, Google Colab, Microsoft Excel, Tableau</span>
            </div>
          </div>

          {/* Projects */}
          <div className="py-3.5 border-b border-[#242424] print:border-slate-300 space-y-2 text-xs">
            <h3 className="text-xs font-mono font-bold uppercase text-[#FFD600] print:text-black">
              Projects
            </h3>
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-0.5">
                <div className="flex justify-between font-bold text-white print:text-black">
                  <span>{proj.title}</span>
                  <span className="font-mono text-[11px] text-[#BDBDBD] print:text-slate-700">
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
          <div className="pt-3.5 space-y-2 text-xs">
            <h3 className="text-xs font-mono font-bold uppercase text-[#FFD600] print:text-black">
              Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {certifications.map((cert) => (
                <div key={cert.id} className="p-2 rounded-lg bg-[#161616] border border-[#242424] print:bg-transparent print:p-0 print:border-none">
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
