import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, FileText } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { OrangeCatMark } from '../components/OrangeCatIcon';
import { supabase } from '../lib/supabase';
import { cases as localCases } from '../data/cases';
import { translations } from '../data/locales';
import { useLanguage } from '../context/LanguageContext';

const buildLocalProjectBySlug = (slug) => {
  const base = localCases.find((c) => c.slug === slug);
  const enEntry = translations.en.projects[slug];
  const idEntry = translations.id.projects[slug];
  if (!base && !enEntry) return null;

  return {
    slug,
    category: base?.category || 'Project',
    timeline: base?.timeline || '-',
    tech_stack: base?.tech || [],
    cover_image: base?.coverImage || '',
    demo_url: base?.demoUrl || '',
    github_url: base?.githubLink || '',
    title_en: enEntry?.title || slug,
    title_id: idEntry?.title || enEntry?.title || slug,
    desc_en: enEntry?.desc || '',
    desc_id: idEntry?.desc || enEntry?.desc || '',
    details_en: enEntry?.details || null,
    details_id: idEntry?.details || enEntry?.details || null,
  };
};

const CaseDetail = () => {
  const { slug } = useParams();
  const { language } = useLanguage();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchProject();
  }, [slug]);

  const fetchProject = async () => {
    setLoading(true);
    setError(null);
    try {
      if (!supabase) {
        const local = buildLocalProjectBySlug(slug);
        if (!local) throw new Error('Project not found');
        setProject(local);
        return;
      }

      const { data, error: fetchError } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', slug)
        .single();

      if (fetchError || !data) {
        const local = buildLocalProjectBySlug(slug);
        if (!local) throw fetchError || new Error('Project not found');
        setProject(local);
      } else {
        setProject(data);
      }
    } catch (err) {
      console.error('Error fetching project:', err);
      setError('Project not found');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-dvh flex flex-col bg-[#0d1117] text-[#f0f6fc]">
        <Navbar />
        <main id="main-content" className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 space-y-6 animate-pulse">
          <div className="h-4 w-32 bg-[#21262d] rounded" />
          <div className="h-10 w-3/4 bg-[#21262d] rounded" />
          <div className="grid md:grid-cols-3 gap-4">
            <div className="h-28 bg-[#161b22] border border-[#30363d] rounded-xl" />
            <div className="h-28 bg-[#161b22] border border-[#30363d] rounded-xl" />
            <div className="h-28 bg-[#161b22] border border-[#30363d] rounded-xl" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-dvh flex flex-col bg-[#0d1117] text-[#f0f6fc]">
        <Navbar />
        <main id="main-content" className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="gh-card p-10 text-center max-w-md w-full">
            <OrangeCatMark className="size-12 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Case Study Not Found</h1>
            <p className="text-sm text-[#8b949e] mb-6">
              The repository or case study you requested does not exist.
            </p>
            <Button href="/cases" variant="primary" size="sm">
              Return to Projects
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const title = language === 'en' ? project.title_en : project.title_id || project.title_en;
  const desc = language === 'en' ? project.desc_en : project.desc_id || project.desc_en;
  const details = language === 'en' ? project.details_en : project.details_id || project.details_en;
  const safeDetails = details || {};
  const meta = safeDetails.meta || { projectType: project.category || 'Project', services: [] };

  return (
    <div className="min-h-dvh flex flex-col bg-[#0d1117] text-[#f0f6fc]">
      <Navbar />

      <main id="main-content" className="flex-1">
        <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <Link
            to="/cases"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#8b949e] hover:text-[#f0f6fc] mb-8 transition-colors duration-150"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>{language === 'en' ? 'Back to Projects' : 'Kembali ke Proyek'}</span>
          </Link>

          {safeDetails.header ? (
            <>
              {/* Repo Header */}
              <header className="pb-8 mb-10 border-b border-[#30363d]">
                <p className="text-xs font-mono font-semibold text-[#fb923c] uppercase mb-3">
                  {safeDetails.subheader}
                </p>
                <h1 className="text-3xl sm:text-5xl font-bold text-[#f0f6fc] leading-tight mb-5">
                  {safeDetails.header}
                </h1>
                <div className="flex flex-wrap gap-3">
                  {project.github_url && (
                    <Button href={project.github_url} variant="outline" size="sm" target="_blank">
                      <Github className="size-4" aria-hidden="true" />
                      <span>View on GitHub</span>
                    </Button>
                  )}
                  {project.demo_url && (
                    <Button href={project.demo_url} variant="primary" size="sm" target="_blank">
                      <span>Live Demo</span>
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </header>

              {/* Key Stats */}
              {safeDetails.stats && (
                <div className="grid md:grid-cols-3 gap-4 mb-12">
                  {safeDetails.stats.map((stat, i) => (
                    <div key={i} className="gh-card p-5">
                      <h2 className="text-lg font-bold text-[#fb923c] mb-2">{stat.title}</h2>
                      <p className="text-sm text-[#8b949e] leading-relaxed">{stat.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Sidebar + README Content */}
              <div className="grid lg:grid-cols-12 gap-8">
                <aside className="lg:col-span-4 space-y-5">
                  <div className="gh-card p-5 space-y-5">
                    <div>
                      <h3 className="text-xs font-mono uppercase text-[#8b949e] mb-2">
                        Project Type
                      </h3>
                      <p className="text-sm font-semibold text-[#f0f6fc]">{meta.projectType}</p>
                    </div>

                    {meta.services && meta.services.length > 0 && (
                      <div className="pt-4 border-t border-[#21262d]">
                        <h3 className="text-xs font-mono uppercase text-[#8b949e] mb-2">
                          Services
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {meta.services.map((s) => (
                            <span key={s} className="gh-pill font-mono text-[11px]">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {(meta.technologies || project.tech_stack) && (
                      <div className="pt-4 border-t border-[#21262d]">
                        <h3 className="text-xs font-mono uppercase text-[#8b949e] mb-2">
                          Technologies
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {(meta.technologies || project.tech_stack || []).map((tech) => (
                            <span key={tech} className="gh-pill-orange font-mono text-[11px]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </aside>

                <div className="lg:col-span-8 space-y-8">
                  {safeDetails.overview && (
                    <section className="gh-card overflow-hidden">
                      <div className="px-4 py-2.5 bg-[#010409] border-b border-[#30363d] inline-flex items-center gap-2 font-mono text-xs text-[#c9d1d9] w-full">
                        <FileText className="size-3.5 text-[#8b949e]" aria-hidden="true" />
                        <span>README.md · Overview</span>
                      </div>
                      <div className="p-6">
                        <h2 className="text-2xl font-bold text-[#f0f6fc] mb-3">
                          {safeDetails.overview.title}
                        </h2>
                        <p className="text-sm sm:text-base text-[#c9d1d9] leading-relaxed">
                          {safeDetails.overview.content}
                        </p>
                      </div>
                    </section>
                  )}

                  {safeDetails.context && (
                    <section className="gh-card p-6 space-y-4">
                      <p className="text-xs font-mono uppercase text-[#fb923c]">
                        Context &amp; Challenge
                      </p>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#f0f6fc]">
                        {safeDetails.context.title}
                      </h2>
                      <p className="text-sm sm:text-base text-[#c9d1d9] leading-relaxed">
                        {safeDetails.context.content}
                      </p>
                      {safeDetails.context.role && (
                        <div className="p-4 rounded-lg bg-[#0d1117] border border-[#30363d]">
                          <h3 className="text-xs font-mono uppercase text-[#fb923c] mb-1">
                            My Role
                          </h3>
                          <p className="text-sm text-[#c9d1d9]">{safeDetails.context.role}</p>
                        </div>
                      )}
                    </section>
                  )}

                  {safeDetails.process && (
                    <section className="gh-card p-6 space-y-5">
                      <p className="text-xs font-mono uppercase text-[#fb923c]">The Process</p>
                      <div className="space-y-5">
                        {safeDetails.process.map((step, i) => (
                          <div key={i} className="pb-5 last:pb-0 border-b last:border-b-0 border-[#21262d]">
                            <h3 className="text-base sm:text-lg font-bold text-[#f0f6fc] mb-2">
                              {step.title}
                            </h3>
                            <p className="text-sm text-[#8b949e] leading-relaxed whitespace-pre-line">
                              {step.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {safeDetails.findings && (
                    <section className="space-y-4">
                      <p className="text-xs font-mono uppercase text-[#fb923c]">Key Findings</p>
                      <div className="grid gap-4">
                        {safeDetails.findings.map((item, i) => (
                          <div key={i} className="gh-card p-6 border-l-4 border-l-[#f97316]">
                            <h3 className="text-lg font-bold text-[#f0f6fc] mb-2">
                              {item.title}
                            </h3>
                            <p className="text-sm text-[#c9d1d9] leading-relaxed whitespace-pre-line">
                              {item.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {safeDetails.images && safeDetails.images.length > 0 && (
                    <section className="space-y-4">
                      <p className="text-xs font-mono uppercase text-[#fb923c]">Project Gallery</p>
                      <div className="grid gap-6">
                        {safeDetails.images.map((img, i) => (
                          <figure key={i} className="gh-card overflow-hidden">
                            <img src={img.src} alt={img.title || title} className="w-full h-auto" />
                            {img.title && (
                              <figcaption className="px-4 py-3 text-xs font-mono text-[#8b949e] border-t border-[#30363d]">
                                {img.title}
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="gh-card p-8 space-y-5">
              <h1 className="text-3xl sm:text-4xl font-bold text-[#f0f6fc]">
                {title || project.slug}
              </h1>
              <p className="text-base text-[#8b949e]">{desc}</p>
              <div className="flex flex-wrap gap-3">
                {project.github_url && (
                  <Button href={project.github_url} variant="outline" size="sm" target="_blank">
                    <Github className="size-4" aria-hidden="true" />
                    <span>View on GitHub</span>
                  </Button>
                )}
                {project.demo_url && (
                  <Button href={project.demo_url} variant="primary" size="sm" target="_blank">
                    <span>Live Demo</span>
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </Button>
                )}
              </div>
              <div className="p-6 rounded-lg bg-[#0d1117] border border-[#30363d] text-sm text-[#8b949e]">
                {language === 'en'
                  ? 'Full case study write-up is being prepared.'
                  : 'Penulisan studi kasus lengkap sedang disiapkan.'}
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default CaseDetail;
