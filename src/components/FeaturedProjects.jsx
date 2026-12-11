import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookMarked, ExternalLink, Github } from 'lucide-react';
import { cases } from '../data/cases';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const FeaturedProjects = () => {
  const { language } = useLanguage();
  const t = translations[language].featured;
  const projectCopy = translations[language].projects;
  const featuredList = cases.filter((c) => c.featured);

  return (
    <section
      id="featured-projects"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-b border-[#21262d]"
    >
      <div className="grid lg:grid-cols-12 gap-8">
        {/* GitHub-style Left Timeline Rail */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-center">
          <div className="size-9 rounded-full bg-[#161b22] border border-[#30363d] flex items-center justify-center text-[#f97316]">
            <BookMarked className="size-4" aria-hidden="true" />
          </div>
          <div className="w-px flex-1 bg-[#30363d] mt-3" aria-hidden="true" />
        </div>

        <div className="lg:col-span-11">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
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

            <Link
              to="/cases"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#fb923c] hover:text-[#fdba74] transition-colors duration-150 shrink-0"
            >
              <span>{t.viewAll}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 2x2 GitHub Pinned Repository Cards */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
            {featuredList.map((item) => {
              const localized = projectCopy[item.slug] || {};
              const title = localized.title || item.slug;
              const desc = localized.desc || '';

              return (
                <article
                  key={item.slug}
                  className="gh-card-interactive p-5 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <BookMarked className="size-4 text-[#8b949e] shrink-0" aria-hidden="true" />
                        <Link
                          to={`/cases/${item.slug}`}
                          className="font-semibold text-base text-[#58a6ff] hover:underline truncate"
                        >
                          {item.slug}
                        </Link>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-medium border border-[#30363d] text-[#8b949e] shrink-0">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-[#f0f6fc] mb-2">
                      {title}
                    </h3>
                    <p className="text-sm text-[#8b949e] leading-relaxed line-clamp-3">
                      {desc}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tech.map((tech) => (
                        <span key={tech} className="gh-pill text-[11px] font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#21262d] text-xs text-[#8b949e]">
                      <div className="flex items-center gap-2">
                        <span
                          className="size-2.5 rounded-full"
                          style={{ backgroundColor: item.languageColor || '#f97316' }}
                          aria-hidden="true"
                        />
                        <span className="font-mono">{item.primaryLanguage}</span>
                        <span className="text-[#6e7681]">·</span>
                        <span className="tabular-nums">{item.timeline}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        {item.githubLink && (
                          <a
                            href={item.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${title} source on GitHub`}
                            className="hover:text-[#f0f6fc] transition-colors duration-150"
                          >
                            <Github className="size-4" aria-hidden="true" />
                          </a>
                        )}
                        {item.demoUrl && (
                          <a
                            href={item.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live demo for ${title}`}
                            className="hover:text-[#f0f6fc] transition-colors duration-150"
                          >
                            <ExternalLink className="size-4" aria-hidden="true" />
                          </a>
                        )}
                        <Link
                          to={`/cases/${item.slug}`}
                          className="text-[#fb923c] hover:underline font-medium"
                        >
                          Details →
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
