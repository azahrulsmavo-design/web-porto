import React from 'react';
import { MapPin, Building2, GraduationCap, Award, FileText } from 'lucide-react';
import { OrangeCatMark } from './OrangeCatIcon';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const About = () => {
  const { language } = useLanguage();
  const t = translations[language].about;

  return (
    <section
      id="about"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-b border-[#21262d]"
    >
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left GitHub Timeline Rail */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-center">
          <div className="size-9 rounded-full bg-[#161b22] border border-[#30363d] flex items-center justify-center">
            <OrangeCatMark className="size-6" />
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

          {/* GitHub Profile + README.md Two-Column Layout */}
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Profile Sidebar Card */}
            <aside className="lg:col-span-4 gh-card p-5 space-y-5">
              <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                <div className="relative size-20 lg:size-32 rounded-full overflow-hidden border-2 border-[#30363d] bg-[#0d1117] shrink-0">
                  <img
                    src="/profile.jpg"
                    alt="Muhammad Azahrul Ramadhan"
                    className="size-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#f0f6fc]">
                    Muhammad Azahrul R.
                  </h3>
                  <p className="font-mono text-xs text-[#8b949e]">
                    @azahrulsmavo-design
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm text-[#c9d1d9] border-t border-[#21262d] pt-4">
                <li className="flex items-start gap-2.5">
                  <Building2 className="size-4 text-[#8b949e] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>PT Lestari Jaya Raya Logistics</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="size-4 text-[#8b949e] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Bogor / Jakarta, Indonesia</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <GraduationCap className="size-4 text-[#8b949e] mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">B.Ed. Mathematics · UNY (GPA 3.40)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Award className="size-4 text-[#f97316] mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">TOEIC 710 · IBM Data Eng Certified</span>
                </li>
              </ul>
            </aside>

            {/* README.md Box */}
            <div className="lg:col-span-8 space-y-5">
              <div className="gh-card overflow-hidden">
                <div className="px-4 py-2.5 bg-[#010409] border-b border-[#30363d] flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[#c9d1d9]">
                    <FileText className="size-3.5 text-[#8b949e]" aria-hidden="true" />
                    <span>azahrulsmavo-design / README.md</span>
                  </div>
                  <span className="gh-pill-orange font-mono text-[11px]">azahrul.cv</span>
                </div>

                <div className="p-5 sm:p-6 space-y-4 text-sm sm:text-base text-[#c9d1d9] leading-relaxed">
                  <p className="text-[#f0f6fc] font-medium">{t.bio1}</p>
                  <p>{t.bio2}</p>
                  <p className="text-[#8b949e]">{t.bio3}</p>
                </div>
              </div>

              {/* 3 Context Cards */}
              <div className="grid sm:grid-cols-3 gap-4">
                {t.details.map((item) => (
                  <div key={item.label} className="gh-card p-4">
                    <div className="text-[11px] font-mono font-semibold uppercase text-[#fb923c] mb-1.5">
                      {item.label}
                    </div>
                    <h3 className="text-sm font-bold text-[#f0f6fc] mb-1.5">
                      {item.value}
                    </h3>
                    <p className="text-xs text-[#8b949e] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
