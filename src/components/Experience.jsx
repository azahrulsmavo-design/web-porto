import React from 'react';
import { GitCommitHorizontal, Calendar, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const Experience = () => {
  const { language } = useLanguage();
  const t = translations[language].experience;

  return (
    <section
      id="experience"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-b border-[#21262d]"
    >
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left GitHub Timeline Rail */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-center">
          <div className="size-9 rounded-full bg-[#161b22] border border-[#30363d] flex items-center justify-center text-[#f97316]">
            <GitCommitHorizontal className="size-4" aria-hidden="true" />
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

          <ol className="space-y-5">
            {t.list.map((exp, idx) => (
              <li key={exp.id} className="gh-card p-5 sm:p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pb-4 mb-4 border-b border-[#21262d]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg sm:text-xl font-bold text-[#f0f6fc]">
                        {exp.role}
                      </h3>
                      {idx === 0 ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#238636]/20 text-[#3fb950] border border-[#238636]/50">
                          <span className="size-1.5 rounded-full bg-[#3fb950]" aria-hidden="true" />
                          {exp.badge}
                        </span>
                      ) : (
                        <span className="gh-pill text-[11px] font-mono">
                          {exp.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm sm:text-base font-medium text-[#fb923c]">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-xs font-mono text-[#8b949e] tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5" aria-hidden="true" />
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#c9d1d9] mb-4 leading-relaxed">
                  {exp.description}
                </p>

                <ul className="space-y-2">
                  {exp.tasks.map((task, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[#8b949e] leading-relaxed"
                    >
                      <span
                        className="mt-2 size-1.5 rounded-full bg-[#f97316] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
