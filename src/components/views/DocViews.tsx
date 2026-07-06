'use client';

import React, { useState, useEffect } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  ArrowLeft, Search, Clock, FileText, BookOpen, Share2, 
  ThumbsUp, ExternalLink, Bookmark, ChevronRight, User 
} from 'lucide-react';

export default function DocViews() {
  const { currentView } = usePlatform();

  if (currentView === 'kb-article') return <KnowledgeArticleView />;
  if (currentView === 'news') return <NewsHubView />;
  if (currentView === 'news-detail') return <NewsDetailView />;

  return <KnowledgeCenterView />;
}

// 1. KNOWLEDGE CENTER HUB VIEW
function KnowledgeCenterView() {
  const { navigateTo, kb } = usePlatform();
  const [search, setSearch] = useState('');

  const filteredArticles = kb.filter(art => 
    art.title.toLowerCase().includes(search.toLowerCase()) || 
    art.summary.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans">
      
      {/* Header */}
      <div className="flex flex-col items-start mb-12">
        <span className="text-[9px] font-mono tracking-widest text-brand-olive uppercase font-bold">Documentation Library</span>
        <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Technical Guidance Center</h1>
        <p className="text-xs text-brand-warmgray mt-2 max-w-lg">
          Reference building codes, ready-mix concrete specifications, and engineering clearances verified for ACI compliance.
        </p>
      </div>

      {/* Search Input */}
      <div className="flex items-center bg-white border border-brand-stone rounded-xl px-4 py-3 shadow-sm mb-10 max-w-xl">
        <Search className="w-4.5 h-4.5 text-brand-warmgray mr-3" />
        <input 
          type="text" 
          placeholder="Search codes, standards, ASTM numbers..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent text-xs text-brand-navy outline-none placeholder-brand-warmgray"
        />
      </div>

      {/* List of articles grouped by categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredArticles.map((art) => (
          <div
            key={art.slug}
            onClick={() => navigateTo('kb-article', { slug: art.slug })}
            className="bg-white border border-brand-stone p-6 rounded-xl shadow-sm hover:border-[#C68B59] cursor-pointer transition-colors flex flex-col items-start group"
          >
            <div className="flex justify-between items-center w-full mb-3">
              <span className="text-[9px] font-mono bg-brand-alt border border-brand-stone text-brand-warmgray px-2 py-0.5 rounded uppercase">
                {art.category}
              </span>
              <span className="text-[9px] font-mono text-brand-warmgray flex items-center gap-1">
                <Clock className="w-3 h-3" /> {art.readTime}
              </span>
            </div>

            <h3 className="text-sm font-serif font-bold text-brand-navy group-hover:text-[#C68B59] transition-colors leading-relaxed">
              {art.title}
            </h3>
            
            <p className="text-xs text-brand-warmgray mt-2 leading-relaxed">
              {art.summary}
            </p>

            <span className="text-[10px] font-mono text-[#C68B59] mt-4 flex items-center gap-1 font-semibold group-hover:text-brand-navy transition-colors">
              Read Code Details <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

// 2. KNOWLEDGE ARTICLE DETAIL VIEW
function KnowledgeArticleView() {
  const { viewParams, navigateTo, kb, addToast } = usePlatform();
  const slug = viewParams.slug || 'concrete-sub-freezing-climates';
  const article = kb.find(a => a.slug === slug) || kb[0];

  // Reading progress scroll state (simulated)
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans bg-[#FAF9F6] pb-20 relative">
      
      {/* Dynamic top Reading Progress Bar */}
      <div className="fixed top-[64px] left-0 right-0 h-1 bg-brand-stone/30 z-30">
        <div style={{ width: `${scrollProgress}%` }} className="h-full bg-[#C68B59] transition-all duration-75" />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-12">
        <button 
          onClick={() => navigateTo('kb-center')}
          className="flex items-center gap-1.5 text-xs text-brand-warmgray hover:text-brand-navy mb-8 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Knowledge Base
        </button>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Side: Sticky TOC */}
          <div className="lg:col-span-3 hidden lg:block">
            <div className="sticky top-28 flex flex-col gap-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-brand-warmgray border-b border-brand-stone pb-2">Table of Contents</h3>
              <ul className="flex flex-col gap-2.5">
                {article.toc.map(item => (
                  <li key={item.id}>
                    <a 
                      href={`#${item.id}`} 
                      className="text-xs text-brand-warmgray hover:text-brand-navy block transition-colors leading-relaxed"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Center: Article Body */}
          <div className="lg:col-span-9 bg-white border border-brand-stone p-8 rounded-xl shadow-sm">
            
            {/* Meta */}
            <div className="flex justify-between items-center text-[10px] font-mono text-brand-warmgray mb-4 uppercase tracking-wider">
              <span>Updated {article.updatedAt}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-serif text-brand-navy font-bold leading-snug mb-6 border-b border-brand-stone pb-4">
              {article.title}
            </h1>

            {/* Sections */}
            <div className="flex flex-col gap-8 text-xs text-brand-navy leading-relaxed leading-[1.6]">
              {article.sections.map((sec) => (
                <div key={sec.id} id={sec.id} className="scroll-mt-24">
                  <h2 className="text-sm font-bold text-brand-navy border-l-2 border-[#C68B59] pl-3 mb-3 uppercase tracking-wide">
                    {sec.title}
                  </h2>
                  <p className="whitespace-pre-line text-brand-warmgray">
                    {sec.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Bar */}
            <div className="flex justify-between items-center mt-12 pt-6 border-t border-brand-stone/60 text-xs">
              <button 
                onClick={() => addToast('Article saved to your profile bookmarks!', 'success')}
                className="flex items-center gap-1.5 text-brand-warmgray hover:text-brand-navy transition-colors cursor-pointer"
              >
                <Bookmark className="w-4 h-4" /> Save Article
              </button>
              <button 
                onClick={() => addToast('Share link copied to clipboard!', 'info')}
                className="flex items-center gap-1.5 text-brand-warmgray hover:text-brand-navy transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" /> Copy Link
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

// 3. CONSTRUCTION NEWS HUB VIEW
function NewsHubView() {
  const { news, navigateTo } = usePlatform();

  // Featured article matches the first element
  const featured = news.find(n => n.featured) || news[0];
  const listNews = news.filter(n => n.id !== featured.id);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans">
      
      {/* Header */}
      <div className="flex flex-col items-start mb-12">
        <span className="text-[9px] font-mono tracking-widest text-brand-olive uppercase font-bold">Industrial Magazine</span>
        <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Construction & Economic News</h1>
        <p className="text-xs text-brand-warmgray mt-2 max-w-lg">
          Read technical digests regarding material science developments, supply logistics, and regulatory tax credits.
        </p>
      </div>

      {/* Featured Article Cover */}
      {featured && (
        <div 
          onClick={() => navigateTo('news-detail', { slug: featured.slug })}
          className="bg-white border border-brand-stone rounded-2xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all grid grid-cols-1 lg:grid-cols-12 mb-12 group"
        >
          <div className="lg:col-span-7 h-80 lg:h-auto overflow-hidden">
            <img src={featured.image} alt={featured.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
          </div>
          <div className="lg:col-span-5 p-8 flex flex-col justify-center">
            <div className="flex justify-between items-center text-[10px] font-mono text-brand-warmgray uppercase mb-4">
              <span className="bg-[#C68B59]/15 text-[#C68B59] px-2.5 py-0.5 rounded font-bold">{featured.category}</span>
              <span>{featured.publishedAt}</span>
            </div>

            <h2 className="text-lg md:text-xl font-serif font-bold text-brand-navy group-hover:text-[#C68B59] transition-colors leading-snug">
              {featured.title}
            </h2>

            <p className="text-xs text-brand-warmgray mt-4 leading-relaxed">
              {featured.summary}
            </p>

            {/* Author info */}
            <div className="flex items-center gap-3 mt-6">
              <img src={featured.author.avatar} alt={featured.author.name} className="w-8 h-8 rounded-full border border-brand-stone" />
              <div>
                <h4 className="text-xs font-semibold text-brand-navy">{featured.author.name}</h4>
                <p className="text-[9px] text-brand-warmgray">{featured.author.role}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Standard grid news items */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {listNews.map((n) => (
          <div
            key={n.id}
            onClick={() => navigateTo('news-detail', { slug: n.slug })}
            className="bg-white border border-brand-stone rounded-xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all group flex flex-col"
          >
            <div className="h-48 overflow-hidden">
              <img src={n.image} alt={n.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>

            <div className="p-6 flex flex-col flex-1">
              <div className="flex justify-between items-center text-[10px] font-mono text-brand-warmgray uppercase mb-3">
                <span className="text-brand-navy font-semibold">{n.category}</span>
                <span>{n.publishedAt}</span>
              </div>

              <h3 className="text-sm font-serif font-bold text-brand-navy group-hover:text-[#C68B59] transition-colors">
                {n.title}
              </h3>

              <p className="text-xs text-brand-warmgray mt-3 leading-relaxed">
                {n.summary}
              </p>

              <span className="text-[10px] font-mono text-[#C68B59] mt-6 flex items-center gap-1 font-semibold mt-auto">
                Read Full Digest <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

// 4. NEWS DETAIL VIEW
function NewsDetailView() {
  const { viewParams, navigateTo, news, addToast } = usePlatform();
  const slug = viewParams.slug || 'future-low-carbon-concrete';
  const article = news.find(n => n.slug === slug) || news[0];

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 font-sans">
      
      {/* Back button */}
      <button 
        onClick={() => navigateTo('news')}
        className="flex items-center gap-1.5 text-xs text-brand-warmgray hover:text-brand-navy mb-8 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to News
      </button>

      {/* Hero Category and meta */}
      <div className="flex items-center justify-between text-[10px] font-mono text-brand-warmgray mb-4 uppercase tracking-wider">
        <span className="bg-[#C68B59]/15 text-[#C68B59] px-2.5 py-0.5 rounded font-bold">{article.category}</span>
        <span>{article.publishedAt} • {article.readTime}</span>
      </div>

      {/* News Title */}
      <h1 className="text-2xl md:text-3xl font-serif text-brand-navy font-bold leading-snug mb-6">
        {article.title}
      </h1>

      {/* Author details */}
      <div className="flex items-center gap-3 border-b border-brand-stone pb-6 mb-8">
        <img src={article.author.avatar} alt={article.author.name} className="w-9 h-9 rounded-full border border-brand-stone" />
        <div>
          <h4 className="text-xs font-semibold text-brand-navy">{article.author.name}</h4>
          <p className="text-[9px] text-brand-warmgray">{article.author.role}</p>
        </div>
      </div>

      {/* Big Cover Image */}
      <div className="rounded-xl overflow-hidden h-72 md:h-96 bg-brand-stone mb-10 shadow-sm">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
      </div>

      {/* Article content */}
      <div className="flex flex-col gap-6 text-xs text-brand-navy leading-relaxed leading-[1.65]">
        {article.content.map((p, idx) => (
          <p key={idx} className="text-brand-warmgray">
            {p}
          </p>
        ))}
      </div>

      {/* Pull Quote Frame Accent */}
      <div className="my-10 bg-brand-alt border-l-4 border-[#C68B59] p-6 rounded-r-lg font-serif italic text-sm text-brand-navy">
        "Transitioning to low-carbon concrete mixes isn't merely an administrative tick for green certifications; it is an evolution in concrete material curing calculations that structural teams must adopt immediately."
      </div>

      {/* Share / Social */}
      <div className="flex items-center gap-4 mt-12 pt-6 border-t border-brand-stone text-xs text-brand-warmgray font-mono">
        <span>Did you find this helpful?</span>
        <button 
          onClick={() => addToast('Thanks for liking!', 'success')}
          className="flex items-center gap-1 text-brand-navy hover:text-[#C68B59] transition-colors cursor-pointer"
        >
          <ThumbsUp className="w-4 h-4" /> Like Article
        </button>
        <button 
          onClick={() => addToast('Link copied!', 'info')}
          className="flex items-center gap-1 text-brand-navy hover:text-[#C68B59] transition-colors cursor-pointer ml-auto"
        >
          <Share2 className="w-4 h-4" /> Share Article
        </button>
      </div>

    </div>
  );
}
