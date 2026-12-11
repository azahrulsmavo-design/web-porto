import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BookMarked, ExternalLink, Github, Search, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { OrangeCatMark } from '../components/OrangeCatIcon';
import { supabase } from '../lib/supabase';
import { cases as localCases } from '../data/cases';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';
import { cn } from '../lib/cn';

const categories = ['All Projects', 'Data Analysis', 'Web App', 'Website'];

const buildLocalFallback = () =>
  localCases.map((item, idx) => ({
    slug: item.slug,
    category: item.category,
    timeline: item.timeline,
    tags: item.tags,
    tech_stack: item.tech,
    cover_image: item.coverImage || '',
    demo_url: item.demoUrl || '',
    github_url: item.githubLink || '',
    client: item.client || 'PERSONAL',
    location: item.location || 'INDONESIA',
    title_en: translations.en.projects[item.slug]?.title || item.slug,
    title_id: translations.id.projects[item.slug]?.title || item.slug,
    desc_en: translations.en.projects[item.slug]?.desc || '',
    desc_id: translations.id.projects[item.slug]?.desc || '',
    sort_order: idx,
  }));

const Cases = () => {
  const { language } = useLanguage();
  const t = translations[language].casesPage;

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      if (!supabase) {
        setProjects(buildLocalFallback());
        return;
      }

      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('status', 'published')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });

      if (error) throw error;

      const remoteList = data || [];
      const fallbackList = buildLocalFallback();
      const remoteSlugs = new Set(remoteList.map((p) => p.slug));
      const missingLocal = fallbackList.filter((p) => !remoteSlugs.has(p.slug));
      setProjects([...remoteList, ...missingLocal]);
    } catch (error) {
      console.error('Error fetching projects, using local fallback:', error);
      setProjects(buildLocalFallback());
    } finally {
      setLoading(false);
    }
  };

  const getCategoryDisplayName = (cat) => {
    if (cat === 'All Projects') return t.categories.all;
    if (cat === 'Web App') return t.categories.webApp;
    if (cat === 'Data Analysis') return t.categories.dataAnalysis;
    if (cat === 'Website') return t.categories.website;
    return cat;
  };

  const filteredCases = useMemo(() => {
    return projects.filter((project) => {
      const matchesCat =
        activeCategory === 'All Projects' || project.category === activeCategory;
      if (!matchesCat) return false;
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const title = (language === 'en' ? project.title_en : project.title_id || project.title_en || '').toLowerCase();
      const desc = (language === 'en' ? project.desc_en : project.desc_id || project.desc_en || '').toLowerCase();
      const tech = (project.tech_stack || []).join(' ').toLowerCase();
      return title.includes(q) || desc.includes(q) || tech.includes(q) || project.slug.toLowerCase().includes(q);
    });
  }, [projects, activeCategory, searchQuery, language]);

  return (
    <div className="min-h-dvh flex flex-col bg-[#0d1117] text-[#f0f6fc]">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Page Header */}
        <section className="bg-[#0d1117] gh-grid-bg border-b border-[#30363d]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#fb923c] uppercase mb-3">
                  <OrangeCatMark className="size-5" />
                  <span>{t.kicker || 'Repositories'}</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-bold text-[#f0f6fc] mb-2">
                  {t.title}
                </h1>
                <p className="text-sm sm:text-base text-[#8b949e] max-w-2xl">
                  {t.subtitle || 'Data pipelines, exploratory analyses, BI dashboards, and web applications.'}
                </p>
              </div>

              <Button href="mailto:azahrulsmavo@gmail.com" variant="primary" size="md">
                {t.getInTouch}
              </Button>
            </div>

            {/* Filter & Search Bar (GitHub Repositories Toolbar) */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        'px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium border transition-colors duration-150 cursor-pointer',
                        active
                          ? 'bg-[#21262d] text-[#f0f6fc] border-[#f97316]'
                          : 'bg-[#161b22] text-[#8b949e] border-[#30363d] hover:text-[#f0f6fc] hover:border-[#8b949e]/60'
                      )}
                    >
                      {getCategoryDisplayName(cat)}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search
                  className="size-4 text-[#8b949e] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label={language === 'id' ? 'Cari proyek' : 'Find a repository'}
                  placeholder={language === 'id' ? 'Cari proyek atau teknologi...' : 'Find a project or stack...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-1.5 rounded-md bg-[#010409] border border-[#30363d] text-sm text-[#f0f6fc] placeholder:text-[#6e7681] focus:border-[#f97316] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8b949e] hover:text-[#f0f6fc] cursor-pointer"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Projects List */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {loading ? (
            <div className="grid md:grid-cols-2 gap-5" aria-busy="true" aria-label="Loading projects">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="gh-card p-6 space-y-4 animate-pulse">
                  <div className="h-44 rounded-lg bg-[#21262d]" />
                  <div className="h-5 w-2/3 rounded bg-[#21262d]" />
                  <div className="h-4 w-full rounded bg-[#21262d]" />
                  <div className="h-4 w-4/5 rounded bg-[#21262d]" />
                </div>
              ))}
            </div>
          ) : filteredCases.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {filteredCases.map((project, index) => {
                const displayTitle =
                  (language === 'en' ? project.title_en : project.title_id || project.title_en) ||
                  'Untitled Project';
                const displayDesc =
                  (language === 'en' ? project.desc_en : project.desc_id || project.desc_en) || '';

                return (
                  <article
                    key={project.slug}
                    className="gh-card-interactive overflow-hidden flex flex-col justify-between"
                  >
                    {/* Preview Banner */}
                    <div className="relative aspect-[16/9] bg-[#010409] border-b border-[#30363d] overflow-hidden">
                      {project.cover_image ? (
                        <img
                          src={project.cover_image}
                          alt={displayTitle}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full gh-grid-bg flex flex-col items-center justify-center gap-2 p-6 text-center">
                          <OrangeCatMark className="size-10" />
                          <span className="font-mono text-xs text-[#8b949e]">
                            {project.slug}
                          </span>
                        </div>
                      )}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0d1117]/90 border border-[#30363d] font-mono text-[11px] text-[#fb923c] tabular-nums">
                        {String(index + 1).padStart(2, '0')} · {project.category}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <div className="flex items-center gap-2 mb-2 text-xs font-mono text-[#58a6ff]">
                          <BookMarked className="size-3.5 text-[#8b949e]" aria-hidden="true" />
                          <span className="truncate">{project.slug}</span>
                        </div>

                        <h2 className="text-xl font-bold text-[#f0f6fc] mb-2">
                          <Link
                            to={`/cases/${project.slug}`}
                            className="hover:text-[#fb923c] transition-colors duration-150"
                          >
                            {displayTitle}
                          </Link>
                        </h2>

                        <p className="text-sm text-[#8b949e] leading-relaxed mb-4">
                          {displayDesc}
                        </p>

                        <dl className="grid grid-cols-2 gap-3 pt-4 border-t border-[#21262d] text-xs">
                          <div>
                            <dt className="font-mono text-[#6e7681] uppercase mb-0.5">{t.client}</dt>
                            <dd className="text-[#c9d1d9] font-medium">{project.client || '-'}</dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[#6e7681] uppercase mb-0.5">{t.timeline}</dt>
                            <dd className="text-[#c9d1d9] font-medium tabular-nums">{project.timeline || '-'}</dd>
                          </div>
                        </dl>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {(project.tech_stack || []).map((tech) => (
                            <span key={tech} className="gh-pill font-mono text-[11px]">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#21262d]">
                          <Button href={`/cases/${project.slug}`} variant="primary" size="sm">
                            {t.explore}
                          </Button>
                          {project.demo_url && (
                            <Button href={project.demo_url} variant="outline" size="sm" target="_blank">
                              <span>{t.visitSite}</span>
                              <ExternalLink className="size-3.5" aria-hidden="true" />
                            </Button>
                          )}
                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${displayTitle} on GitHub`}
                              className="ml-auto inline-flex items-center justify-center size-8 rounded-md border border-[#30363d] bg-[#21262d] text-[#8b949e] hover:text-[#f0f6fc] transition-colors duration-150"
                            >
                              <Github className="size-4" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="gh-card p-12 text-center">
              <OrangeCatMark className="size-10 mx-auto mb-3" />
              <p className="text-sm text-[#8b949e] mb-4">
                {language === 'id'
                  ? 'Tidak ada proyek yang cocok dengan filter.'
                  : 'No projects match your current filter.'}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setActiveCategory('All Projects');
                  setSearchQuery('');
                }}
              >
                {language === 'id' ? 'Reset filter' : 'Reset filters'}
              </Button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Cases;
