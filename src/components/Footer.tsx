'use client';

import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { Mail, Check, Landmark, Award } from 'lucide-react';

export default function Footer() {
  const { navigateTo, addToast } = usePlatform();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Please enter a valid email address.', 'warning');
      return;
    }
    setSubscribed(true);
    addToast('Subscribed to Structura Insights!', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-brand-navy text-[#FAF9F6] border-t border-[#2D3E64] font-sans relative overflow-hidden mt-auto">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-[#2D3E64]/60 pb-12 mb-12">
          
          {/* Col 1: Platform Pitch */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-[#C68B59] flex items-center justify-center text-brand-navy font-serif font-bold text-sm tracking-wider">
                S
              </div>
              <h2 className="text-base font-serif font-bold tracking-widest uppercase">STRUCTURA</h2>
            </div>
            <p className="text-xs text-[#FAF9F6]/60 leading-relaxed max-w-sm">
              The premier digital workspace for architects, developers, and builders. Integrating construction estimation, project portfolios, professional communities, and AI-assisted specifications.
            </p>
            <div className="flex items-center gap-6 mt-2 text-[#FAF9F6]/40 text-xs">
              <span className="flex items-center gap-1"><Landmark className="w-3.5 h-3.5 text-[#C68B59]" /> AIA Member</span>
              <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-[#C68B59]" /> AGC Certified</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-xs font-mono tracking-wider text-[#C68B59] uppercase mb-4">Calculators</h3>
            <ul className="flex flex-col gap-2.5 text-xs text-[#FAF9F6]/75">
              <li><button onClick={() => navigateTo('concrete')} className="hover:text-white transition-colors">Concrete Volume</button></li>
              <li><button onClick={() => navigateTo('rebar')} className="hover:text-white transition-colors">Rebar Grid Weights</button></li>
              <li><button onClick={() => navigateTo('cost')} className="hover:text-white transition-colors">Comprehensive Estimator</button></li>
              <li><button onClick={() => navigateTo('calculators')} className="hover:text-white transition-colors font-semibold text-[#C68B59]/90">All Estimators</button></li>
            </ul>
          </div>

          {/* Col 3: Directory & Portfolios */}
          <div>
            <h3 className="text-xs font-mono tracking-wider text-[#C68B59] uppercase mb-4">Directory</h3>
            <ul className="flex flex-col gap-2.5 text-xs text-[#FAF9F6]/75">
              <li><button onClick={() => navigateTo('companies')} className="hover:text-white transition-colors">Builders Directory</button></li>
              <li><button onClick={() => navigateTo('projects')} className="hover:text-white transition-colors">Project Showcase</button></li>
              <li><button onClick={() => navigateTo('jobs')} className="hover:text-white transition-colors">Job Board</button></li>
              <li><button onClick={() => navigateTo('forum')} className="hover:text-white transition-colors font-mono">Discourse Forums</button></li>
            </ul>
          </div>

          {/* Col 4: Newsletter Sign-up */}
          <div>
            <h3 className="text-xs font-mono tracking-wider text-[#C68B59] uppercase mb-4">Newsletter</h3>
            <p className="text-xs text-[#FAF9F6]/60 leading-relaxed mb-3">
              Get technical construction guidelines and market analysis delivered monthly.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="engineering@firm.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={subscribed}
                className="w-full bg-[#1C2541] border border-[#2D3E64] rounded px-3 py-2 text-xs text-white placeholder-[#FAF9F6]/30 focus:outline-none focus:border-[#C68B59] disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={subscribed}
                className="bg-[#C68B59] hover:bg-[#8B9474] text-brand-navy rounded px-3 transition-colors flex items-center justify-center disabled:opacity-50 cursor-pointer"
              >
                {subscribed ? <Check className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
              </button>
            </form>
          </div>

        </div>

        {/* Footer Base Metadata */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-[#FAF9F6]/40 gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <span>© 2026 Structura Platform. All rights reserved.</span>
            <button onClick={() => navigateTo('about')} className="hover:underline">About Team</button>
            <button onClick={() => navigateTo('pricing')} className="hover:underline">Pricing Plans</button>
            <button onClick={() => navigateTo('contact')} className="hover:underline">Contact Support</button>
          </div>
          <div className="flex gap-4">
            <span className="text-[#C68B59] font-semibold">PREMIUM UX DEMO</span>
            <span>DEVELOPED BY ELITE TEAM</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
