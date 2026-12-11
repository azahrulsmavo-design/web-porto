import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Github, Menu, X } from 'lucide-react';
import Button from './Button';
import { OrangeCatMark } from './OrangeCatIcon';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';
import { cn } from '../lib/cn';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language].navbar;

  const navLinks = [
    { title: t.home, href: '/', type: 'page' },
    { title: t.about, href: '/#about', type: 'section' },
    { title: t.cases, href: '/cases', type: 'page' },
    { title: t.personal, href: '/personal', type: 'page' },
    { title: t.quotes, href: '/daily-post', type: 'page' },
  ];

  // Close mobile menu on Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // Smooth hash navigation on Home
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    }
  }, [location]);

  const handleNavigation = (link) => {
    setIsMenuOpen(false);
    if (link.type === 'section' && location.pathname === '/') {
      const element = document.getElementById(link.href.substring(2));
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="sticky top-0 z-40 w-full bg-[#0d1117]/95 border-b border-[#30363d] pt-[env(safe-area-inset-top)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand + Nav Links (GitHub-style left cluster) */}
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-[#f0f6fc] hover:opacity-90 transition-opacity duration-150"
              aria-label="azahrul.cv home"
            >
              <OrangeCatMark className="size-8" />
              <span className="font-semibold text-base text-[#f0f6fc] inline-flex items-center gap-1">
                <span>azahrul</span>
                <span className="text-[#f97316] font-mono text-sm">.cv</span>
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive =
                  link.href === '/'
                    ? location.pathname === '/' && !location.hash
                    : link.type === 'section'
                    ? location.pathname === '/' && location.hash === link.href.slice(1)
                    : location.pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => handleNavigation(link)}
                    className={cn(
                      'px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150',
                      isActive
                        ? 'text-[#f0f6fc] bg-[#21262d]'
                        : 'text-[#8b949e] hover:text-[#f0f6fc] hover:bg-[#161b22]'
                    )}
                  >
                    {link.title}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={language === 'en' ? 'Switch language to Indonesian' : 'Ganti bahasa ke Inggris'}
              className="px-2.5 py-1.5 rounded-md text-xs font-mono font-medium bg-[#161b22] border border-[#30363d] text-[#c9d1d9] hover:text-[#f0f6fc] hover:border-[#8b949e]/60 transition-colors duration-150 cursor-pointer"
            >
              {language === 'en' ? 'EN → ID' : 'ID → EN'}
            </button>

            <a
              href="https://github.com/azahrulsmavo-design"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile of Muhammad Azahrul Ramadhan"
              className="hidden sm:inline-flex items-center justify-center size-9 rounded-md border border-[#30363d] bg-[#161b22] text-[#8b949e] hover:text-[#f0f6fc] hover:border-[#8b949e]/60 transition-colors duration-150"
            >
              <Github className="size-4" aria-hidden="true" />
            </a>

            <div className="hidden lg:block">
              <Button href="/#contact" size="sm" variant="primary">
                {t.hireMe}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
              className="lg:hidden inline-flex items-center justify-center size-9 rounded-md border border-[#30363d] bg-[#161b22] text-[#f0f6fc] hover:bg-[#21262d] transition-colors duration-150 cursor-pointer"
            >
              {isMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {isMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="lg:hidden border-t border-[#30363d] bg-[#0d1117] px-4 py-3"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive =
                  link.href === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => handleNavigation(link)}
                    className={cn(
                      'px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-150',
                      isActive
                        ? 'bg-[#21262d] text-[#f0f6fc]'
                        : 'text-[#8b949e] hover:bg-[#161b22] hover:text-[#f0f6fc]'
                    )}
                  >
                    {link.title}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-[#21262d] flex items-center gap-2">
                <Button
                  href="/#contact"
                  size="sm"
                  variant="primary"
                  className="flex-1"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t.hireMe}
                </Button>
                <Button
                  href="/cv.pdf"
                  size="sm"
                  variant="outline"
                  target="_blank"
                  onClick={() => setIsMenuOpen(false)}
                >
                  CV
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
