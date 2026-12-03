import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Clock, Copy, Check, ExternalLink, FileText } from 'lucide-react';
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
    <div className="py-4 md:py-5 page-enter">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-5">
        
        {/* Header */}
        <div className="pb-2 border-b border-[#1E1E1E]">
          <span className="text-[11px] font-mono uppercase text-[#FFD600] font-bold tracking-wider block">
            Get In Touch
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Contact
          </h1>
          <p className="text-xs sm:text-sm text-[#BDBDBD] mt-1">
            Open to software engineering internships, AI/ML opportunities, and technical collaborations.
          </p>
        </div>

        {/* Clean Single Contact Card */}
        <div className="minimal-card p-6 space-y-5">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div className="p-4 rounded-xl bg-[#161616] border border-[#242424] space-y-2 sm:col-span-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase text-[#FFD600] font-bold flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Address</span>
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1 rounded-md bg-[#111111] border border-[#282828] hover:border-[#FFD600] text-[11px] text-white flex items-center gap-1 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-[#FFD600]" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <a
                href={`mailto:${personal.email}`}
                className="text-sm sm:text-base font-semibold text-white hover:text-[#FFD600] transition-colors block break-all"
              >
                {personal.email}
              </a>
            </div>

            {/* Location */}
            <div className="p-4 rounded-xl bg-[#161616] border border-[#242424] space-y-1">
              <span className="text-[10px] font-mono uppercase text-[#FFD600] font-bold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Location</span>
              </span>
              <p className="text-sm font-semibold text-white">{personal.location}</p>
              <p className="text-xs text-[#BDBDBD]">GIET University, Gunupur</p>
            </div>

            {/* Availability */}
            <div className="p-4 rounded-xl bg-[#161616] border border-[#242424] space-y-1">
              <span className="text-[10px] font-mono uppercase text-[#FFD600] font-bold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Availability</span>
              </span>
              <p className="text-sm font-semibold text-white">{personal.availability}</p>
              <p className="text-xs text-[#BDBDBD]">Internships & Collaboration</p>
            </div>
          </div>

          {/* Direct Links */}
          <div className="pt-3 border-t border-[#1E1E1E] flex flex-wrap items-center gap-2.5">
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#FFD600] hover:bg-[#FFE44D] text-[#080808] text-xs font-bold flex items-center gap-2 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn Profile</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#181818] border border-[#282828] hover:border-[#FFD600] text-white text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <GithubIcon className="w-4 h-4 text-[#FFD600]" />
              <span>GitHub Profile</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <Link
              to="/resume"
              className="px-4 py-2 rounded-lg bg-[#181818] border border-[#282828] hover:border-[#FFD600] text-white text-xs font-semibold flex items-center gap-2 transition-colors ml-auto"
            >
              <FileText className="w-4 h-4 text-[#FFD600]" />
              <span>View Resume</span>
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
