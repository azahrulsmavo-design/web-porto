import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, Calendar, BookOpen, Search, ArrowUpDown, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../lib/supabase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { OrangeCatMark } from '../components/OrangeCatIcon';

const DailyPost = () => {
  const { language } = useLanguage();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      if (!supabase) {
        setPosts([]);
        return;
      }
      const { data, error } = await supabase
        .from('daily_posts')
        .select('*')
        .eq('status', 'published')
        .eq('post_type', 'daily')
        .order('published_at', { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const filteredPosts = useMemo(() => {
    let result = [...posts];

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter((post) => {
        const title = (
          language === 'id' ? post.title_id || post.title_en : post.title_en || ''
        ).toLowerCase();
        const content = (
          language === 'id' ? post.content_id || post.content_en : post.content_en || ''
        ).toLowerCase();
        return title.includes(lowerQuery) || content.includes(lowerQuery);
      });
    }

    if (selectedDate) {
      result = result.filter((post) => {
        const postDate = new Date(post.published_at).toISOString().split('T')[0];
        return postDate === selectedDate;
      });
    }

    result.sort((a, b) => {
      const dateA = new Date(a.published_at).getTime();
      const dateB = new Date(b.published_at).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [posts, searchQuery, selectedDate, sortOrder, language]);

  return (
    <div className="min-h-dvh flex flex-col bg-[#0d1117] text-[#f0f6fc]">
      <Navbar />

      <main id="main-content" className="flex-1">
        <section className="bg-[#0d1117] gh-grid-bg border-b border-[#30363d]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#fb923c] uppercase mb-3">
              <BookOpen className="size-4" aria-hidden="true" />
              <span>Discussions &amp; Notes</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#f0f6fc] mb-3">
              {language === 'id' ? 'Postingan Harian' : 'Daily Post'}
            </h1>
            <p className="text-sm sm:text-base text-[#8b949e] max-w-2xl">
              {language === 'id'
                ? 'Kumpulan catatan singkat, refleksi, dan ide yang layak dibagikan.'
                : 'Short reflections, analytical notes, and ideas worth sharing.'}
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          {/* Controls */}
          <div className="gh-card p-3.5 mb-8 flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#8b949e] pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label={language === 'id' ? 'Cari judul postingan' : 'Search post titles'}
                placeholder={language === 'id' ? 'Cari judul atau topik...' : 'Search titles or topics...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-[#010409] border border-[#30363d] rounded-md text-sm text-[#f0f6fc] placeholder:text-[#6e7681] focus:border-[#f97316] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8b949e] hover:text-[#f0f6fc] cursor-pointer"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="date"
                aria-label={language === 'id' ? 'Filter berdasarkan tanggal' : 'Filter by date'}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-2 bg-[#010409] border border-[#30363d] rounded-md text-sm text-[#f0f6fc] focus:border-[#f97316] focus:outline-none cursor-pointer"
              />

              <button
                type="button"
                onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#21262d] border border-[#30363d] rounded-md text-sm text-[#c9d1d9] hover:text-[#f0f6fc] transition-colors duration-150 cursor-pointer"
              >
                <ArrowUpDown className="size-4 text-[#f97316]" aria-hidden="true" />
                <span>
                  {sortOrder === 'desc'
                    ? language === 'id'
                      ? 'Terbaru'
                      : 'Newest'
                    : language === 'id'
                    ? 'Terlama'
                    : 'Oldest'}
                </span>
              </button>

              {selectedDate && (
                <button
                  type="button"
                  onClick={() => setSelectedDate('')}
                  aria-label="Reset date filter"
                  className="p-2 text-[#8b949e] hover:text-[#f0f6fc] cursor-pointer"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Feed */}
          {loading ? (
            <div className="space-y-4" aria-busy="true" aria-label="Loading posts">
              {[1, 2, 3].map((n) => (
                <div key={n} className="gh-card p-6 space-y-3 animate-pulse">
                  <div className="h-4 w-32 bg-[#21262d] rounded" />
                  <div className="h-6 w-3/4 bg-[#21262d] rounded" />
                  <div className="h-4 w-full bg-[#21262d] rounded" />
                </div>
              ))}
            </div>
          ) : filteredPosts.length > 0 ? (
            <div className="space-y-4">
              {filteredPosts.map((post) => {
                const title = language === 'id' ? post.title_id || post.title_en : post.title_en;
                const content = language === 'id' ? post.content_id || post.content_en : post.content_en;
                const date = new Date(post.published_at).toLocaleDateString(
                  language === 'id' ? 'id-ID' : 'en-US',
                  { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }
                );

                let raw = content || '';
                if (post.format === 'json') {
                  try {
                    const parsed = JSON.parse(raw);
                    raw = typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
                  } catch {
                    // keep raw
                  }
                }
                const excerpt = raw
                  .replace(/[#*`]/g, '')
                  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
                  .replace(/\n+/g, ' ')
                  .trim();

                return (
                  <article key={post.id} className="gh-card-interactive p-5 sm:p-6">
                    <Link to={`/daily-post/${post.slug}`} className="block group">
                      {post.image_url && (
                        <div className="h-48 sm:h-60 mb-4 overflow-hidden rounded-lg border border-[#30363d] bg-[#010409]">
                          <img
                            src={post.image_url}
                            alt={title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#8b949e] mb-2">
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <Calendar className="size-3.5 text-[#f97316]" aria-hidden="true" />
                          {date}
                        </span>
                        {post.tags &&
                          post.tags.map((tag) => (
                            <span key={tag} className="gh-pill text-[11px]">
                              #{tag}
                            </span>
                          ))}
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold text-[#f0f6fc] group-hover:text-[#fb923c] transition-colors duration-150 mb-2">
                        {title}
                      </h2>

                      <p className="text-sm text-[#8b949e] leading-relaxed line-clamp-3">
                        {excerpt.length > 220 ? `${excerpt.slice(0, 220)}...` : excerpt}
                      </p>
                    </Link>

                    <div className="pt-4 mt-4 border-t border-[#21262d] flex items-center justify-between">
                      <Link
                        to={`/daily-post/${post.slug}`}
                        className="text-xs font-semibold text-[#fb923c] hover:underline"
                      >
                        {language === 'id' ? 'Baca selengkapnya →' : 'Read article →'}
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleCopy(title, post.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8b949e] hover:text-[#f0f6fc] transition-colors duration-150 cursor-pointer"
                      >
                        {copiedId === post.id ? (
                          <>
                            <Check className="size-3.5 text-[#3fb950]" aria-hidden="true" />
                            <span className="text-[#3fb950]">
                              {language === 'id' ? 'Tersalin' : 'Copied'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" aria-hidden="true" />
                            <span>{language === 'id' ? 'Salin Judul' : 'Copy Headline'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="gh-card p-12 text-center">
              <OrangeCatMark className="size-10 mx-auto mb-3" />
              <p className="text-sm text-[#8b949e] mb-4">
                {language === 'id' ? 'Belum ada postingan yang ditemukan.' : 'No posts found.'}
              </p>
              {searchQuery || selectedDate ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedDate('');
                  }}
                >
                  {language === 'id' ? 'Bersihkan filter' : 'Clear filters'}
                </Button>
              ) : (
                <Button href="/cases" variant="outline" size="sm">
                  {language === 'id' ? 'Lihat Proyek' : 'Explore Projects'}
                </Button>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DailyPost;
