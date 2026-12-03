import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Copy, Check, ExternalLink, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { LinkedinIcon, GithubIcon } from '../components/BrandIcons';

export default function ContactPage() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-12 md:py-20 page-enter">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Large Minimal Heading */}
        <div className="pb-6 border-b border-[#292929] space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFD600] font-semibold block">
            Open to Internships & Collaborations
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight uppercase">
            <span className="text-white">LET&apos;S </span>
            <span className="text-[#FFD600]">CONNECT</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#BDBDBD] max-w-xl leading-relaxed">
            Reach out directly for software engineering internships, AI/ML projects, data analytics roles, or collaboration.
          </p>
        </div>

        {/* Clean Contact Details & Action Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="surface-panel p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                <span>Direct Email</span>
              </span>
              <button
                onClick={handleCopyEmail}
                className="px-2.5 py-1 rounded-md bg-[#161616] border border-[#292929] hover:border-[#FFD600] text-[11px] text-white inline-flex items-center gap-1 transition-colors"
              >
                {copied ? <Check className="w-3 h-3 text-[#FFD600]" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <a
              href={`mailto:${personal.email}`}
              className="text-sm sm:text-base font-bold text-white hover:text-[#FFD600] transition-colors block break-all"
            >
              {personal.email}
            </a>
            <div className="pt-2">
              <a
                href={`mailto:${personal.email}`}
                className="btn-yellow px-4 py-2 text-xs inline-flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          <div className="surface-panel p-6 space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Location & Institution</span>
              </span>
              <p className="text-sm sm:text-base font-bold text-white">{personal.location}</p>
              <p className="text-xs text-[#BDBDBD]">GIET University, Gunupur (B.Tech CSE – AI &amp; ML)</p>
            </div>

            <div className="pt-2 border-t border-[#242424] flex flex-wrap gap-2.5">
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-[#FFD600]" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
              >
                <GithubIcon className="w-3.5 h-3.5 text-[#FFD600]" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <Link
                to="/resume"
                className="btn-outline px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#FFD600]" />
                <span>Resume</span>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
