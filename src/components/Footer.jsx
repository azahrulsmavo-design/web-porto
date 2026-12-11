import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Github, Linkedin, Instagram, Twitter, Facebook, BookOpen } from 'lucide-react';
import { OrangeCatMark } from './OrangeCatIcon';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language].footer;

  const socials = [
    {
      href: 'https://github.com/azahrulsmavo-design',
      label: 'GitHub',
      icon: <Github className="size-4" aria-hidden="true" />,
    },
    {
      href: 'https://www.linkedin.com/in/muhammad-azahrul-ramadhan-9728bb252',
      label: 'LinkedIn',
      icon: <Linkedin className="size-4" aria-hidden="true" />,
    },
    {
      href: 'https://www.instagram.com/azhrl_dp/',
      label: 'Instagram',
      icon: <Instagram className="size-4" aria-hidden="true" />,
    },
    {
      href: 'https://x.com/99_azahrul',
      label: 'X (Twitter)',
      icon: <Twitter className="size-4" aria-hidden="true" />,
    },
    {
      href: 'https://www.facebook.com/muhammad.azahrul.ramadhan',
      label: 'Facebook',
      icon: <Facebook className="size-4" aria-hidden="true" />,
    },
    {
      href: 'https://medium.com/@muhammadazahrulramadhan',
      label: 'Medium',
      icon: <BookOpen className="size-4" aria-hidden="true" />,
    },
  ];

  return (
    <footer className="bg-[#010409] border-t border-[#30363d] text-[#8b949e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Orange Cat + Domain + Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <Link to="/" aria-label="azahrul.cv home" className="inline-flex items-center gap-2">
              <OrangeCatMark className="size-7" />
              <span className="font-mono text-sm font-semibold text-[#f0f6fc]">
                azahrul<span className="text-[#f97316]">.cv</span>
              </span>
            </Link>
            <span className="hidden sm:inline text-[#30363d]" aria-hidden="true">·</span>
            <p className="text-xs text-[#8b949e]">
              © {new Date().getFullYear()} Muhammad Azahrul Ramadhan. {t.rights}
            </p>
          </div>

          {/* Center/Right: Links & Socials */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <nav aria-label="Social links" className="flex items-center gap-1.5">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex items-center justify-center size-9 rounded-md border border-[#21262d] bg-[#0d1117] text-[#8b949e] hover:text-[#f0f6fc] hover:border-[#30363d] transition-colors duration-150"
                >
                  {item.icon}
                </a>
              ))}
            </nav>

            <Link
              to="/admin/login"
              aria-label="Admin access"
              title="Admin Access"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs text-[#6e7681] hover:text-[#c9d1d9] transition-colors duration-150"
            >
              <Lock className="size-3" aria-hidden="true" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
