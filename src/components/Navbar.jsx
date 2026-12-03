import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills & Technical Stack', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Education', path: '/education' },
  { name: 'Certifications', path: '/certificates' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const { personal } = portfolioData;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 bg-[#080808]/95 backdrop-blur-md border-b border-[#222222] py-2.5 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <span className="w-7 h-7 rounded-lg bg-[#111111] border border-[#FFD600]/70 flex items-center justify-center text-[#FFD600] font-mono text-[11px] font-bold">
              OPM
            </span>
            <span className="font-bold text-sm text-white group-hover:text-[#FFD600] transition-colors whitespace-nowrap">
              Omm Prakash
            </span>
          </Link>

          {/* Desktop Navigation (7 items) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-2.5 py-1.5 rounded-lg text-xs whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#FFD600] text-[#080808] font-bold'
                      : 'text-[#BDBDBD] hover:text-white hover:bg-[#141414]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Top-Right Social Media Icons (LinkedIn & GitHub) + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-[#111111] border border-[#242424] hover:border-[#FFD600] text-white hover:text-[#FFD600] transition-colors"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-[#111111] border border-[#242424] hover:border-[#FFD600] text-white hover:text-[#FFD600] transition-colors"
              aria-label="GitHub"
              title="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 rounded-lg bg-[#111111] border border-[#242424] text-white hover:border-[#FFD600] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Collapsible Mobile / Tablet Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0E0E0E] border-t border-[#222222] px-4 py-3 page-enter">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-xs text-center transition-colors border ${
                    isActive
                      ? 'bg-[#FFD600] text-[#080808] border-[#FFD600] font-bold'
                      : 'bg-[#111111] text-[#BDBDBD] border-[#242424] hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
