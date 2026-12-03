import React from 'react';
import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="border-t border-[#292929] bg-[#080808] py-4 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#BDBDBD]">
        <span>
          © {new Date().getFullYear()} <span className="text-white font-medium">Omm Prakash Mohanty</span> • Odisha, India
        </span>

        <div className="flex items-center gap-4">
          <Link to="/projects" className="hover:text-[#FFD600] transition-colors">
            Projects
          </Link>
          <Link to="/resume" className="hover:text-[#FFD600] transition-colors">
            Resume
          </Link>
          <Link to="/contact" className="hover:text-[#FFD600] transition-colors">
            Contact
          </Link>
          <a
            href={personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFD600] transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href={personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFD600] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
