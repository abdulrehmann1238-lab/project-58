'use client';

import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { Search, Compass, ChevronDown, Check, User, ShieldAlert, Cpu } from 'lucide-react';

export default function Navbar() {
  const { currentView, navigateTo, userRole, setUserRole, setSearchOpen } = usePlatform();
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const navLinks = [
    { label: 'Calculators', view: 'calculators' },
    { label: 'Directory', view: 'companies' },
    { label: 'Projects', view: 'projects' },
    { label: 'Jobs', view: 'jobs' },
    { label: 'Forum', view: 'forum' },
    { label: 'News', view: 'news' },
    { label: 'Knowledge Base', view: 'kb-center' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF9F6]/80 backdrop-blur-md border-b border-brand-stone/60">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Left Side: Brand Logo */}
        <div 
          onClick={() => navigateTo('home')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded bg-brand-navy flex items-center justify-center text-[#C68B59] font-serif font-bold text-sm tracking-wider shadow-sm transition-all duration-300 group-hover:bg-[#C68B59] group-hover:text-brand-navy">
            S
          </div>
          <div>
            <h1 className="text-sm font-serif font-bold tracking-widest text-brand-navy uppercase">
              STRUCTURA
            </h1>
            <p className="text-[8px] font-mono tracking-wider text-brand-warmgray uppercase -mt-0.5">
              Build & Design Hub
            </p>
          </div>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = currentView === link.view || 
              (link.view === 'calculators' && ['concrete', 'rebar', 'cost'].includes(currentView)) ||
              (link.view === 'companies' && currentView === 'company-profile') ||
              (link.view === 'projects' && currentView === 'project-detail') ||
              (link.view === 'news' && currentView === 'news-detail') ||
              (link.view === 'kb-center' && currentView === 'kb-article');

            return (
              <button
                key={link.view}
                onClick={() => navigateTo(link.view)}
                className={`text-xs font-medium tracking-wide transition-colors relative py-1.5
                  ${isActive 
                    ? 'text-brand-navy' 
                    : 'text-brand-warmgray/80 hover:text-brand-navy'}`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C68B59]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Side: Search, Role Switcher, and AI Assistant */}
        <div className="flex items-center gap-4">
          
          {/* Quick Spotlight Search */}
          <button 
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 bg-brand-beige/60 hover:bg-brand-beige border border-brand-beige-dark/40 px-3 py-1.5 rounded-lg text-brand-warmgray transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="text-[10px] font-medium hidden sm:inline">Search...</span>
            <kbd className="hidden lg:inline-flex text-[8px] font-mono bg-white px-1.5 py-0.5 rounded border border-brand-beige-dark/50">
              ⌘K
            </kbd>
          </button>

          {/* Interactive Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-1.5 bg-white border border-brand-stone hover:bg-brand-alt/50 px-3 py-1.5 rounded-lg text-xs font-medium text-brand-navy transition-all shadow-sm"
            >
              {userRole === 'candidate' && <User className="w-3.5 h-3.5 text-brand-olive-light" />}
              {userRole === 'employer' && <Compass className="w-3.5 h-3.5 text-brand-wood" />}
              {userRole === 'admin' && <ShieldAlert className="w-3.5 h-3.5 text-brand-terracotta" />}
              
              <span className="capitalize">{userRole}</span>
              <ChevronDown className="w-3 h-3 text-brand-warmgray" />
            </button>

            {roleDropdownOpen && (
              <>
                {/* Backdrop closer */}
                <div className="fixed inset-0 z-10" onClick={() => setRoleDropdownOpen(false)} />
                
                <div className="absolute right-0 mt-2 w-48 bg-white border border-brand-stone rounded-lg shadow-xl py-1 z-20 animate-fade-in font-sans">
                  <div className="px-3 py-2 text-[10px] font-mono text-brand-warmgray border-b border-brand-stone select-none uppercase tracking-wider">
                    Select Perspective
                  </div>
                  
                  {[
                    { id: 'candidate', label: 'Job Seeker View', icon: User, desc: 'Profile, applications tracker' },
                    { id: 'employer', label: 'Employer View', icon: Compass, desc: 'Applicant pipelines, list jobs' },
                    { id: 'admin', label: 'Platform Admin', icon: ShieldAlert, desc: 'SaaS metrics, moderation' }
                  ].map((role) => (
                    <button
                      key={role.id}
                      onClick={() => {
                        setUserRole(role.id as any);
                        setRoleDropdownOpen(false);
                        // Redirect to perspective dashboard automatically
                        if (role.id === 'candidate') navigateTo('candidate-dashboard');
                        if (role.id === 'employer') navigateTo('employer-dashboard');
                        if (role.id === 'admin') navigateTo('admin');
                      }}
                      className="w-full text-left px-3 py-2 flex items-start gap-2.5 hover:bg-brand-beige transition-colors text-brand-navy"
                    >
                      <role.icon className={`w-4 h-4 mt-0.5 ${userRole === role.id ? 'text-[#C68B59]' : 'text-brand-warmgray'}`} />
                      <div className="flex-1">
                        <div className="text-xs font-semibold flex items-center justify-between">
                          {role.label}
                          {userRole === role.id && <Check className="w-3 h-3 text-[#C68B59]" />}
                        </div>
                        <p className="text-[9px] text-brand-warmgray/80 mt-0.5">{role.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* AI Drawer Floating CTA */}
          <button 
            onClick={() => navigateTo('ai-assistant')}
            className="flex items-center gap-1.5 bg-brand-navy text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm hover:bg-[#C68B59] hover:text-brand-navy transition-all group"
          >
            <Cpu className="w-3.5 h-3.5 text-[#C68B59] group-hover:text-brand-navy transition-colors animate-pulse" />
            <span className="hidden sm:inline">AI Copilot</span>
          </button>
        </div>

      </div>
    </header>
  );
}
