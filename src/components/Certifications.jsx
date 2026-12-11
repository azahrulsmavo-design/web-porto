import React, { useState, useEffect, useRef } from 'react';
import { Award, ShieldCheck, X, Eye } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const certifications = [
  {
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM',
    year: '2026',
    credentialId: 'HMGX37OI9Z0T',
    skills: 'Python · Pandas · NumPy',
    image: '/images/certificates/python-data-science-ai-development.png',
    desc: 'Data structures, analytical scripting, and Python libraries including Pandas and NumPy for data science workflows.',
  },
  {
    title: 'Python Project for Data Engineering',
    issuer: 'IBM',
    year: '2026',
    credentialId: 'U32T07XBX07U',
    skills: 'ETL · Web Scraping',
    image: '/images/certificates/python-project-data-engineering.png',
    desc: 'Hands-on ETL pipeline engineering covering data extraction, transformation, logging, and structured loading.',
  },
  {
    title: 'Databases and SQL for Data Science with Python',
    issuer: 'IBM',
    year: '2026',
    credentialId: 'IBM-SQL-DS-2026',
    skills: 'SQL · Relational DB',
    desc: 'Querying relational databases with SQL and Python, joins, subqueries, aggregations, and analytical datasets.',
  },
  {
    title: 'Relational Database Administration (DBA)',
    issuer: 'IBM',
    year: '2026',
    credentialId: 'IBM-DBA-2026',
    skills: 'PostgreSQL · MySQL · DB2',
    desc: 'Database architecture, backup/recovery, indexing, security governance, and performance tuning across RDBMS.',
  },
  {
    title: 'Introduction to Data Engineering',
    issuer: 'IBM',
    year: 'Jan 2026',
    credentialId: 'UPP5XJWN8XGQ',
    skills: 'Data Ecosystem · Governance',
    image: '/images/certificates/introduction-data-engineering.png',
    desc: 'Modern data engineering ecosystem, data lifecycle architecture, warehouses, lakes, and compliance fundamentals.',
  },
  {
    title: 'Google Analytics Certification',
    issuer: 'Google',
    year: 'Nov 2025 – Nov 2026',
    credentialId: 'gmp-ma-mastery-lp01',
    skills: 'GA4 · Digital Analytics',
    desc: 'Google Analytics 4 measurement, event tracking, attribution reporting, and behavioral insight analysis.',
  },
  {
    title: 'TOEIC English Proficiency (Score: 710)',
    issuer: 'ETS / TOEIC',
    year: 'Valid May 2026 – May 2028',
    credentialId: 'SCORE-710',
    skills: 'Professional English',
    desc: 'Verified workplace English listening and reading proficiency for technical documentation and cross-functional reporting.',
  },
  {
    title: 'Power BI for Beginners',
    issuer: 'Simplilearn',
    year: '2025',
    credentialId: '9330500',
    skills: 'Microsoft Power BI',
    desc: 'Data modeling, interactive dashboard visualization, and business intelligence reporting in Power BI.',
  },
];

const Certifications = () => {
  const { language } = useLanguage();
  const t = translations[language].certifications;
  const [selectedCert, setSelectedCert] = useState(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    if (!selectedCert) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 border-b border-[#21262d]"
    >
      <div className="grid lg:grid-cols-12 gap-8">
        {/* Left GitHub Timeline Rail */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-center">
          <div className="size-9 rounded-full bg-[#161b22] border border-[#30363d] flex items-center justify-center text-[#f97316]">
            <ShieldCheck className="size-4" aria-hidden="true" />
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

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {certifications.map((cert) => (
              <article
                key={cert.title}
                className="gh-card p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#fb923c]">
                      <Award className="size-3.5" aria-hidden="true" />
                      {cert.issuer}
                    </span>
                    <span className="text-xs font-mono text-[#8b949e] tabular-nums shrink-0">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#f0f6fc] mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8b949e] leading-relaxed">
                    {cert.desc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#21262d]">
                  <span className="gh-pill font-mono text-[11px]">{cert.skills}</span>

                  <div className="flex items-center gap-2">
                    {cert.credentialId && (
                      <span
                        className="font-mono text-[11px] text-[#6e7681] truncate max-w-[140px]"
                        title={`Credential ID: ${cert.credentialId}`}
                      >
                        ID: {cert.credentialId}
                      </span>
                    )}

                    {cert.image && (
                      <button
                        type="button"
                        onClick={(e) => {
                          lastTriggerRef.current = e.currentTarget;
                          setSelectedCert(cert);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-[#21262d] border border-[#30363d] text-[#f0f6fc] hover:border-[#f97316]/60 transition-colors duration-150 cursor-pointer"
                      >
                        <Eye className="size-3.5 text-[#f97316]" aria-hidden="true" />
                        <span>View</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#010409]/85 p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="max-w-3xl w-full rounded-xl border border-[#30363d] bg-[#161b22] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#010409] border-b border-[#30363d]">
              <div className="min-w-0">
                <h3
                  id="cert-dialog-title"
                  className="text-sm sm:text-base font-bold text-[#f0f6fc] truncate"
                >
                  {selectedCert.title}
                </h3>
                <p className="text-xs font-mono text-[#8b949e]">
                  {selectedCert.issuer} · {selectedCert.year} · ID: {selectedCert.credentialId}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex items-center justify-center size-8 rounded-md border border-[#30363d] bg-[#21262d] text-[#f0f6fc] hover:bg-[#30363d] transition-colors duration-150 cursor-pointer shrink-0"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-4 bg-[#0d1117]">
              <img
                src={selectedCert.image}
                alt={`${selectedCert.title} certificate from ${selectedCert.issuer}`}
                className="w-full h-auto rounded-lg border border-[#30363d]"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
