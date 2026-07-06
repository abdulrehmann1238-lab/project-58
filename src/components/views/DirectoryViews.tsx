'use client';

import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  ArrowLeft, Search, Star, MapPin, Users, Award, 
  Clock, Compass, Calendar, User, CheckCircle2, ChevronRight 
} from 'lucide-react';

export default function DirectoryViews() {
  const { currentView, navigateTo } = usePlatform();

  if (currentView === 'company-profile') return <CompanyProfileView />;
  if (currentView === 'projects') return <ProjectsHubView />;
  if (currentView === 'project-detail') return <ProjectDetailView />;

  return <CompanyDirectoryView />;
}

// 1. COMPANY DIRECTORY VIEW
function CompanyDirectoryView() {
  const { navigateTo, companies } = usePlatform();
  const [search, setSearch] = useState('');
  const [filterService, setFilterService] = useState('All');

  // Filter logic
  const filteredCompanies = companies.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.location.toLowerCase().includes(search.toLowerCase());
    
    const matchesService = filterService === 'All' || 
                           c.services.some(s => s.toLowerCase().includes(filterService.toLowerCase()));
    
    return matchesSearch && matchesService;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans">
      
      {/* Header */}
      <div className="flex flex-col items-start mb-12">
        <span className="text-[9px] font-mono tracking-widest text-brand-olive uppercase font-bold">Network Hub</span>
        <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Builder & Architect Registry</h1>
        <p className="text-xs text-brand-warmgray mt-2 max-w-lg">
          Connect with vetted structural engineers, concrete suppliers, and design-forward architecture studios.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white border border-brand-stone p-4 rounded-xl shadow-sm">
        <div className="flex-1 flex items-center bg-brand-alt border border-brand-stone rounded px-3 py-2">
          <Search className="w-4 h-4 text-brand-warmgray mr-2" />
          <input 
            type="text" 
            placeholder="Search by company name or region..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-xs text-brand-navy outline-none placeholder-brand-warmgray"
          />
        </div>
        <div className="flex gap-2">
          {['All', 'Foundations', 'Architecture', 'Timber', 'Steel'].map((service) => (
            <button
              key={service}
              onClick={() => setFilterService(service)}
              className={`px-4 py-2 text-xs font-semibold rounded border transition-all cursor-pointer
                ${filterService === service 
                  ? 'bg-brand-navy border-brand-navy text-white shadow-sm' 
                  : 'bg-brand-alt border-brand-stone text-brand-navy hover:bg-brand-beige'}`}
            >
              {service}
            </button>
          ))}
        </div>
      </div>

      {/* List of Builders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredCompanies.map((c) => (
          <div
            key={c.id}
            onClick={() => navigateTo('company-profile', { id: c.id })}
            className="bg-white border border-brand-stone rounded-xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col group"
          >
            {/* Header image */}
            <div className="h-40 overflow-hidden relative">
              <img src={c.heroImage} alt={c.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute top-4 left-4 bg-brand-navy/90 backdrop-blur-md px-3 py-1 rounded text-white text-[9px] font-mono tracking-wider border border-[#2D3E64]">
                EST. {c.founded}
              </div>
            </div>

            {/* Profile Detail */}
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-serif font-bold text-brand-navy group-hover:text-[#C68B59] transition-colors">{c.name}</h3>
                  <p className="text-[10px] text-brand-warmgray mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {c.location}
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-brand-beige/50 border border-brand-beige-dark/30 px-2 py-0.5 rounded text-[10px] text-brand-navy font-bold">
                  <Star className="w-3.5 h-3.5 fill-[#C68B59] text-[#C68B59]" /> {c.rating.toFixed(1)}
                </div>
              </div>

              <p className="text-[11px] text-brand-warmgray/90 mt-4 leading-relaxed line-clamp-3">
                {c.description}
              </p>

              {/* Tagged services */}
              <div className="flex flex-wrap gap-1.5 mt-6 mb-2">
                {c.services.slice(0, 3).map((s, idx) => (
                  <span key={idx} className="text-[8px] font-mono bg-brand-alt border border-brand-stone text-brand-warmgray px-2 py-0.5 rounded">
                    {s}
                  </span>
                ))}
                {c.services.length > 3 && (
                  <span className="text-[8px] font-mono text-brand-warmgray py-0.5">+{c.services.length - 3} more</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

// 2. COMPANY PROFILE VIEW
function CompanyProfileView() {
  const { viewParams, navigateTo, companies, projects } = usePlatform();
  const builderId = viewParams.id || 'apex-structures';
  const builder = companies.find(c => c.id === builderId) || companies[0];

  // Projects associated with this company
  const companyProjects = projects.filter(p => p.companyId === builder.id);

  return (
    <div className="bg-[#FAF9F6] font-sans pb-16">
      
      {/* 1. Profile Hero Cover */}
      <div className="h-64 md:h-80 w-full relative">
        <img src={builder.heroImage} alt={builder.name} className="w-full h-full object-cover grayscale brightness-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/35 to-transparent" />
        
        {/* Back Link */}
        <button 
          onClick={() => navigateTo('companies')}
          className="absolute top-6 left-6 flex items-center gap-1.5 text-xs text-white/80 hover:text-white bg-brand-navy/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Registry
        </button>

        {/* Floating Cover Meta */}
        <div className="absolute bottom-8 left-6 right-6 max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4 text-white">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded bg-[#C68B59] flex items-center justify-center text-brand-navy font-serif font-bold text-lg shadow-md border border-white/10">
                {builder.logo}
              </span>
              <div>
                <h1 className="text-xl md:text-2xl font-serif font-bold">{builder.name}</h1>
                <p className="text-xs text-white/70 italic mt-0.5">{builder.tagline}</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-white/80 font-mono">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#C68B59]" /> {builder.location}</span>
            <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-[#C68B59] text-[#C68B59]" /> {builder.rating} Rating</span>
          </div>
        </div>
      </div>

      {/* 2. Profiles Core grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
        
        {/* Left Side: Services & Description */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* About Company */}
          <div className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm">
            <h2 className="text-base font-serif font-bold text-brand-navy border-b border-brand-stone pb-3 mb-4">Firm Overview</h2>
            <p className="text-xs text-brand-warmgray leading-relaxed mb-6">
              {builder.aboutText}
            </p>
            
            {/* Gallery portfolio */}
            {builder.gallery && builder.gallery.length > 0 && (
              <div>
                <h3 className="text-xs font-mono uppercase tracking-wider text-brand-navy mb-4">Job Site Progress Photo Record</h3>
                <div className="grid grid-cols-3 gap-4">
                  {builder.gallery.map((img, idx) => (
                    <img key={idx} src={img} alt="Build phase" className="w-full h-32 object-cover rounded-lg border border-brand-stone hover:brightness-95 transition-all" />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Connected Projects */}
          <div className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm">
            <h2 className="text-base font-serif font-bold text-brand-navy border-b border-brand-stone pb-3 mb-6">Designed Slabs & Projects</h2>
            {companyProjects.length === 0 ? (
              <p className="text-xs text-brand-warmgray font-mono italic">No active structural projects documented on this platform yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {companyProjects.map(proj => (
                  <div 
                    key={proj.id}
                    onClick={() => navigateTo('project-detail', { id: proj.id })}
                    className="border border-brand-stone rounded-lg overflow-hidden cursor-pointer hover:border-[#C68B59] transition-all group"
                  >
                    <img src={proj.image} alt={proj.title} className="w-full h-32 object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
                    <div className="p-4">
                      <span className="text-[9px] font-mono text-brand-warmgray uppercase tracking-wider">{proj.location}</span>
                      <h4 className="text-xs font-semibold text-brand-navy mt-0.5">{proj.title}</h4>
                      <p className="text-[10px] text-brand-warmgray mt-2 flex items-center gap-1 font-semibold text-[#C68B59]">
                        Inspect Project <ChevronRight className="w-3 h-3" />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Sidebar Stats, Awards & Timeline */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Services list card */}
          <div className="bg-white border border-brand-stone p-6 rounded-xl shadow-sm">
            <h3 className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold mb-4">Structural Services</h3>
            <ul className="flex flex-col gap-2">
              {builder.services.map((serv, idx) => (
                <li key={idx} className="text-xs text-brand-navy font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-olive-light flex-shrink-0" />
                  {serv}
                </li>
              ))}
            </ul>
          </div>

          {/* Stats card */}
          <div className="bg-brand-navy text-white p-6 rounded-xl border border-brand-navy-light shadow-md">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#C68B59] mb-4">Firm Tonnage & Stats</h3>
            <div className="flex flex-col gap-4">
              {builder.statistics.map((stat, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <span className="text-white/60">{stat.label}</span>
                  <span className="font-mono font-bold text-[#FAF9F6]">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline and awards */}
          <div className="bg-white border border-brand-stone p-6 rounded-xl shadow-sm">
            <h3 className="text-xs font-mono uppercase tracking-wider text-brand-navy mb-4">Firm Timeline</h3>
            <div className="relative border-l border-brand-stone pl-4 ml-2 flex flex-col gap-6">
              {builder.timeline.map((t, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-brand-olive-light border border-white" />
                  <span className="text-[10px] font-mono text-[#C68B59] font-bold">{t.year}</span>
                  <p className="text-[11px] text-brand-navy mt-0.5 leading-relaxed">{t.event}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

// 3. PROJECTS PORTFOLIO HUB VIEW
function ProjectsHubView() {
  const { navigateTo, projects } = usePlatform();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans">
      
      {/* Header */}
      <div className="flex flex-col items-start mb-12">
        <span className="text-[9px] font-mono tracking-widest text-brand-olive uppercase font-bold">Showcase Gallery</span>
        <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Architectural Concrete Portfolio</h1>
        <p className="text-xs text-brand-warmgray mt-2 max-w-lg">
          Explore award-winning commercial infrastructure and residential custom designs completed using our compliance platform.
        </p>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((p) => (
          <div
            key={p.id}
            onClick={() => navigateTo('project-detail', { id: p.id })}
            className="bg-white border border-brand-stone rounded-xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all group"
          >
            {/* Project Image */}
            <div className="h-64 overflow-hidden relative">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute top-4 right-4 bg-brand-navy/95 text-[#FAF9F6] text-[10px] font-mono px-3 py-1 rounded border border-[#2D3E64]">
                BUDGET: {p.budget}
              </div>
            </div>

            {/* Project Copy */}
            <div className="p-6">
              <div className="flex justify-between items-center text-[10px] font-mono text-brand-warmgray uppercase tracking-wider">
                <span>{p.location}</span>
                <span>COMPLETED {p.completionYear}</span>
              </div>
              
              <h3 className="text-lg font-serif font-bold text-brand-navy group-hover:text-[#C68B59] transition-colors mt-2">{p.title}</h3>
              <p className="text-xs text-[#C68B59] mt-0.5">Architect: {p.companyName}</p>

              <p className="text-xs text-brand-warmgray leading-relaxed mt-4 line-clamp-2">
                {p.description}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

// 4. PROJECT DETAIL VIEW
function ProjectDetailView() {
  const { viewParams, navigateTo, projects } = usePlatform();
  const projId = viewParams.id || 'horizon-pavilion';
  const proj = projects.find(p => p.id === projId) || projects[0];

  // Visual Slider State (For Before/After Comparison)
  const [sliderPosition, setSliderPosition] = useState(50); // percentage

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(parseFloat(e.target.value));
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 font-sans">
      
      {/* Back link */}
      <button 
        onClick={() => navigateTo('projects')}
        className="flex items-center gap-1.5 text-xs text-brand-warmgray hover:text-brand-navy mb-8 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
      </button>

      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-brand-stone pb-6 mb-8 gap-4">
        <div>
          <span className="text-[9px] font-mono tracking-widest text-[#C68B59] uppercase font-bold">{proj.location} • COMPLETED {proj.completionYear}</span>
          <h1 className="text-2xl md:text-3xl font-serif text-brand-navy font-bold mt-2">{proj.title}</h1>
          <p className="text-xs text-brand-warmgray mt-1">Slab Project managed by <span className="text-brand-navy font-semibold">{proj.companyName}</span></p>
        </div>
        <div className="flex flex-col text-left md:text-right">
          <span className="text-[10px] font-mono text-brand-warmgray uppercase tracking-wider">Project Budget</span>
          <span className="text-lg font-serif font-bold text-brand-navy">{proj.budget} Value</span>
        </div>
      </div>

      {/* Interactive Before/After image comparison slider */}
      <div className="relative aspect-video w-full max-h-[480px] bg-brand-stone rounded-2xl overflow-hidden mb-12 shadow-md">
        
        {/* Before image (Excavation) */}
        <img 
          src={proj.beforeImage} 
          alt="Site Excavation Phase" 
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 select-none"
        />
        <div className="absolute top-4 left-4 bg-brand-navy/90 text-white text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded border border-[#2D3E64] select-none">
          Before: Excavation
        </div>

        {/* After image (Finished structural pour) */}
        <div 
          className="absolute inset-y-0 left-0 right-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img 
            src={proj.afterImage} 
            alt="Completed Pour Phase" 
            className="absolute inset-0 w-full h-full object-cover select-none"
            style={{ width: '100vw', maxWidth: '100vw' }} // prevent compression
          />
          <div className="absolute top-4 right-4 bg-brand-olive/90 text-white text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded border border-[#2D3E64] select-none whitespace-nowrap">
            After: Cured Structure
          </div>
        </div>

        {/* Slider input handle overlay */}
        <div 
          className="absolute inset-y-0 w-[2px] bg-white cursor-ew-resize flex items-center justify-center z-10"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="w-8 h-8 rounded-full bg-white text-brand-navy flex items-center justify-center shadow-lg border border-brand-stone select-none text-xs font-serif font-bold">
            ↔
          </div>
        </div>

        {/* Actual invisible range input */}
        <input 
          type="range" 
          min="0" 
          max="100" 
          step="0.1"
          value={sliderPosition} 
          onChange={handleSliderChange}
          className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-20"
        />

      </div>

      {/* Grid Specs and details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Description & specs */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm">
            <h3 className="text-sm font-serif font-bold text-brand-navy border-b border-brand-stone pb-3 mb-4">Project Overview</h3>
            <p className="text-xs text-brand-warmgray leading-relaxed">
              {proj.description}
            </p>
          </div>

          {/* Blueprint specifications */}
          <div className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm">
            <h3 className="text-sm font-serif font-bold text-brand-navy border-b border-brand-stone pb-3 mb-4">Materials & Concrete Blueprint Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {proj.specs.map((spec, idx) => (
                <div key={idx} className="bg-brand-alt border border-brand-stone p-3 rounded text-xs">
                  <span className="text-[10px] text-brand-warmgray uppercase font-mono">{spec.label}</span>
                  <p className="text-brand-navy font-semibold mt-0.5">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Team & Schedule */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Construction Timeline steps */}
          <div className="bg-white border border-brand-stone p-6 rounded-xl shadow-sm">
            <h3 className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold mb-4">Build Phase Schedule</h3>
            <div className="flex flex-col gap-5">
              {proj.timeline.map((step, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="w-4 h-4 rounded-full bg-brand-olive-light text-white text-[9px] flex items-center justify-center font-bold">
                      ✓
                    </span>
                    {idx < proj.timeline.length - 1 && (
                      <span className="w-[1.5px] bg-brand-stone h-10 mt-1" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-brand-navy">{step.step}</h4>
                    <p className="text-[10px] text-brand-warmgray mt-0.5">{step.date} • {step.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certified team card */}
          <div className="bg-brand-navy text-white p-6 rounded-xl border border-brand-navy-light shadow-md">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#C68B59] mb-4">Certified Project Team</h3>
            <ul className="flex flex-col gap-2.5 text-xs text-white/80">
              {proj.team.map((member, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-[#C68B59]" />
                  {member}
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
}
