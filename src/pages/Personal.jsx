import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Target, Clock, RefreshCw, BookOpen, MessageCircle, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { OrangeCatMark } from '../components/OrangeCatIcon';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../lib/supabase';

const Personal = () => {
  const { language } = useLanguage();
  const [learnPosts, setLearnPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  useEffect(() => {
    fetchLearnPosts();
  }, []);

  const fetchLearnPosts = async () => {
    try {
      if (!supabase) {
        setLearnPosts([]);
        return;
      }
      const { data, error } = await supabase
        .from('daily_posts')
        .select('*')
        .eq('status', 'published')
        .eq('post_type', 'learn')
        .order('published_at', { ascending: false });

      if (error) throw error;
      setLearnPosts(data || []);
    } catch (error) {
      console.error('Error fetching learn posts:', error);
    } finally {
      setLoadingPosts(false);
    }
  };

  const values = [
    { text: 'Clarity over complexity', icon: Target },
    { text: 'Consistency beats intensity', icon: Clock },
    { text: 'Build → reflect → improve', icon: RefreshCw },
  ];

  const books = [
    { title: 'Atomic Habits', author: 'James Clear', learned: 'Small habits compound over time.' },
    { title: 'Sapiens', author: 'Yuval Noah Harari', learned: 'Shared narratives enable large-scale cooperation.' },
    { title: 'The Psychology of Money', author: 'Morgan Housel', learned: 'Wealth is what you do not see.' },
    { title: 'Thus Spoke Zarathustra', author: 'Friedrich Nietzsche', learned: 'Self-overcoming and the constant journey.' },
  ];

  const interests = ['Fleet Analytics', 'Data Engineering', 'Coding', 'Reading', 'Music', 'Travel', 'Orange Cats'];

  return (
    <div className="min-h-dvh flex flex-col bg-[#0d1117] text-[#f0f6fc]">
      <Navbar />

      <main id="main-content" className="flex-1">
        <section className="bg-[#0d1117] gh-grid-bg border-b border-[#30363d]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#fb923c] uppercase mb-3">
              <OrangeCatMark className="size-5" />
              <span>azahrul / now.md</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#f0f6fc] mb-3">
              {language === 'id' ? 'Catatan Personal' : 'Personal Details'}
            </h1>
            <p className="text-sm sm:text-base text-[#8b949e]">
              {language === 'id' ? 'Di luar pekerjaan, dashboard, dan kode.' : 'Beyond dashboards, pipelines, and code.'}
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
          {/* Now */}
          <section className="gh-card p-6">
            <h2 className="text-xs font-mono uppercase text-[#fb923c] mb-3">Now</h2>
            <p className="text-base sm:text-lg text-[#c9d1d9] leading-relaxed">
              {language === 'id'
                ? 'Saat ini berfokus mengoptimalkan analitik performa armada di PT Lestari Jaya Raya Logistics sambil memperdalam arsitektur data engineering (Airflow, SQL warehousing, dan otomasi pipeline).'
                : 'Currently scaling fleet operational analytics at PT Lestari Jaya Raya Logistics while deepening data engineering fundamentals across SQL warehousing, Airflow, and automated pipelines.'}
            </p>
          </section>

          {/* Values */}
          <section>
            <h2 className="text-xs font-mono uppercase text-[#fb923c] mb-4">Values</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {values.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="gh-card p-5 flex flex-col gap-3">
                    <div className="size-9 rounded-md bg-[#21262d] border border-[#30363d] flex items-center justify-center text-[#f97316]">
                      <Icon className="size-4" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-semibold text-[#f0f6fc]">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Favorite Books */}
          <section>
            <h2 className="text-xs font-mono uppercase text-[#fb923c] mb-4">Favorite Books</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {books.map((book) => (
                <div key={book.title} className="gh-card p-5">
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="text-base font-bold text-[#f0f6fc]">{book.title}</h3>
                    <span className="text-xs font-mono text-[#8b949e] shrink-0">{book.author}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#8b949e]">
                    <span className="text-[#fb923c] font-mono mr-1.5">Takeaway:</span>
                    {book.learned}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Interests */}
          <section>
            <h2 className="text-xs font-mono uppercase text-[#fb923c] mb-4">Interests &amp; Hobbies</h2>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span key={interest} className="gh-pill font-mono text-xs">
                  {interest}
                </span>
              ))}
            </div>
          </section>

          {/* Mini Timeline */}
          <section>
            <h2 className="text-xs font-mono uppercase text-[#fb923c] mb-4">Mini Timeline</h2>
            <ol className="space-y-4 border-l border-[#30363d] pl-5 ml-2">
              <li className="relative">
                <span className="absolute -left-[25px] top-1.5 size-2.5 rounded-full bg-[#3fb950]" aria-hidden="true" />
                <span className="text-xs font-mono text-[#3fb950]">2026 – Present</span>
                <h3 className="text-base font-bold text-[#f0f6fc]">Fleet Performance &amp; Data Analyst</h3>
                <p className="text-sm text-[#8b949e]">Standardizing 550+ vehicles, CPK cost modeling, and automated analytics at PT LJR Logistics.</p>
              </li>
              <li className="relative">
                <span className="absolute -left-[25px] top-1.5 size-2.5 rounded-full bg-[#f97316]" aria-hidden="true" />
                <span className="text-xs font-mono text-[#fb923c]">2024 – 2025</span>
                <h3 className="text-base font-bold text-[#f0f6fc]">E-Commerce Analytics &amp; Data Engineering</h3>
                <p className="text-sm text-[#8b949e]">Co-founded Kevin Book Store operations, shipped BI pipelines, and graduated from UNY.</p>
              </li>
              <li className="relative">
                <span className="absolute -left-[25px] top-1.5 size-2.5 rounded-full bg-[#6e7681]" aria-hidden="true" />
                <span className="text-xs font-mono text-[#8b949e]">2023</span>
                <h3 className="text-base font-bold text-[#f0f6fc]">Web Development Deep Dive</h3>
                <p className="text-sm text-[#8b949e]">Built interactive React, TypeScript, and full-stack web applications.</p>
              </li>
            </ol>
          </section>

          {/* Learning Journal (Supabase) */}
          <section>
            <h2 className="text-xs font-mono uppercase text-[#fb923c] mb-4">
              {language === 'id' ? 'Jurnal Belajar' : 'Learning Journal'}
            </h2>
            {loadingPosts ? (
              <div className="space-y-2 animate-pulse" aria-busy="true">
                <div className="h-10 bg-[#161b22] border border-[#30363d] rounded-lg" />
                <div className="h-10 bg-[#161b22] border border-[#30363d] rounded-lg" />
              </div>
            ) : learnPosts.length > 0 ? (
              <ul className="space-y-2.5">
                {learnPosts.map((post) => {
                  const date = new Date(post.published_at).toLocaleDateString(
                    language === 'id' ? 'id-ID' : 'en-US',
                    { month: 'short', day: 'numeric' }
                  );
                  const title = language === 'id' ? post.title_id || post.title_en : post.title_en;
                  return (
                    <li key={post.id} className="gh-card-interactive px-4 py-3 flex items-center gap-4">
                      <span className="text-xs font-mono text-[#fb923c] w-16 shrink-0 tabular-nums">
                        {date}
                      </span>
                      <Link
                        to={`/daily-post/${post.slug}`}
                        className="text-sm font-semibold text-[#f0f6fc] hover:text-[#58a6ff] hover:underline"
                      >
                        {title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="gh-card p-6 text-sm text-[#8b949e] flex items-center justify-between gap-4">
                <span>{language === 'id' ? 'Belum ada catatan belajar terbaru.' : 'No learning updates published yet.'}</span>
                <Button href="/daily-post" variant="outline" size="sm">
                  <BookOpen className="size-3.5" aria-hidden="true" />
                  <span>Daily Post</span>
                </Button>
              </div>
            )}
          </section>

          {/* Say Hi CTA */}
          <section className="gh-card p-8 text-center">
            <div className="inline-flex items-center justify-center size-11 rounded-full bg-[#21262d] border border-[#30363d] text-[#f97316] mb-4">
              <MessageCircle className="size-5" aria-hidden="true" />
            </div>
            <h2 className="text-2xl font-bold text-[#f0f6fc] mb-2">Say Hi</h2>
            <p className="text-sm text-[#8b949e] mb-6 max-w-md mx-auto">
              If you want to talk about data, fleet analytics, books, or career growth, feel free to reach out.
            </p>
            <Button href="mailto:azahrulsmavo@gmail.com" variant="primary" size="md">
              <Sparkles className="size-4" aria-hidden="true" />
              <span>Contact Me</span>
            </Button>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Personal;
