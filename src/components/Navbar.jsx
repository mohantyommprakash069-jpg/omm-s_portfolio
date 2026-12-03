import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Technical Stack', path: '/technical-stack' },
  { name: 'Coding Profile', path: '/coding-profile' },
  { name: 'Projects', path: '/projects' },
  { name: 'Education', path: '/education' },
  { name: 'Certifications', path: '/certificates' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 border-b border-[var(--border-subtle)] ${
        scrolled
          ? 'bg-[var(--bg-main)]/95 backdrop-blur-md shadow-md py-2.5'
          : 'bg-[var(--bg-main)] py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-5">
        <div className="flex items-center justify-between gap-2">
          
          {/* Compact Brand Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <div className="w-8 h-8 rounded-xl bg-[#080808] border-2 border-[#FFD600] flex items-center justify-center text-[#FFD600] font-mono text-xs font-bold group-hover:scale-105 transition-transform">
              OPM
            </div>
            <span className="font-bold text-sm tracking-tight whitespace-nowrap group-hover:text-yellow-accent transition-colors hidden sm:inline xl:inline">
              Omm Prakash
            </span>
          </Link>

          {/* Desktop Compact Single-Line Navigation (No cutoff on 1024px+ laptops) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-[var(--bg-secondary)] px-1.5 py-1 rounded-full border border-[#FFD600]/40 overflow-x-auto scrollbar-none"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-2 xl:px-2.5 py-1 rounded-full text-[11px] xl:text-xs whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? 'bg-[#FFD600] text-[#080808] font-bold shadow-sm'
                      : 'text-[var(--text-main)] hover:text-[#FFD600] font-medium'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/60 hover:border-[#FFD600] text-yellow-accent transition-colors"
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#FFD600]" />
              ) : (
                <Moon className="w-4 h-4 text-[#080808]" />
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[var(--bg-secondary)] border border-[#FFD600]/60 text-[var(--text-main)]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Collapsible Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--bg-card)] border-t border-[#FFD600]/40 px-4 py-4 page-enter">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl text-xs font-medium text-center transition-colors border ${
                    isActive
                      ? 'bg-[#FFD600] text-[#080808] border-[#FFD600] font-bold'
                      : 'bg-[var(--bg-secondary)] text-[var(--text-main)] border-[var(--border-subtle)] hover:border-[#FFD600]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="pt-2.5 border-t border-[var(--border-subtle)] flex gap-2">
            <Link
              to="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-secondary)] text-center border border-[#FFD600]/50"
            >
              Resume / CV
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2 rounded-xl text-xs font-bold bg-[#FFD600] text-[#080808] text-center"
            >
              Contact Me
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
