import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[#FFD600]/40 py-8 no-print text-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6 pb-6 border-b border-[var(--border-subtle)]">
          
          {/* Identity */}
          <div className="md:col-span-2 space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[var(--text-main)] text-base">
                {personal.name}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FFD600] text-[#080808] font-bold">
                AI & ML Student
              </span>
            </div>

            <p className="text-xs text-muted max-w-sm leading-relaxed">
              B.Tech Computer Science & Engineering (AI & ML) student at GIET University, Gunupur. Building practical software and machine learning systems.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[var(--bg-card)] border border-[#FFD600]/60 hover:border-[#FFD600] text-[var(--text-main)] hover:text-[#FFD600] transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[var(--bg-card)] border border-[#FFD600]/60 hover:border-[#FFD600] text-[var(--text-main)] hover:text-[#FFD600] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="p-2 rounded-xl bg-[var(--bg-card)] border border-[#FFD600]/60 hover:border-[#FFD600] text-[var(--text-main)] hover:text-[#FFD600] transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-yellow-accent mb-2.5">
              Pages
            </h4>
            <ul className="space-y-1.5 text-xs">
              {[
                { name: 'Home', path: '/' },
                { name: 'About', path: '/about' },
                { name: 'Skills', path: '/skills' },
                { name: 'Technical Stack', path: '/technical-stack' },
                { name: 'Coding Profile', path: '/coding-profile' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="hover:text-[#FFD600] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-yellow-accent mb-2.5">
              Explore
            </h4>
            <ul className="space-y-1.5 text-xs">
              {[
                { name: 'Projects', path: '/projects' },
                { name: 'Education', path: '/education' },
                { name: 'Certifications', path: '/certificates' },
                { name: 'Resume & CV', path: '/resume' },
                { name: 'Contact', path: '/contact' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="hover:text-[#FFD600] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <div>
            © {new Date().getFullYear()} Omm Prakash Mohanty • GIET University, Gunupur, Odisha
          </div>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-[var(--bg-card)] border border-[#FFD600]/60 hover:border-[#FFD600] text-yellow-accent transition-colors"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
