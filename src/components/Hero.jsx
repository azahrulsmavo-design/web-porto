import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  FileCode2,
  Database,
  Activity,
  GitBranch,
  CheckCircle2,
} from 'lucide-react';
import Button from './Button';
import { OrangeCatMark, OrangeCatPeeking } from './OrangeCatIcon';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';
import { cn } from '../lib/cn';

// Deterministic contribution matrix (28 weeks × 7 days) rendered in Orange Cat intensity shades
const CONTRIBUTION_LEVELS = [
  0, 1, 2, 1, 3, 2, 0,
  1, 2, 3, 4, 2, 1, 0,
  0, 1, 2, 3, 3, 2, 1,
  2, 3, 4, 2, 1, 2, 0,
  1, 1, 2, 3, 4, 3, 1,
  0, 2, 3, 2, 2, 1, 0,
  1, 3, 4, 3, 2, 2, 1,
  2, 2, 3, 4, 4, 3, 1,
  0, 1, 2, 3, 2, 1, 0,
  1, 2, 4, 3, 3, 2, 1,
  2, 3, 3, 4, 2, 2, 0,
  1, 2, 2, 3, 4, 3, 2,
  0, 2, 3, 4, 3, 1, 0,
  1, 3, 4, 4, 3, 2, 1,
  2, 2, 3, 3, 4, 2, 1,
  1, 1, 2, 4, 3, 2, 0,
  2, 3, 4, 3, 2, 3, 1,
  1, 2, 3, 4, 4, 3, 2,
];

const LEVEL_COLORS = [
  'bg-[#161b22] border border-[#21262d]',
  'bg-[#431407] border border-[#7c2d12]/60',
  'bg-[#9a3412] border border-[#c2410c]/60',
  'bg-[#ea580c] border border-[#f97316]/60',
  'bg-[#fb923c] border border-[#fdba74]/60',
];

const Hero = () => {
  const { language } = useLanguage();
  const t = translations[language].hero;
  const [activeTab, setActiveTab] = useState('python');

  const tabs = [
    { id: 'python', label: 'fleet_cpk.py', icon: FileCode2 },
    { id: 'sql', label: 'kpi_summary.sql', icon: Database },
    { id: 'graph', label: 'activity.graph', icon: Activity },
  ];

  return (
    <section
      id="home"
      className="relative bg-[#0d1117] gh-grid-bg border-b border-[#30363d] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 md:pt-20 md:pb-24">
        {/* Centered GitHub Landing Page Hero Copy */}
        <div className="max-w-3xl mx-auto text-center">
          {/* Announcement / Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#161b22] border border-[#30363d] text-xs sm:text-sm text-[#c9d1d9] mb-6">
            <OrangeCatMark className="size-5" />
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#3fb950]" aria-hidden="true" />
              <span>{t.badge}</span>
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f0f6fc] leading-[1.08] mb-5">
            {t.headline}
          </h1>

          <p className="text-base sm:text-lg text-[#8b949e] max-w-2xl mx-auto mb-8 leading-relaxed">
            {t.description}
          </p>

          {/* Dual CTA Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-7">
            <Button href="/cases" variant="primary" size="lg" className="w-full sm:w-auto">
              <span>{t.viewWork}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>

            <Button
              href="/cv.pdf"
              variant="outline"
              size="lg"
              target="_blank"
              className="w-full sm:w-auto"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>{t.downloadCv}</span>
            </Button>
          </div>

          {/* Direct Links Row */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm text-[#8b949e]">
            <a
              href="https://github.com/azahrulsmavo-design"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#f0f6fc] transition-colors duration-150"
            >
              <Github className="size-4" aria-hidden="true" />
              <span>github.com/azahrulsmavo-design</span>
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-azahrul-ramadhan-9728bb252"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#f0f6fc] transition-colors duration-150"
            >
              <Linkedin className="size-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:azahrulsmavo@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-[#f0f6fc] transition-colors duration-150"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>azahrulsmavo@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Centerpiece: GitHub-Style Interactive Workspace Frame with Peeking Orange Cat */}
        <div className="max-w-5xl mx-auto mt-14 md:mt-16 relative">
          {/* Orange Cat Mascot perched cleanly on top right of the workspace frame */}
          <div className="flex justify-center sm:justify-end sm:pr-10 -mb-3 relative z-10 pointer-events-none">
            <OrangeCatPeeking className="w-40 h-24 sm:w-48 sm:h-28" />
          </div>

          <div className="rounded-xl border border-[#30363d] bg-[#161b22] shadow-2xl overflow-hidden">
            {/* GitHub Window Chrome & Tablist */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#010409] border-b border-[#30363d]">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-[#30363d]" aria-hidden="true" />
                <span className="size-3 rounded-full bg-[#30363d]" aria-hidden="true" />
                <span className="size-3 rounded-full bg-[#30363d]" aria-hidden="true" />
                <span className="ml-2 font-mono text-xs text-[#8b949e] hidden sm:inline">
                  azahrulsmavo-design / fleet-analytics
                </span>
              </div>

              <div role="tablist" aria-label="Workspace preview tabs" className="flex items-center gap-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`panel-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs transition-colors duration-150 cursor-pointer',
                        selected
                          ? 'bg-[#21262d] text-[#f0f6fc] border border-[#30363d]'
                          : 'text-[#8b949e] hover:text-[#f0f6fc] border border-transparent'
                      )}
                    >
                      <Icon className="size-3.5 text-[#f97316]" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Panels */}
            <div className="p-5 sm:p-6 bg-[#0d1117]">
              {activeTab === 'python' && (
                <div id="panel-python" role="tabpanel" aria-labelledby="tab-python">
                  <div className="grid lg:grid-cols-12 gap-6 items-start">
                    <pre className="lg:col-span-8 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-[#c9d1d9] bg-[#161b22] border border-[#30363d] rounded-lg p-4">
                      <code>
                        <span className="text-[#8b949e]"># Fleet CPK & Master Data Standardization Pipeline</span>
                        {'\n'}
                        <span className="text-[#ff7b72]">import</span> pandas <span className="text-[#ff7b72]">as</span> pd
                        {'\n'}
                        {'\n'}
                        <span className="text-[#ff7b72]">def</span> <span className="text-[#d2a8ff]">compute_fleet_cpk</span>(ledger_df: pd.DataFrame) -&gt; pd.DataFrame:
                        {'\n'}
                        {'    '}clean = ledger_df.query(<span className="text-[#a5d6ff]">"odometer_valid == True and km_run &gt; 0"</span>)
                        {'\n'}
                        {'    '}summary = (
                        {'\n'}
                        {'        '}clean.groupby([<span className="text-[#a5d6ff]">"business_unit"</span>, <span className="text-[#a5d6ff]">"vehicle_plate"</span>], as_index=<span className="text-[#79c0ff]">False</span>)
                        {'\n'}
                        {'        '}.agg(total_cost=(<span className="text-[#a5d6ff]">"repair_cost"</span>, <span className="text-[#a5d6ff]">"sum"</span>), total_km=(<span className="text-[#a5d6ff]">"km_run"</span>, <span className="text-[#a5d6ff]">"sum"</span>))
                        {'\n'}
                        {'        '}.assign(cpk=<span className="text-[#ff7b72]">lambda</span> d: (d[<span className="text-[#a5d6ff]">"total_cost"</span>] / d[<span className="text-[#a5d6ff]">"total_km"</span>]).round(<span className="text-[#79c0ff]">2</span>))
                        {'\n'}
                        {'    '})
                        {'\n'}
                        {'    '}<span className="text-[#ff7b72]">return</span> summary.sort_values(<span className="text-[#a5d6ff]">"cpk"</span>, ascending=<span className="text-[#79c0ff]">False</span>)
                      </code>
                    </pre>

                    <div className="lg:col-span-4 space-y-3">
                      <div className="p-4 rounded-lg bg-[#161b22] border border-[#30363d]">
                        <div className="flex items-center justify-between text-xs font-mono text-[#8b949e] mb-2">
                          <span>PIPELINE CHECK</span>
                          <span className="inline-flex items-center gap-1 text-[#3fb950]">
                            <CheckCircle2 className="size-3.5" aria-hidden="true" />
                            passing
                          </span>
                        </div>
                        <dl className="space-y-2 text-xs font-mono tabular-nums">
                          <div className="flex justify-between">
                            <dt className="text-[#8b949e]">Fleet Scope</dt>
                            <dd className="text-[#f0f6fc]">550+ units</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-[#8b949e]">Core Stack</dt>
                            <dd className="text-[#fb923c]">Python · SQL · BI</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-[#8b949e]">Domain</dt>
                            <dd className="text-[#f0f6fc]">azahrul.cv</dd>
                          </div>
                        </dl>
                      </div>

                      <div className="p-4 rounded-lg bg-[#161b22] border border-[#30363d]">
                        <div className="flex items-center gap-2 text-xs font-mono text-[#8b949e] mb-1.5">
                          <GitBranch className="size-3.5 text-[#f97316]" aria-hidden="true" />
                          <span>branch: main</span>
                        </div>
                        <p className="text-xs text-[#c9d1d9]">
                          Automated reporting &amp; component lifespan visibility across fleet operations and retail analytics.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'sql' && (
                <div id="panel-sql" role="tabpanel" aria-labelledby="tab-sql">
                  <div className="overflow-x-auto rounded-lg border border-[#30363d] bg-[#161b22]">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-[#30363d] bg-[#010409] text-[#8b949e] font-mono text-xs">
                          <th className="py-3 px-4 font-medium">domain</th>
                          <th className="py-3 px-4 font-medium">deliverable</th>
                          <th className="py-3 px-4 font-medium">stack</th>
                          <th className="py-3 px-4 font-medium text-right">impact</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#21262d] tabular-nums">
                        <tr>
                          <td className="py-3 px-4 font-medium text-[#f0f6fc]">Fleet Operations</td>
                          <td className="py-3 px-4 text-[#c9d1d9]">Master Data &amp; CPK Modeling</td>
                          <td className="py-3 px-4 font-mono text-xs text-[#fb923c]">Python · SQL · Excel</td>
                          <td className="py-3 px-4 text-right font-mono text-[#3fb950]">550+ vehicles</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium text-[#f0f6fc]">Retail BI (ASOS)</td>
                          <td className="py-3 px-4 text-[#c9d1d9]">Star Schema &amp; RFM Dashboard</td>
                          <td className="py-3 px-4 font-mono text-xs text-[#fb923c]">PostgreSQL · Power BI</td>
                          <td className="py-3 px-4 text-right font-mono text-[#3fb950]">End-to-end BI</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium text-[#f0f6fc]">Traffic Research</td>
                          <td className="py-3 px-4 text-[#c9d1d9]">IEEE Pangyo VISSIM EDA</td>
                          <td className="py-3 px-4 font-mono text-xs text-[#fb923c]">Pandas · Seaborn</td>
                          <td className="py-3 px-4 text-right font-mono text-[#3fb950]">266K rows (r=-0.59)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-medium text-[#f0f6fc]">E-Commerce Ops</td>
                          <td className="py-3 px-4 text-[#c9d1d9]">Power Query &amp; Demand Forecast</td>
                          <td className="py-3 px-4 font-mono text-xs text-[#fb923c]">Excel PQ · Forecast</td>
                          <td className="py-3 px-4 text-right font-mono text-[#3fb950]">-80% report time</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'graph' && (
                <div id="panel-graph" role="tabpanel" aria-labelledby="tab-graph">
                  <div className="rounded-lg border border-[#30363d] bg-[#161b22] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono text-[#c9d1d9]">
                        Analytics, ETL &amp; Dashboard Commit Cadence
                      </span>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#8b949e]">
                        <span>Less</span>
                        {LEVEL_COLORS.map((cls, idx) => (
                          <span key={idx} className={cn('size-3 rounded-[2px]', cls)} aria-hidden="true" />
                        ))}
                        <span>More</span>
                      </div>
                    </div>

                    <div
                      className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto pb-1"
                      aria-label="Orange cat themed analytics activity contribution grid"
                    >
                      {CONTRIBUTION_LEVELS.map((level, idx) => (
                        <span
                          key={idx}
                          className={cn('size-3.5 sm:size-4 rounded-[3px]', LEVEL_COLORS[level])}
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#21262d] flex flex-wrap items-center justify-between gap-2 text-xs text-[#8b949e]">
                      <span>Consistent shipping across SQL modeling, Python EDA, and BI automation.</span>
                      <Link
                        to="/cases"
                        className="text-[#fb923c] hover:underline font-medium inline-flex items-center gap-1"
                      >
                        Browse all case studies
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 4-Column Metric Strip */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6">
            {t.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[#30363d] bg-[#161b22] px-4 py-4 text-left"
              >
                <dt className="text-xs text-[#8b949e] mb-1">{metric.label}</dt>
                <dd className="text-2xl sm:text-3xl font-bold text-[#f0f6fc] font-mono tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Hero;
