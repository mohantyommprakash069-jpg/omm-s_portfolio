import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-[#1E1E1E] bg-[#080808] py-2.5 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#BDBDBD]">
        <span>
          © {new Date().getFullYear()} Omm Prakash Mohanty • Odisha, India
        </span>
        <div className="flex items-center gap-4">
          <Link to="/resume" className="hover:text-[#FFD600] transition-colors">
            Resume / CV
          </Link>
          <Link to="/projects" className="hover:text-[#FFD600] transition-colors">
            Projects
          </Link>
          <Link to="/contact" className="hover:text-[#FFD600] transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
