import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Profiles from '../components/Profiles';
import ProjectDemoModal from '../components/ProjectDemoModal';
import CertificateModal from '../components/CertificateModal';
import { portfolioData } from '../data/portfolioData';
import { 
  ArrowRight, Sparkles, BookOpen, Award, FileText, 
  Mail, Code2, CheckCircle2
} from 'lucide-react';

export default function HomePage() {
  const [selectedDemoProject, setSelectedDemoProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <div className="space-y-12 sm:space-y-16 animate-in fade-in duration-200">
      
      {/* Hero Section */}
      <Hero />

      {/* Quick About Teaser */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#111726] border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2 max-w-xl text-center lg:text-left">
            <span className="text-xs font-mono uppercase text-sky-400 font-semibold tracking-wider block">
              Student Profile
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              B.Tech in Computer Science & Engineering (AI & ML)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Currently pursuing my undergraduate studies at <strong>GIET University, Gunupur</strong> with an <strong>8.20 CGPA</strong>. Passionate about machine learning pipelines, deep learning fundamentals, and building reliable Python backends.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 justify-center lg:justify-start">
              {["Python", "Machine Learning", "Deep Learning", "Data Analytics", "SQL"].map((tag, i) => (
                <span key={i} className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-[#0b0f19] text-slate-300 border border-slate-800">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <Link
              to="/about"
              className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>More About Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/education"
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-sky-400" />
              <span>Academic Timeline</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Projects Highlight */}
      <div className="relative">
        <Projects onOpenInteractiveDemo={(proj) => setSelectedDemoProject(proj)} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-4 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 hover:underline"
          >
            <span>View all project details and architecture</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Technical Skills Overview */}
      <div className="relative">
        <Skills />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-4 text-center">
          <Link
            to="/skills"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 hover:underline"
          >
            <span>Search & explore the full technical skill matrix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Certifications Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#111726] to-[#151f33] border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-[11px] font-mono text-sky-400 uppercase font-semibold">
              Verified Credentials
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              NPTEL IIT Kharagpur Elite (73%) • Deloitte Simulations • CTTC
            </h3>
            <p className="text-xs text-slate-300 max-w-xl">
              Verified certificates in Java OOP, enterprise data analytics, and cybersecurity hygiene.
            </p>
          </div>

          <Link
            to="/certificates"
            className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <Award className="w-4 h-4" />
            <span>View Certificates</span>
          </Link>
        </div>
      </div>

      {/* Profiles Snapshot */}
      <div>
        <Profiles />
      </div>

      {/* Quick Contact Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-6">
        <div className="p-8 rounded-2xl bg-[#111726] border border-slate-800 text-center space-y-3">
          <h3 className="text-xl font-bold text-white">
            Looking for an intern or eager collaborator?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
            I am actively seeking software engineering and AI/ML internship opportunities for upcoming terms.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send a Message</span>
            </Link>
            <Link
              to="/resume"
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center gap-1.5 border border-slate-700 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              <span>Check My Resume</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Project Simulator Modal */}
      {selectedDemoProject && (
        <ProjectDemoModal
          project={selectedDemoProject}
          onClose={() => setSelectedDemoProject(null)}
        />
      )}

      {/* Certificate Verification Modal */}
      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}

    </div>
  );
}
