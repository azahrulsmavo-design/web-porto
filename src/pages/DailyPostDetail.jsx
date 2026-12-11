import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Share2, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../lib/supabase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import { OrangeCatMark } from '../components/OrangeCatIcon';

const DailyPostDetail = () => {
  const { slug } = useParams();
  const { language } = useLanguage();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    try {
      if (!supabase) throw new Error('Database not configured');
      const { data, error: fetchError } = await supabase
        .from('daily_posts')
        .select('*')
        .eq('slug', slug)
        .single();

      if (fetchError) throw fetchError;
      setPost(data);
    } catch (err) {
      console.error('Error fetching post:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const calculateReadingTime = (text) => {
    const words = text ? text.split(/\s+/).length : 0;
    return Math.max(1, Math.ceil(words / 200));
  };

  if (loading) {
    return (
      <div className="min-h-dvh flex flex-col bg-[#0d1117] text-[#f0f6fc]">
        <Navbar />
        <main id="main-content" className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-14 space-y-5 animate-pulse">
          <div className="h-4 w-32 bg-[#21262d] rounded" />
          <div className="h-10 w-5/6 bg-[#21262d] rounded" />
          <div className="h-64 w-full bg-[#161b22] border border-[#30363d] rounded-xl" />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-dvh flex flex-col bg-[#0d1117] text-[#f0f6fc]">
        <Navbar />
        <main id="main-content" className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="gh-card p-10 text-center max-w-md w-full">
            <OrangeCatMark className="size-12 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Post Not Found</h1>
            <p className="text-sm text-[#8b949e] mb-6">
              The article you are looking for does not exist or has been removed.
            </p>
            <Button href="/daily-post" variant="primary" size="sm">
              Back to Daily Posts
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const title = language === 'id' ? post.title_id || post.title_en : post.title_en;
  const content = language === 'id' ? post.content_id || post.content_en : post.content_en;
  const date = new Date(post.published_at).toLocaleDateString(
    language === 'id' ? 'id-ID' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );
  const readingTime = calculateReadingTime(content);

  const renderContent = (text) => {
    if (!text) return null;
    return (
      <div className="space-y-5 text-base text-[#c9d1d9] leading-relaxed">
        {text.split('\n').map((paragraph, index) => {
          const cleanPara = paragraph.trim();
          if (!cleanPara) return null;

          if (cleanPara.startsWith('# ')) {
            return (
              <h2 key={index} className="text-2xl font-bold mt-8 mb-2 text-[#f0f6fc]">
                {cleanPara.replace('# ', '')}
              </h2>
            );
          }
          if (cleanPara.startsWith('## ')) {
            return (
              <h3 key={index} className="text-xl font-bold mt-6 mb-2 text-[#f0f6fc]">
                {cleanPara.replace('## ', '')}
              </h3>
            );
          }
          if (cleanPara.startsWith('> ')) {
            return (
              <blockquote
                key={index}
                className="border-l-4 border-[#f97316] pl-4 italic text-[#8b949e] my-6"
              >
                {cleanPara.replace('> ', '')}
              </blockquote>
            );
          }
          if (cleanPara.startsWith('- ')) {
            return (
              <li key={index} className="ml-5 list-disc marker:text-[#f97316]">
                {cleanPara.replace('- ', '')}
              </li>
            );
          }
          return <p key={index}>{cleanPara}</p>;
        })}
      </div>
    );
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#0d1117] text-[#f0f6fc]">
      <Navbar />

      <main id="main-content" className="flex-1">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
          <Link
            to="/daily-post"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#8b949e] hover:text-[#f0f6fc] mb-8 transition-colors duration-150"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>{language === 'id' ? 'Kembali ke Postingan' : 'Back to Daily Posts'}</span>
          </Link>

          <h1 className="text-3xl sm:text-5xl font-bold text-[#f0f6fc] leading-tight mb-6">
            {title}
          </h1>

          <div className="flex items-center justify-between gap-4 border-y border-[#30363d] py-4 mb-8">
            <div className="flex items-center gap-3">
              <OrangeCatMark className="size-9" />
              <div>
                <div className="text-sm font-semibold text-[#f0f6fc]">Muhammad Azahrul R.</div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#8b949e] tabular-nums">
                  <span>{date}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" aria-hidden="true" />
                    {readingTime} {language === 'id' ? 'menit baca' : 'min read'}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Copy article link"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#21262d] border border-[#30363d] text-xs font-mono text-[#c9d1d9] hover:text-[#f0f6fc] transition-colors duration-150 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-[#3fb950]" aria-hidden="true" />
                  <span className="text-[#3fb950]">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="size-3.5" aria-hidden="true" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>

          {post.image_url && (
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-[#30363d] bg-[#010409] mb-10">
              <img src={post.image_url} alt={title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="gh-card p-6 sm:p-8">{renderContent(content)}</div>

          {post.tags && post.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="gh-pill font-mono text-xs">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default DailyPostDetail;
