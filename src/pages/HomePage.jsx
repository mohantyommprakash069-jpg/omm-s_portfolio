import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Profiles from '../components/Profiles';
import ProjectDemoModal from '../components/ProjectDemoModal';
import CertificateModal from '../components/CertificateModal';
import { ArrowRight, BookOpen, Award, Mail, FileText } from 'lucide-react';

export default function HomePage() {
  const [selectedDemoProject, setSelectedDemoProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <div className="space-y-8 sm:space-y-10 page-enter">
      
      {/* Hero Section (Compact to fit 1 laptop screen) */}
      <Hero />

      {/* Quick About Teaser */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="by-frame by-frame-hover p-5 sm:p-7 flex flex-col lg:flex-row items-center justify-between gap-5">
          <div className="space-y-2 max-w-xl text-center lg:text-left">
            <span className="text-[11px] font-mono uppercase text-yellow-accent font-bold tracking-wider block">
              Student Profile
            </span>
            <h2 className="text-lg sm:text-xl font-bold">
              B.Tech in Computer Science & Engineering (AI & ML)
            </h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Currently pursuing my undergraduate studies at <strong className="text-[var(--text-main)]">GIET University, Gunupur</strong> with an <strong className="text-yellow-accent">8.20 CGPA</strong>. Passionate about machine learning pipelines, deep learning fundamentals, and building reliable Python backends.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1 justify-center lg:justify-start">
              {["Python", "Machine Learning", "Deep Learning", "Data Analytics", "SQL"].map((tag, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--bg-secondary)] border border-[#FFD600]/40"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <Link
              to="/about"
              className="px-4 py-2 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>More About Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/education"
              className="px-4 py-2 rounded-full bg-[var(--bg-secondary)] hover:border-[#FFD600] font-semibold text-xs flex items-center justify-center gap-1.5 border border-[var(--border-subtle)] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-yellow-accent" />
              <span>Academic Timeline</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Projects Highlight */}
      <div>
        <Projects onOpenInteractiveDemo={(proj) => setSelectedDemoProject(proj)} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-accent hover:underline"
          >
            <span>Open full Projects view</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Technical Skills Overview */}
      <div>
        <Skills />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center flex flex-wrap justify-center gap-5">
          <Link
            to="/skills"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-accent hover:underline"
          >
            <span>Explore full Skills matrix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/technical-stack"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-accent hover:underline"
          >
            <span>Open Technical Stack grid</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Certifications Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="by-frame by-frame-hover p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[11px] font-mono text-yellow-accent uppercase font-bold">
              Verified Credentials
            </span>
            <h3 className="text-base sm:text-lg font-bold">
              NPTEL IIT Kharagpur Elite (73%) • Deloitte Simulations • CTTC
            </h3>
            <p className="text-xs text-muted max-w-xl">
              Verified certificates in Java OOP, enterprise data analytics, and cybersecurity hygiene.
            </p>
          </div>

          <Link
            to="/certificates"
            className="px-4 py-2 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] font-bold text-xs flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <Award className="w-4 h-4" />
            <span>View Certifications</span>
          </Link>
        </div>
      </div>

      {/* Coding Profiles Snapshot */}
      <div>
        <Profiles />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <Link
            to="/coding-profile"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-yellow-accent hover:underline"
          >
            <span>View Coding Profile page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Quick Contact Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <div className="by-frame p-6 sm:p-8 text-center space-y-3">
          <h3 className="text-lg sm:text-xl font-bold">
            Looking for an intern or eager collaborator?
          </h3>
          <p className="text-xs sm:text-sm text-muted max-w-lg mx-auto leading-relaxed">
            I am actively seeking software engineering and AI/ML internship opportunities for upcoming terms.
          </p>
          <div className="pt-1 flex flex-wrap justify-center gap-2.5">
            <Link
              to="/contact"
              className="px-5 py-2 rounded-full bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send a Message</span>
            </Link>
            <Link
              to="/resume"
              className="px-5 py-2 rounded-full bg-[var(--bg-secondary)] hover:border-[#FFD600] font-semibold text-xs flex items-center gap-1.5 border border-[var(--border-subtle)] transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-yellow-accent" />
              <span>Check My Resume</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Project Details / Demo Modal */}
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
