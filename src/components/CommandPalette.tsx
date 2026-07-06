'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { Search, Calculator, FileText, Briefcase, Building, MessageSquare, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CommandPalette() {
  const { searchOpen, setSearchOpen, navigateTo, companies, jobs, news, kb, forumTopics } = usePlatform();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  interface SearchItem {
    title: string;
    category: string;
    view: string;
    params?: any;
    icon: React.ComponentType<any>;
  }

  // Aggregate searchable items
  const items: SearchItem[] = [
    // Calculators
    { title: 'Concrete Volume Calculator', category: 'Calculators', view: 'concrete', icon: Calculator },
    { title: 'Rebar Weight & Spacing Calculator', category: 'Calculators', view: 'rebar', icon: Calculator },
    { title: 'Project Cost Estimator', category: 'Calculators', view: 'cost', icon: Calculator },
    // Core pages
    { title: 'Job Board Listings', category: 'Pages', view: 'jobs', icon: Briefcase },
    { title: 'Employer Dashboard', category: 'Pages', view: 'employer-dashboard', icon: Briefcase },
    { title: 'Candidate Profile Hub', category: 'Pages', view: 'candidate-dashboard', icon: Briefcase },
    { title: 'Community Forum Preview', category: 'Pages', view: 'forum', icon: MessageSquare },
    { title: 'SaaS Admin Dashboard', category: 'Pages', view: 'admin', icon: Terminal },
    { title: 'AI Copy-Editing Copilot', category: 'Pages', view: 'ai-assistant', icon: Terminal },
    { title: 'Company Directory', category: 'Pages', view: 'companies', icon: Building },
    { title: 'Architectural Projects Portfolio', category: 'Pages', view: 'projects', icon: Building },
    { title: 'System Settings', category: 'Pages', view: 'settings', icon: Terminal },
    { title: 'Platform Vision & Pricing', category: 'Pages', view: 'pricing', icon: FileText },
    { title: 'About Structura Team', category: 'Pages', view: 'about', icon: FileText },
    { title: 'Support & Contact', category: 'Pages', view: 'contact', icon: FileText },
    // Dynamic items from database
    ...companies.map(c => ({ title: c.name, category: 'Companies', view: 'company-profile', params: { id: c.id }, icon: Building })),
    ...jobs.map(j => ({ title: j.title, category: 'Jobs', view: 'jobs', icon: Briefcase })),
    ...news.map(n => ({ title: n.title, category: 'News', view: 'news-detail', params: { slug: n.slug }, icon: FileText })),
    ...kb.map(k => ({ title: k.title, category: 'Knowledge Center', view: 'kb-article', params: { slug: k.slug }, icon: FileText })),
    ...forumTopics.map(f => ({ title: f.title, category: 'Forum discussions', view: 'forum-topic', params: { id: f.id }, icon: MessageSquare }))
  ];

  const filtered = items.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 8);

  // Keyboard navigation inside search results
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!searchOpen) return;
      if (e.key === 'Escape') {
        setSearchOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % Math.max(1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          const item = filtered[selectedIndex];
          navigateTo(item.view, item.params);
          setSearchOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, selectedIndex, filtered, navigateTo, setSearchOpen]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
          {/* Overlay blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-brand-navy/60 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-white border border-brand-stone shadow-2xl rounded-xl overflow-hidden flex flex-col z-10"
          >
            {/* Input Header */}
            <div className="flex items-center px-4 border-b border-brand-stone">
              <Search className="w-5 h-5 text-brand-warmgray mr-3" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search resources, templates, builders, calculators..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                className="w-full h-14 bg-transparent outline-none text-sm text-brand-navy placeholder-brand-warmgray/70"
              />
              <span className="text-[10px] bg-brand-beige px-2 py-1 rounded text-brand-warmgray border border-brand-beige-dark/50 select-none">
                ESC
              </span>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-brand-warmgray">
                  No matching files or tools found
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        navigateTo(item.view, item.params);
                        setSearchOpen(false);
                      }}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-colors duration-150
                        ${isSelected ? 'bg-brand-navy text-white' : 'bg-transparent text-brand-navy hover:bg-brand-beige'}`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-[#C68B59]' : 'text-brand-warmgray'}`} />
                        <span className="text-xs font-medium">{item.title}</span>
                      </div>
                      <span className={`text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 rounded border
                        ${isSelected ? 'bg-brand-navy-light border-white/20 text-white/70' : 'bg-brand-beige border-brand-beige-dark/50 text-brand-warmgray'}`}>
                        {item.category}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Sticky Action Footer */}
            <div className="px-4 py-2 bg-brand-alt border-t border-brand-stone text-[9px] font-mono text-brand-warmgray flex justify-between select-none">
              <span className="flex gap-2">
                <span>↓↑ Navigate</span>
                <span>↵ Select</span>
              </span>
              <span>Structura Search Hub</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
