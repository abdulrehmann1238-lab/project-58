'use client';

import React from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Calculator, Building, Briefcase, MessageSquare, 
  BookOpen, Compass, Shield, Award, Users, CheckCircle, HelpCircle 
} from 'lucide-react';

export default function LandingView() {
  const { navigateTo, companies, projects, jobs, news, forumTopics } = usePlatform();

  // Highlight first two items of each dataset for preview
  const previewCompanies = companies.slice(0, 2);
  const previewProjects = projects.slice(0, 2);
  const previewJobs = jobs.slice(0, 2);
  const previewNews = news.slice(0, 2);
  const previewForum = forumTopics.slice(0, 2);

  return (
    <div className="flex flex-col flex-1 bg-[#FAF9F6] font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-32 border-b border-brand-stone/40">
        {/* Animated Architectural Grid Background */}
        <div className="absolute inset-0 architectural-grid opacity-75 pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-brand-beige/30 blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Copy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] uppercase tracking-[0.25em] text-[#C68B59] font-mono font-bold mb-4 bg-[#C68B59]/10 px-3 py-1.5 rounded-full"
            >
              The Next-Gen Construction OS
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-serif text-brand-navy font-bold leading-[1.1] tracking-tight mb-6"
            >
              Where architectural design <span className="font-serif italic text-brand-olive font-normal">meets</span> structural precision.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base text-brand-warmgray leading-relaxed max-w-xl mb-8"
            >
              Structura merges premium code compliance, concrete/rebar estimators, builder directories, and AI-powered workflow drafting into a single luxury digital workspace.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <button 
                onClick={() => navigateTo('calculators')}
                className="bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white text-xs font-semibold px-6 py-3.5 rounded-lg shadow-md transition-all flex items-center gap-2 cursor-pointer group"
              >
                Launch Estimators
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button 
                onClick={() => navigateTo('companies')}
                className="bg-white border border-brand-stone hover:bg-brand-alt/50 text-brand-navy text-xs font-semibold px-6 py-3.5 rounded-lg shadow-sm transition-all cursor-pointer"
              >
                Browse Builders
              </button>
            </motion.div>
          </div>

          {/* Hero Architecture Graphic */}
          <div className="lg:col-span-5 relative w-full aspect-square md:max-w-md lg:max-w-none mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full rounded-2xl bg-brand-stone/30 border border-brand-stone/60 p-4 shadow-xl relative overflow-hidden"
            >
              {/* Dynamic blueprint wireframe lines */}
              <div className="absolute inset-0 blueprint-grid opacity-30 bg-[#1B2A4A]/5" />
              
              {/* Simulated construction image */}
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
                alt="Architectural structure"
                className="w-full h-full object-cover rounded-xl grayscale opacity-90 contrast-110"
              />
              
              {/* Floating metrics overlay */}
              <div className="absolute bottom-8 left-8 right-8 bg-[#FAF9F6]/90 backdrop-blur-md border border-brand-stone/50 p-4 rounded-xl shadow-lg flex justify-between items-center">
                <div>
                  <p className="text-[9px] font-mono text-brand-warmgray uppercase tracking-wider">Active Slabs</p>
                  <p className="text-sm font-serif font-bold text-brand-navy mt-0.5">L.A. Civic Pavilion</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-mono text-brand-olive uppercase tracking-wider font-bold">● ONLINE</p>
                  <p className="text-xs font-mono text-brand-navy mt-0.5">3,200 PSI Cured</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PLATFORM STATISTICS */}
      <section className="bg-brand-navy text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
          {[
            { value: '$1.2B+', label: 'Active Project Bids', desc: 'Managed volume' },
            { value: '0.62', label: 'Safety EMR Rating', desc: 'Industry excellence' },
            { value: '312+', label: 'Commercial Builds', desc: 'Cured & structural' },
            { value: '14k+', label: 'Compliant Designs', desc: 'ACI 318 database' }
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-2xl md:text-3xl font-serif font-bold text-[#C68B59]">{stat.value}</span>
              <span className="text-xs font-semibold mt-1 tracking-wide">{stat.label}</span>
              <span className="text-[10px] text-white/40 font-mono mt-0.5">{stat.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CORE CHANNELS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[9px] font-mono tracking-widest text-brand-olive-light uppercase font-bold">Platform Capabilities</span>
          <h2 className="text-3xl font-serif text-brand-navy font-bold mt-2">Integrated Architectural Workspace</h2>
          <p className="text-xs text-brand-warmgray max-w-lg mt-3 leading-relaxed">
            Eliminate friction between structural blueprint modeling, supplier sourcing, regulatory safety clearances, and project bidding.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Channel: Estimators */}
          <div className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm flex flex-col items-start hover:shadow-md transition-all group">
            <div className="p-3 bg-brand-beige rounded-lg text-[#C68B59] mb-6 group-hover:bg-[#C68B59] group-hover:text-brand-navy transition-colors">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif font-bold text-brand-navy mb-2">Automated Materials Calculator</h3>
            <p className="text-xs text-brand-warmgray leading-relaxed mb-6">
              Estimate concrete truckloads, structural rebar grid weights, waste ratios, and total billing values based on active ACI specifications.
            </p>
            <button 
              onClick={() => navigateTo('calculators')}
              className="text-xs font-semibold text-[#C68B59] hover:text-brand-navy flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              Launch Estimators <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Channel: Directories */}
          <div className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm flex flex-col items-start hover:shadow-md transition-all group">
            <div className="p-3 bg-brand-beige rounded-lg text-[#C68B59] mb-6 group-hover:bg-[#C68B59] group-hover:text-brand-navy transition-colors">
              <Building className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif font-bold text-brand-navy mb-2">Verified Builder Directory</h3>
            <p className="text-xs text-brand-warmgray leading-relaxed mb-6">
              Connect with high-end architecture labs, heavy structural contractors, and certified raw materials suppliers with rating audits.
            </p>
            <button 
              onClick={() => navigateTo('companies')}
              className="text-xs font-semibold text-[#C68B59] hover:text-brand-navy flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              Open Directory <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Channel: News & Resources */}
          <div className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm flex flex-col items-start hover:shadow-md transition-all group">
            <div className="p-3 bg-brand-beige rounded-lg text-[#C68B59] mb-6 group-hover:bg-[#C68B59] group-hover:text-brand-navy transition-colors">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif font-bold text-brand-navy mb-2">Technical Knowledge Center</h3>
            <p className="text-xs text-brand-warmgray leading-relaxed mb-6">
              Reference code clearances for sub-freezing concrete pours, rebar grid gaps, soil load-bearing benchmarks, and municipal green regulations.
            </p>
            <button 
              onClick={() => navigateTo('kb-center')}
              className="text-xs font-semibold text-[#C68B59] hover:text-brand-navy flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              Read Guidelines <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. RECENT PORTAL DATA FEED */}
      <section className="bg-brand-alt py-20 border-t border-b border-brand-stone/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Feed 1: Featured Projects */}
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-end border-b border-brand-stone pb-3">
              <h3 className="text-sm font-serif font-bold text-brand-navy uppercase tracking-wide flex items-center gap-2">
                <Compass className="w-4 h-4 text-brand-olive-light" /> Premium Projects
              </h3>
              <button onClick={() => navigateTo('projects')} className="text-[10px] font-mono text-[#C68B59] hover:underline">View All</button>
            </div>
            <div className="flex flex-col gap-4">
              {previewProjects.map(proj => (
                <div 
                  key={proj.id}
                  onClick={() => navigateTo('project-detail', { id: proj.id })}
                  className="bg-white border border-brand-stone rounded-lg overflow-hidden cursor-pointer hover:shadow-md transition-all group"
                >
                  <img src={proj.image} alt={proj.title} className="w-full h-32 object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
                  <div className="p-4">
                    <span className="text-[9px] font-mono text-brand-warmgray uppercase tracking-wider">{proj.location}</span>
                    <h4 className="text-xs font-serif font-bold text-brand-navy group-hover:text-[#C68B59] transition-colors mt-0.5">{proj.title}</h4>
                    <p className="text-[11px] text-brand-warmgray/80 mt-1 line-clamp-2">{proj.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feed 2: Latest Jobs */}
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-end border-b border-brand-stone pb-3">
              <h3 className="text-sm font-serif font-bold text-brand-navy uppercase tracking-wide flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-brand-wood" /> Hot Job Openings
              </h3>
              <button onClick={() => navigateTo('jobs')} className="text-[10px] font-mono text-[#C68B59] hover:underline">View All</button>
            </div>
            <div className="flex flex-col gap-3">
              {previewJobs.map(job => (
                <div 
                  key={job.id}
                  onClick={() => navigateTo('jobs')}
                  className="bg-white border border-brand-stone p-4 rounded-lg cursor-pointer hover:border-[#C68B59] transition-colors group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-brand-olive uppercase tracking-wider bg-brand-beige px-2 py-0.5 rounded">{job.type}</span>
                    <span className="text-[9px] font-mono text-brand-warmgray">{job.postedAt}</span>
                  </div>
                  <h4 className="text-xs font-semibold text-brand-navy group-hover:text-[#C68B59] transition-colors mt-2">{job.title}</h4>
                  <p className="text-[10px] text-brand-warmgray mt-0.5">{job.companyName} • {job.location}</p>
                  <p className="text-[10px] font-semibold text-brand-navy mt-2">{job.salary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Feed 3: Forum Discussions */}
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-end border-b border-brand-stone pb-3">
              <h3 className="text-sm font-serif font-bold text-brand-navy uppercase tracking-wide flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-brand-terracotta" /> Forum Threads
              </h3>
              <button onClick={() => navigateTo('forum')} className="text-[10px] font-mono text-[#C68B59] hover:underline">View All</button>
            </div>
            <div className="flex flex-col gap-3">
              {previewForum.map(topic => (
                <div 
                  key={topic.id}
                  onClick={() => navigateTo('forum-topic', { id: topic.id })}
                  className="bg-white border border-brand-stone p-4 rounded-lg cursor-pointer hover:border-[#C68B59] transition-colors group"
                >
                  <div className="flex items-center gap-2">
                    <img src={topic.author.avatar} alt={topic.author.name} className="w-5 h-5 rounded-full" />
                    <span className="text-[10px] font-medium text-brand-navy">{topic.author.name}</span>
                    <span className="text-[8px] font-mono text-brand-warmgray ml-auto">{topic.updatedAt}</span>
                  </div>
                  <h4 className="text-xs font-semibold text-brand-navy group-hover:text-[#C68B59] transition-colors mt-2 line-clamp-1">{topic.title}</h4>
                  <div className="flex gap-1.5 mt-2.5">
                    {topic.tags.slice(0, 2).map((t, idx) => (
                      <span key={idx} className="text-[8px] font-mono bg-brand-alt border border-brand-stone text-brand-warmgray px-1.5 py-0.5 rounded">
                        #{t}
                      </span>
                    ))}
                    <span className="text-[9px] font-mono text-brand-warmgray ml-auto">{topic.repliesCount} replies</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 5. WHY STRUCTURA COMPLIANCE BRAND */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <span className="text-[9px] font-mono tracking-widest text-[#C68B59] uppercase font-bold">Engineered Integrity</span>
            <h2 className="text-3xl font-serif text-brand-navy font-bold mt-2">Why Premium Architecture Firms Rely on Us</h2>
            
            <div className="flex flex-col gap-6 mt-8">
              {[
                { title: 'Rigorous ACI 318 Standard Rules', desc: 'Every calculation is verified against structural specifications for concrete volume coefficients, rebar clear spans, and grid weight tolerances.', icon: Shield },
                { title: 'BIM-Linked Supplier Sourcing', desc: 'Seamlessly query local builder registries, precast production facilities, and ready-mix depots right from your active design calculations.', icon: Users },
                { title: 'Real-time Cost Audits', desc: 'Generate precise material take-offs and labor rates based on geographical region and building quality tiers to keep bids transparent.', icon: Award }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="p-2.5 h-10 w-10 bg-brand-beige rounded-lg text-brand-olive-light flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-brand-navy">{item.title}</h3>
                    <p className="text-xs text-brand-warmgray mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 architectural-grid opacity-25" />
            <img 
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80"
              alt="Concrete foundation construction site"
              className="w-full h-80 object-cover rounded-xl shadow-lg grayscale brightness-95"
            />
            <div className="absolute top-6 right-6 bg-brand-navy/95 text-white p-4 rounded-lg font-mono text-[10px] tracking-wider border border-[#2D3E64]">
              <p className="text-[#C68B59] font-bold">BUILD SPECS</p>
              <p className="mt-1">STRENGTH: 5,500 PSI</p>
              <p>REBAR SPAN: 8" OC GRID</p>
              <p>PERMEABILITY: &lt; 0.01 %</p>
            </div>
          </div>

        </div>
      </section>

      {/* 6. FAQS */}
      <section className="bg-white border-t border-brand-stone/40 py-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <HelpCircle className="w-8 h-8 text-[#C68B59] mx-auto mb-2" />
            <h2 className="text-2xl font-serif text-brand-navy font-bold">Frequently Answered Queries</h2>
            <p className="text-xs text-brand-warmgray mt-2">Answers regarding calculation compliance and mock databases.</p>
          </div>

          <div className="flex flex-col gap-6">
            {[
              { q: 'Are the structural concrete calculations building code compliant?', a: 'Yes. All estimations inside the Concrete, Rebar, and Cost modules utilize building coefficient rules consistent with standard ACI (American Concrete Institute) guidelines. Always consult a licensed Structural Engineer (PE) for formal approvals.' },
              { q: 'Is the database connected to live external APIs?', a: 'This is a high-fidelity design prototype utilizing a stateful mock JSON database. When you apply for a job or post a forum comment, the database updates locally in-memory to demonstrate seamless workflow integrations without requiring active SQL accounts.' },
              { q: 'Can we generate PDF bid sheets from the cost calculator?', a: 'The final platform is designed to compile full architectural bids into PDFs. In this prototype, the cost estimator calculates full budgets and breaks down items into clean visual SVG graphs.' }
            ].map((faq, idx) => (
              <div key={idx} className="border-b border-brand-stone/60 pb-5">
                <h3 className="text-xs font-semibold text-brand-navy flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-brand-olive" /> {faq.q}
                </h3>
                <p className="text-xs text-brand-warmgray/90 leading-relaxed mt-2 pl-5">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
