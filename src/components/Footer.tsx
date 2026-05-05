import { Link } from 'react-router-dom';
import { Film, Github, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/search', label: 'Movies' },
    { path: '/watched', label: 'Watched' },
  ];

  return (
    <footer className="border-t border-[#1a1a1a] bg-[#0a0a0a] py-12">
      <div className="mx-auto max-w-[84.375rem] px-5 md:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <Film className="h-5 w-5 text-[#fdfdfd]" />
            <span className="text-lg font-medium tracking-tight text-[#fdfdfd]">
              MoviePulse
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm text-[#fdfdfd] opacity-60 transition-opacity hover:opacity-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-[#fdfdfd] opacity-60 transition-opacity hover:opacity-100"
              onClick={(e) => e.preventDefault()}
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="text-[#fdfdfd] opacity-60 transition-opacity hover:opacity-100"
              onClick={(e) => e.preventDefault()}
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="text-[#fdfdfd] opacity-60 transition-opacity hover:opacity-100"
              onClick={(e) => e.preventDefault()}
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-[#1a1a1a] pt-8 text-center">
          <p className="text-xs text-[#4d4d4d]">
            2026 MoviePulse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
