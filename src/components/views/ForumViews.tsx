'use client';

import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { ForumTopic } from '../../data/mockData';
import { ArrowLeft, MessageSquare, Eye, Heart, Send, User, ChevronRight, Check } from 'lucide-react';

export default function ForumViews() {
  const { currentView } = usePlatform();

  if (currentView === 'forum-topic') return <ForumTopicView />;
  
  return <ForumDirectoryView />;
}

// 1. FORUM DIRECTORY INDEX VIEW
function ForumDirectoryView() {
  const { forumTopics, navigateTo, addToast } = usePlatform();
  const [activeCategory, setActiveCategory] = useState('All');
  const [topicModalOpen, setTopicModalOpen] = useState(false);

  // New topic forms
  const [newTitle, setNewTitle] = useState('Alternative concrete curing in dry regions');
  const [newCategory, setNewCategory] = useState<'Concrete & Masonry' | 'Structural Design' | 'Business & Legal' | 'Green Building'>('Concrete & Masonry');

  const filteredTopics = activeCategory === 'All' 
    ? forumTopics 
    : forumTopics.filter(t => t.category === activeCategory);

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Forum topic posted successfully!', 'success');
    setTopicModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-brand-stone pb-6 mb-10 gap-4">
        <div>
          <span className="text-[9px] font-mono tracking-widest text-[#C68B59] uppercase font-bold">Community Board</span>
          <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Discourse Forums</h1>
          <p className="text-xs text-brand-warmgray mt-2">Discuss compliance codes, material supplies, and structural design with experts.</p>
        </div>
        <button
          onClick={() => setTopicModalOpen(true)}
          className="bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
        >
          Create New Topic
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Category filter */}
        <div className="lg:col-span-3 flex flex-col gap-2">
          <h3 className="text-xs font-mono uppercase tracking-wider text-brand-warmgray mb-2">Discussion Hubs</h3>
          {['All', 'Concrete & Masonry', 'Structural Design', 'Business & Legal', 'Green Building'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer
                ${activeCategory === cat 
                  ? 'bg-brand-navy border-brand-navy text-white shadow-sm' 
                  : 'bg-brand-alt border-brand-stone/60 text-brand-navy hover:bg-white'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Right Side: Topics List */}
        <div className="lg:col-span-9 bg-white border border-brand-stone rounded-xl shadow-sm overflow-hidden">
          <div className="hidden md:grid grid-cols-12 px-6 py-3 bg-brand-alt border-b border-brand-stone text-[10px] font-mono text-brand-warmgray uppercase tracking-wider select-none">
            <div className="col-span-7">Topic Discussion</div>
            <div className="col-span-2 text-center">Category</div>
            <div className="col-span-1 text-center">Replies</div>
            <div className="col-span-1 text-center">Views</div>
            <div className="col-span-1 text-right">Activity</div>
          </div>

          <div className="flex flex-col divide-y divide-brand-stone/60">
            {filteredTopics.map((topic) => (
              <div
                key={topic.id}
                onClick={() => navigateTo('forum-topic', { id: topic.id })}
                className="grid grid-cols-1 md:grid-cols-12 px-6 py-5 items-center hover:bg-brand-alt/20 cursor-pointer transition-colors group"
              >
                {/* Topic Info */}
                <div className="col-span-12 md:col-span-7 flex gap-3 mb-4 md:mb-0">
                  <img src={topic.author.avatar} alt={topic.author.name} className="w-8 h-8 rounded-full border border-brand-stone" />
                  <div>
                    <h4 className="text-xs font-semibold text-brand-navy group-hover:text-[#C68B59] transition-colors leading-relaxed line-clamp-1">
                      {topic.title}
                    </h4>
                    <p className="text-[10px] text-brand-warmgray mt-0.5">
                      Started by <span className="font-semibold text-brand-navy">{topic.author.name}</span>
                    </p>
                  </div>
                </div>

                {/* Category tag */}
                <div className="col-span-6 md:col-span-2 md:text-center mb-2 md:mb-0">
                  <span className="text-[9px] font-mono bg-brand-alt border border-brand-stone px-2 py-0.5 rounded text-brand-warmgray">
                    {topic.category.split(' ')[0]}
                  </span>
                </div>

                {/* Stats */}
                <div className="col-span-2 md:col-span-1 text-left md:text-center text-xs font-mono text-brand-navy font-bold">
                  {topic.repliesCount}
                </div>
                
                <div className="col-span-2 md:col-span-1 text-left md:text-center text-xs font-mono text-brand-warmgray">
                  {topic.viewsCount}
                </div>

                <div className="col-span-2 md:col-span-1 text-right text-[10px] font-mono text-brand-warmgray">
                  {topic.updatedAt}
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 2. MOCK TOPIC CREATOR MODAL */}
      {topicModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setTopicModalOpen(false)} />
          
          <div className="bg-white border border-brand-stone rounded-xl shadow-2xl max-w-md w-full relative z-10 overflow-hidden font-sans">
            <div className="bg-brand-navy text-white p-6 border-b border-brand-navy-light">
              <h3 className="text-base font-serif font-bold">Create Community Topic</h3>
              <p className="text-[11px] text-white/60 mt-0.5">Start a discussion inside our structural network.</p>
            </div>

            <form onSubmit={handleCreateTopic} className="p-6 flex flex-col gap-4">
              <div>
                <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Topic Title</label>
                <input 
                  type="text" 
                  value={newTitle} 
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
                  required
                />
              </div>

              <div>
                <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Category Hub</label>
                <select
                  value={newCategory}
                  onChange={(e: any) => setNewCategory(e.target.value)}
                  className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
                >
                  <option value="Concrete & Masonry">Concrete & Masonry</option>
                  <option value="Structural Design">Structural Design</option>
                  <option value="Business & Legal">Business & Legal</option>
                  <option value="Green Building">Green Building</option>
                </select>
              </div>

              <div>
                <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Body Content</label>
                <textarea 
                  rows={4}
                  placeholder="Detail your question or share engineering reports..."
                  className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59] resize-none"
                  required
                />
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setTopicModalOpen(false)}
                  className="flex-1 bg-brand-alt hover:bg-brand-stone border border-brand-stone text-brand-navy py-2 rounded text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white py-2 rounded text-xs font-semibold cursor-pointer"
                >
                  Post Topic
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// 2. FORUM TOPIC DETAIL / THREAD VIEW
function ForumTopicView() {
  const { viewParams, navigateTo, forumTopics, addForumReply } = usePlatform();
  const topicId = viewParams.id || 'forum-1';
  const topic = forumTopics.find(t => t.id === topicId) || forumTopics[0];

  const [replyText, setReplyText] = useState('');

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    addForumReply(topic.id, replyText);
    setReplyText('');
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 font-sans">
      
      {/* Back to index link */}
      <button 
        onClick={() => navigateTo('forum')}
        className="flex items-center gap-1.5 text-xs text-brand-warmgray hover:text-brand-navy mb-8 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Forums
      </button>

      {/* Thread Title Header */}
      <div className="border-b border-brand-stone pb-6 mb-8">
        <span className="text-[9px] font-mono tracking-widest text-[#C68B59] uppercase font-bold">{topic.category}</span>
        <h1 className="text-xl md:text-2xl font-serif text-brand-navy font-bold mt-2 leading-snug">{topic.title}</h1>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {topic.tags.map((t, idx) => (
            <span key={idx} className="text-[8px] font-mono bg-brand-beige border border-brand-beige-dark/40 text-brand-warmgray px-2 py-0.5 rounded">
              #{t}
            </span>
          ))}
        </div>
      </div>

      {/* Message Feed list */}
      <div className="flex flex-col gap-6 mb-10">
        
        {/* Original Post */}
        <div className="bg-white border border-brand-stone rounded-xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-brand-stone/60 pb-3">
            <div className="flex items-center gap-3">
              <img src={topic.author.avatar} alt={topic.author.name} className="w-8 h-8 rounded-full border border-brand-stone" />
              <div>
                <h3 className="text-xs font-bold text-brand-navy">{topic.author.name}</h3>
                <p className="text-[9px] text-brand-warmgray">{topic.author.role}</p>
              </div>
            </div>
            
            {/* Badges */}
            <div className="flex gap-1">
              {topic.author.badges.map((b, idx) => (
                <span key={idx} className="text-[8px] font-mono bg-brand-navy text-[#FAF9F6] px-2 py-0.5 rounded">
                  {b}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs text-brand-navy leading-relaxed font-sans whitespace-pre-line">
            We are looking into integrating fly ash ready-mix concrete for all footing foundations. Has anyone completed tax clearances for commercial builds in the Denver metro area? Let us know what paperwork suppliers need to provide.
          </p>

          <div className="flex items-center gap-4 text-xs text-brand-warmgray mt-2 pt-2 border-t border-brand-alt font-mono">
            <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-brand-terracotta" /> {topic.likesCount} Likes</span>
            <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5 text-brand-olive-light" /> {topic.repliesCount} Replies</span>
          </div>
        </div>

        {/* Replies */}
        {topic.replies.map((reply) => (
          <div key={reply.id} className="bg-brand-alt/30 border border-brand-stone p-6 rounded-xl flex flex-col gap-4 ml-6 relative">
            {/* Indent Indicator line */}
            <div className="absolute -left-6 top-1/2 w-6 h-[1.5px] bg-brand-stone" />
            
            <div className="flex items-center justify-between border-b border-brand-stone/40 pb-3">
              <div className="flex items-center gap-3">
                <img src={reply.author.avatar} alt={reply.author.name} className="w-6.5 h-6.5 rounded-full border border-brand-stone" />
                <div>
                  <h3 className="text-xs font-bold text-brand-navy">{reply.author.name}</h3>
                  <p className="text-[9px] text-brand-warmgray">{reply.author.role}</p>
                </div>
              </div>
              <span className="text-[9px] font-mono text-brand-warmgray">{reply.timeAgo}</span>
            </div>

            <p className="text-xs text-brand-navy leading-relaxed font-sans">
              {reply.content}
            </p>

            <div className="flex items-center gap-2 text-xs text-brand-warmgray font-mono mt-1">
              <Heart className="w-3 h-3 text-brand-warmgray/50 cursor-pointer hover:text-brand-terracotta" /> {reply.likes} Likes
            </div>
          </div>
        ))}

      </div>

      {/* Reply input Form */}
      <form onSubmit={handleReplySubmit} className="bg-white border border-brand-stone rounded-xl p-6 shadow-sm flex flex-col gap-4 font-sans ml-6">
        <label className="text-[10px] font-mono uppercase tracking-wider text-brand-warmgray">Add Reply to Thread</label>
        <textarea
          rows={3}
          placeholder="Share engineering metrics or supply experiences..."
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          className="w-full bg-brand-alt border border-brand-stone rounded p-3 text-xs text-brand-navy outline-none focus:border-[#C68B59] resize-none"
          required
        />
        <button
          type="submit"
          className="bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white text-xs font-semibold py-2 px-4 rounded transition-colors self-end flex items-center gap-1.5 cursor-pointer"
        >
          Post Comment <Send className="w-3.5 h-3.5" />
        </button>
      </form>

    </div>
  );
}
