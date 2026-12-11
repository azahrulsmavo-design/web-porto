import React from 'react';
import { Database, Server, BarChart3, Terminal, Cpu } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const ICON_MAP = {
  Database,
  Server,
  BarChart3,
  Terminal,
};

const Skills = () => {
  const { language } = useLanguage();
  const t = translations[language].skills;

  return (
    <section
      id="skills"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-b border-[#21262d]"
    >
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left GitHub Timeline Rail */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-center">
          <div className="size-9 rounded-full bg-[#161b22] border border-[#30363d] flex items-center justify-center text-[#f97316]">
            <Cpu className="size-4" aria-hidden="true" />
          </div>
          <div className="w-px flex-1 bg-[#30363d] mt-3" aria-hidden="true" />
        </div>

        <div className="lg:col-span-11">
          <div className="mb-10">
            <p className="text-xs font-mono font-semibold text-[#fb923c] uppercase mb-2">
              {t.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#f0f6fc] mb-2">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-[#8b949e] max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
            {t.items.map((group) => {
              const Icon = ICON_MAP[group.iconKey] || Database;
              return (
                <div key={group.title} className="gh-card p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="size-9 rounded-lg bg-[#21262d] border border-[#30363d] flex items-center justify-center text-[#f97316]">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-[#f0f6fc]">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#8b949e] leading-relaxed">
                      {group.desc}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2 pt-3 border-t border-[#21262d]">
                    {group.items.map((skill) => (
                      <li key={skill} className="gh-pill font-mono text-xs">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
