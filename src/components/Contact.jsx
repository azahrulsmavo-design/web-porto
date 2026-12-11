import React from 'react';
import { Mail, Linkedin, Github, Phone, ExternalLink, Download } from 'lucide-react';
import { OrangeCatMark } from './OrangeCatIcon';
import Button from './Button';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language].contact;

  const channels = [
    {
      label: 'Email',
      value: 'azahrulsmavo@gmail.com',
      href: 'mailto:azahrulsmavo@gmail.com',
      icon: Mail,
      external: false,
    },
    {
      label: 'GitHub',
      value: 'github.com/azahrulsmavo-design',
      href: 'https://github.com/azahrulsmavo-design',
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: 'in/muhammad-azahrul-ramadhan',
      href: 'https://www.linkedin.com/in/muhammad-azahrul-ramadhan-9728bb252',
      icon: Linkedin,
      external: true,
    },
    {
      label: 'Phone / WhatsApp',
      value: '+62 895-2271-2095',
      href: 'tel:+6289522712095',
      icon: Phone,
      external: false,
    },
  ];

  return (
    <section
      id="contact"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24"
    >
      <div className="gh-card overflow-hidden grid lg:grid-cols-12">
        {/* Left Callout */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[#30363d]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#238636]/15 border border-[#238636]/40 text-[#3fb950] text-xs font-mono font-medium mb-6">
              <span className="size-2 rounded-full bg-[#3fb950]" aria-hidden="true" />
              <span>{t.available}</span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <OrangeCatMark className="size-10" />
              <p className="text-xs font-mono font-semibold text-[#fb923c] uppercase">
                {t.kicker}
              </p>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold text-[#f0f6fc] mb-4">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-[#8b949e] leading-relaxed max-w-xl">
              {t.desc}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="mailto:azahrulsmavo@gmail.com" variant="primary" size="md">
              <Mail className="size-4" aria-hidden="true" />
              <span>Email Me</span>
            </Button>
            <Button href="/cv.pdf" variant="outline" size="md" target="_blank">
              <Download className="size-4" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </Button>
          </div>
        </div>

        {/* Right Channels */}
        <div className="lg:col-span-5 bg-[#010409] p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
          <h3 className="text-xs font-mono font-semibold uppercase text-[#8b949e] mb-5">
            {t.infoTitle}
          </h3>

          <ul className="space-y-3">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <li key={ch.label}>
                  <a
                    href={ch.href}
                    target={ch.external ? '_blank' : undefined}
                    rel={ch.external ? 'noopener noreferrer' : undefined}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-lg bg-[#161b22] border border-[#30363d] hover:border-[#f97316]/60 transition-colors duration-150 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="size-9 rounded-md bg-[#21262d] border border-[#30363d] flex items-center justify-center text-[#f97316] shrink-0">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-mono text-[#8b949e]">{ch.label}</div>
                        <div className="text-sm font-medium text-[#f0f6fc] truncate group-hover:text-[#fb923c] transition-colors duration-150">
                          {ch.value}
                        </div>
                      </div>
                    </div>
                    {ch.external && (
                      <ExternalLink
                        className="size-4 text-[#6e7681] group-hover:text-[#f0f6fc] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
