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
    <div className="space-y-8 sm:space-y-12 page-enter pb-10">
      
      {/* Hero Section */}
      <Hero />

      {/* Quick About Teaser */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="minimal-card minimal-card-hover p-6 flex flex-col lg:flex-row items-center justify-between gap-5">
          <div className="space-y-2 max-w-xl text-center lg:text-left">
            <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold tracking-wider block">
              Student Profile
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              B.Tech in Computer Science & Engineering (AI & ML)
            </h2>
            <p className="text-xs sm:text-sm text-[#BDBDBD] leading-relaxed">
              Currently pursuing my undergraduate studies at <strong className="text-white">GIET University, Gunupur</strong> with an <strong className="text-[#FFD600]">8.20 CGPA</strong>. Passionate about machine learning pipelines, deep learning fundamentals, and building reliable Python backends.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1 justify-center lg:justify-start">
              {["Python", "Generative AI", "Machine Learning", "Deep Learning", "Data Analytics"].map((tag, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#181818] text-[#BDBDBD] border border-[#262626]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <Link
              to="/about"
              className="px-4 py-2 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>More About Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/education"
              className="px-4 py-2 rounded-lg bg-[#181818] hover:border-[#FFD600] text-white font-semibold text-xs flex items-center justify-center gap-1.5 border border-[#262626] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#FFD600]" />
              <span>Academic Timeline</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Projects Highlight */}
      <div>
        <Projects onOpenInteractiveDemo={(proj) => setSelectedDemoProject(proj)} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center mt-2">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFD600] hover:underline"
          >
            <span>Open full Projects view</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Skills & Technical Stack Overview */}
      <div>
        <Skills />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center mt-2">
          <Link
            to="/skills"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFD600] hover:underline"
          >
            <span>Open Skills & Technical Stack page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Certifications Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="minimal-card minimal-card-hover p-6 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[11px] font-mono text-[#FFD600] uppercase font-bold">
              Verified Credentials
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white">
              NPTEL IIT Kharagpur Elite (73%) • Deloitte Simulations • CTTC
            </h3>
            <p className="text-xs text-[#BDBDBD] max-w-xl">
              Verified certificates in Java OOP, enterprise data analytics, and cybersecurity hygiene.
            </p>
          </div>

          <Link
            to="/certificates"
            className="px-4 py-2 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] font-bold text-xs flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <Award className="w-4 h-4" />
            <span>View Certifications</span>
          </Link>
        </div>
      </div>

      {/* Coding Profiles Snapshot */}
      <Profiles />

      {/* Quick Contact Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="minimal-card p-6 sm:p-8 text-center space-y-3">
          <h3 className="text-lg sm:text-xl font-bold text-white">
            Looking for an intern or eager collaborator?
          </h3>
          <p className="text-xs sm:text-sm text-[#BDBDBD] max-w-lg mx-auto leading-relaxed">
            I am actively seeking software engineering and AI/ML internship opportunities for upcoming terms.
          </p>
          <div className="pt-1 flex flex-wrap justify-center gap-2.5">
            <Link
              to="/contact"
              className="px-5 py-2 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact Me</span>
            </Link>
            <Link
              to="/resume"
              className="px-5 py-2 rounded-lg bg-[#181818] hover:border-[#FFD600] text-white font-semibold text-xs flex items-center gap-1.5 border border-[#262626] transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#FFD600]" />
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
