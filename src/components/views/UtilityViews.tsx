'use client';

import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { 
  Building, Calendar, Clock, Check, ShieldAlert, Cpu, Send, 
  Settings, HelpCircle, Mail, AlertTriangle, AlertCircle, FileText, CheckCircle, User 
} from 'lucide-react';

export default function UtilityViews() {
  const { currentView } = usePlatform();

  if (currentView === 'admin') return <AdminDashboardView />;
  if (currentView === 'ai-assistant') return <AIAssistantView />;
  if (currentView === 'settings') return <SettingsView />;
  if (currentView === 'about') return <AboutView />;
  if (currentView === 'pricing') return <PricingView />;
  if (currentView === 'contact') return <ContactView />;
  
  return <NotFoundView />;
}

// 1. ADMIN DASHBOARD VIEW
function AdminDashboardView() {
  const { companies, updateCompanyStatus } = usePlatform();

  // Find companies with pending status
  const pendingCompanies = companies.filter(c => c.status === 'Pending');

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-brand-stone pb-6 mb-10 gap-4">
        <div>
          <span className="text-[9px] font-mono tracking-widest text-brand-olive uppercase font-bold">Platform Ops</span>
          <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Administrator Panel</h1>
          <p className="text-xs text-brand-warmgray mt-2">Manage content moderation, audit logs, and analytics across Structura portals.</p>
        </div>
      </div>

      {/* Analytics widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Calculator Actions', value: '4,842 requests', change: '+12.4% vs last week' },
          { label: 'Directory Traffic', value: '2,912 pageviews', change: '+8.2% vs last week' },
          { label: 'Forum Comments', value: '88 active today', change: '+4.5% vs last week' },
          { label: 'Pending Audits', value: `${pendingCompanies.length} firms`, change: 'Requires moderation' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-brand-stone p-5 rounded-xl shadow-sm">
            <span className="text-[10px] font-mono uppercase text-brand-warmgray">{item.label}</span>
            <p className="text-xl font-bold text-brand-navy mt-1">{item.value}</p>
            <p className="text-[9px] font-mono text-brand-olive mt-1.5 font-bold uppercase tracking-wider">{item.change}</p>
          </div>
        ))}
      </div>

      {/* Main split content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Custom SVG charts */}
        <div className="lg:col-span-8 bg-white border border-brand-stone p-6 rounded-xl shadow-sm flex flex-col gap-6">
          <div>
            <h3 className="text-sm font-serif font-bold text-brand-navy">Weekly Platform Action Activity</h3>
            <p className="text-[10px] text-brand-warmgray">Graph illustrating total calculator operations logged.</p>
          </div>

          {/* Render clean, responsive SVG Line/Area Graph */}
          <div className="w-full h-64 bg-brand-alt/40 border border-brand-stone rounded-lg relative overflow-hidden flex items-end p-4">
            {/* Blueprint Grid Lines on graph background */}
            <div className="absolute inset-0 blueprint-grid opacity-5 pointer-events-none" />
            
            <svg viewBox="0 0 500 200" className="w-full h-full text-brand-olive-light overflow-visible">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-brand-olive-light)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--color-brand-olive-light)" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Grid axes */}
              <line x1="0" y1="180" x2="500" y2="180" stroke="#EBEAE4" strokeWidth="1" />
              
              {/* Path area */}
              <path 
                d="M 0,180 L 0,150 L 80,120 L 160,160 L 240,110 L 320,80 L 400,130 L 480,40 L 500,40 L 500,180 Z" 
                fill="url(#chartGrad)" 
              />
              
              {/* Path line */}
              <path 
                d="M 0,150 L 80,120 L 160,160 L 240,110 L 320,80 L 400,130 L 480,40" 
                fill="none" 
                stroke="#8B9474" 
                strokeWidth="2.5" 
              />
              
              {/* Points */}
              {[
                { x: 0, y: 150 }, { x: 80, y: 120 }, { x: 160, y: 160 }, 
                { x: 240, y: 110 }, { x: 320, y: 80 }, { x: 400, y: 130 }, { x: 480, y: 40 }
              ].map((pt, idx) => (
                <circle key={idx} cx={pt.x} cy={pt.y} r="4" fill="#1B2A4A" stroke="#8B9474" strokeWidth="1.5" />
              ))}
            </svg>

            {/* X-Axis labels */}
            <div className="absolute bottom-2 left-6 right-6 flex justify-between text-[8px] font-mono text-brand-warmgray">
              <span>MON</span>
              <span>TUE</span>
              <span>WED</span>
              <span>THU</span>
              <span>FRI</span>
              <span>SAT</span>
              <span>SUN</span>
            </div>
          </div>
        </div>

        {/* Right Side: Moderation queues */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white border border-brand-stone p-6 rounded-xl shadow-sm flex flex-col">
            <h3 className="text-sm font-serif font-bold text-brand-navy border-b border-brand-stone pb-3 mb-4 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-brand-terracotta" /> Moderation Queue
            </h3>
            
            {pendingCompanies.length === 0 ? (
              <p className="text-xs text-brand-warmgray font-mono italic py-4">No builders pending moderation reviews.</p>
            ) : (
              <div className="flex flex-col gap-4">
                {pendingCompanies.map(c => (
                  <div key={c.id} className="border border-brand-stone rounded p-4 bg-brand-alt/30 flex flex-col gap-3">
                    <div>
                      <h4 className="text-xs font-semibold text-brand-navy">{c.name}</h4>
                      <p className="text-[10px] text-brand-warmgray mt-0.5">{c.location} • Founded {c.founded}</p>
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateCompanyStatus(c.id, 'Approved')}
                        className="flex-1 bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white text-[10px] font-semibold py-1.5 rounded transition-all cursor-pointer"
                      >
                        Approve Firm
                      </button>
                      <button
                        onClick={() => updateCompanyStatus(c.id, 'Flagged')}
                        className="flex-1 bg-brand-alt hover:bg-brand-stone border border-brand-stone text-brand-navy text-[10px] font-semibold py-1.5 rounded transition-all cursor-pointer"
                      >
                        Flag / Ignore
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}

// 2. AI ASSISTANT CO-PILOT DEMO VIEW
function AIAssistantView() {
  const { addToast } = usePlatform();
  
  // Prompt input and conversation thread
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    { sender: 'ai', text: 'Hello, I am the Structura AI Drafting Copilot. I can draft low-carbon concrete mix notes, write SEO titles and metadata tags for articles, or suggest topic lists. What can I draft for you?', time: '10:02 AM' }
  ]);

  // Pre-compiled technical responses matching prompt buttons
  const aiResponses = {
    draft: 'Draft Concrete Specifications:\n- CONCRETE GRADE: 4,000 PSI ready-mix cement conforming to ASTM C94.\n- ADMIXTURES: Calcium nitrite corrosion inhibitor (3.5 gal/yd³) and micro-bubble air entraining compound (5.5%).\n- CURE PROTECTION: Thermal curing blankets (R-value >= 2.5) must remain sealed until cylinder breaks test above 500 PSI.',
    seo: 'SEO Optimization:\n- TITLE: Cold Weather Concrete Standards | ACI 306R Curing Guide\n- META: Detailed guide detailing mixing accelerations, formwork heating, and thermal curing blankets required for pouring concrete slabs in sub-freezing climates.',
    topics: 'Suggested Forum Topics:\n1. Overcoming honeycombing voids when packing #8 rebar grids in retaining footings.\n2. Best fly ash substitutions to qualify for the 2026 commercial building green tax credit.\n3. Experience with CarbonCure ready-mix concrete in high-stress bridge piers.'
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // User message
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'user' as const, text, time };
    setMessages(prev => [...prev, userMsg]);
    setInputMsg('');

    // AI response delay
    setTimeout(() => {
      let responseText = "I have recorded that request. I can write technical draft outlines for calculators, rebar weights, and cement curing. Click one of the quick actions below to generate compliant structural copy blocks.";
      
      const lower = text.toLowerCase();
      if (lower.includes('spec') || lower.includes('draft') || lower.includes('concrete')) {
        responseText = aiResponses.draft;
      } else if (lower.includes('seo') || lower.includes('meta') || lower.includes('title')) {
        responseText = aiResponses.seo;
      } else if (lower.includes('topic') || lower.includes('forum') || lower.includes('suggest')) {
        responseText = aiResponses.topics;
      }

      setMessages(prev => [...prev, { sender: 'ai' as const, text: responseText, time, }]);
      addToast('AI response generated!', 'info');
    }, 600);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 font-sans flex flex-col flex-1">
      
      {/* Header */}
      <div className="border-b border-brand-stone pb-4 mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-serif font-bold text-brand-navy flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#C68B59] animate-pulse" /> AI Drafting Assistant
          </h1>
          <p className="text-[10px] text-brand-warmgray mt-0.5">Automate compliance boilerplate, SEO descriptions, and draft outlines.</p>
        </div>
        <span className="text-[8px] font-mono bg-brand-beige border border-brand-beige-dark text-brand-warmgray px-2 py-0.5 rounded select-none">
          MOCK DEMO ONLY
        </span>
      </div>

      {/* Quick Assistant action buttons */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { label: 'Draft Mix Specs', act: 'Generate concrete mix draft specifications' },
          { label: 'SEO Title & Meta', act: 'Compile SEO title and meta descriptions for concrete pouring' },
          { label: 'Suggest Topics', act: 'Suggest forum topics regarding rebar grid spacing' }
        ].map((btn, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(btn.act)}
            className="px-2.5 py-3 text-[10px] font-semibold text-brand-navy border border-brand-stone hover:border-[#C68B59] bg-white rounded-lg transition-colors cursor-pointer text-center"
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Chat feed box */}
      <div className="flex-1 bg-white border border-brand-stone rounded-xl shadow-sm flex flex-col min-h-[350px]">
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 max-h-[300px]">
          {messages.map((m, idx) => (
            <div 
              key={idx} 
              className={`max-w-[85%] rounded-lg p-3 text-xs leading-relaxed whitespace-pre-line flex flex-col
                ${m.sender === 'user' 
                  ? 'bg-brand-navy text-white self-end' 
                  : 'bg-brand-alt/55 text-brand-navy border border-brand-stone self-start'}`}
            >
              <span>{m.text}</span>
              <span className={`text-[8px] mt-1.5 self-end ${m.sender === 'user' ? 'text-white/60' : 'text-brand-warmgray'}`}>
                {m.time}
              </span>
            </div>
          ))}
        </div>

        {/* Input box */}
        <div className="border-t border-brand-stone p-3 flex gap-2">
          <input
            type="text"
            placeholder="Type 'draft specs' or ask for 'suggest topics'..."
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(inputMsg)}
            className="w-full bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none placeholder-brand-warmgray/70"
          />
          <button
            onClick={() => handleSend(inputMsg)}
            className="bg-[#C68B59] text-brand-navy hover:bg-brand-navy hover:text-white rounded px-3.5 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Simulated alert warning */}
      <div className="mt-4 p-3 bg-brand-alt border border-brand-stone rounded-lg text-[10px] text-brand-warmgray flex gap-2 items-start select-none">
        <AlertTriangle className="w-4 h-4 text-brand-olive-light flex-shrink-0" />
        <p className="leading-relaxed">
          <strong>Clarification:</strong> Responses in this drawer are mock simulations triggered by keyword matches to demonstrate architectural copy-editing features. No live AI connection is established in this layout demo.
        </p>
      </div>

    </div>
  );
}

// 3. SETTINGS VIEW
function SettingsView() {
  const { addToast } = usePlatform();

  const handleSave = () => {
    addToast('Configuration settings updated!', 'success');
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 font-sans">
      <h1 className="text-2xl font-serif text-brand-navy font-bold mb-2">Portal Settings</h1>
      <p className="text-xs text-brand-warmgray mb-8">Manage notification triggers, user accounts, and credentials files.</p>

      <div className="flex flex-col gap-6 bg-white border border-brand-stone p-8 rounded-xl shadow-sm mb-6">
        <div>
          <h3 className="text-sm font-semibold text-brand-navy border-b border-brand-stone pb-2 mb-4">Notification Configurations</h3>
          
          <div className="flex flex-col gap-4">
            {[
              { title: 'New Job Applications', desc: 'Notify when candidates submit portfolios for listed positions.' },
              { title: 'Forum Mentions', desc: 'Triggers notification alert when your firm handle is tagged in threads.' },
              { title: 'Building Code Updates', desc: 'Notify me when municipality cement specifications undergo revisions.' }
            ].map((cfg, idx) => (
              <div key={idx} className="flex items-start justify-between gap-6">
                <div>
                  <h4 className="text-xs font-semibold text-brand-navy">{cfg.title}</h4>
                  <p className="text-[10px] text-brand-warmgray mt-0.5 leading-relaxed">{cfg.desc}</p>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-brand-navy mt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleSave}
        className="bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white text-xs font-semibold px-6 py-2.5 rounded transition-all cursor-pointer"
      >
        Save Settings
      </button>
    </div>
  );
}

// 4. ABOUT VIEW
function AboutView() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 font-sans">
      <div className="text-center max-w-xl mx-auto mb-16">
        <span className="text-[9px] font-mono tracking-widest text-brand-olive uppercase font-bold">Behind the Screen</span>
        <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">The Structura Design Team</h1>
        <p className="text-xs text-brand-warmgray mt-3">
          Constructed by an elite product and engineering team to demonstrate modern SaaS architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: 'Marcus Sterling', role: 'Creative Director', desc: 'Orchestrating visual grid rhythm and soft stone aesthetic guidelines.' },
          { name: 'Sarah Vance, PE', role: 'Structural Architect', desc: 'Directing mathematical correctness of concrete and rebar calculations.' },
          { name: 'Robert Chen', role: 'Staff Frontend Engineer', desc: 'Building dynamic, buttery smooth Framer Motion page structures.' }
        ].map((team, idx) => (
          <div key={idx} className="bg-white border border-brand-stone p-6 rounded-xl shadow-sm text-center">
            <User className="w-12 h-12 rounded-full bg-brand-alt p-2.5 text-brand-navy mx-auto mb-4" />
            <h3 className="text-sm font-semibold text-brand-navy">{team.name}</h3>
            <p className="text-[10px] text-[#C68B59] font-mono uppercase mt-0.5">{team.role}</p>
            <p className="text-xs text-brand-warmgray mt-4 leading-relaxed">{team.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 5. PRICING VIEW
function PricingView() {
  const { addToast } = usePlatform();
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 font-sans">
      <div className="text-center max-w-xl mx-auto mb-16">
        <span className="text-[9px] font-mono tracking-widest text-[#C68B59] uppercase font-bold">Billing Architecture</span>
        <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Transparent Subscriptions</h1>
        <p className="text-xs text-brand-warmgray mt-3">
          Select plan size matching your construction pipeline. Cancel anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: 'Developer Core', price: '$49', desc: 'Perfect for individual residential design labs.', features: ['Access basic concrete volume calculators', 'Vetted company listings profiles', 'AIA standard references access'] },
          { name: 'Builder Pro', price: '$149', desc: 'Ideal for commercial concrete contractors.', features: ['Complete rebar reinforcement schedules', 'Employer Job Board posting capacity', 'Unlimited cost proposal generation', 'Spotlight search indexing'] },
          { name: 'Enterprise Elite', price: 'Custom', desc: 'Tailored for heavy infrastructure consortia.', features: ['BIM Revit sync compatibility API', 'Custom company subgrade metrics', 'Unlimited AI Drafting Assistant access', 'Dedicated compliance accounts manager'] }
        ].map((tier, idx) => (
          <div 
            key={idx} 
            className={`bg-white border p-8 rounded-xl shadow-sm flex flex-col
              ${idx === 1 ? 'border-[#C68B59] ring-1 ring-[#C68B59]' : 'border-brand-stone'}`}
          >
            <h3 className="text-base font-serif font-bold text-brand-navy">{tier.name}</h3>
            <div className="my-6">
              <span className="text-3xl font-serif font-bold text-brand-navy">{tier.price}</span>
              {tier.price !== 'Custom' && <span className="text-xs text-brand-warmgray"> / month</span>}
            </div>
            <p className="text-xs text-brand-warmgray mb-6 leading-relaxed">{tier.desc}</p>
            
            <ul className="flex flex-col gap-3 text-xs text-brand-navy mb-8 mt-auto">
              {tier.features.map((feat, fIdx) => (
                <li key={fIdx} className="flex items-start gap-2 leading-relaxed">
                  <Check className="w-3.5 h-3.5 text-brand-olive-light mt-0.5 flex-shrink-0" />
                  {feat}
                </li>
              ))}
            </ul>

            <button
              onClick={() => addToast(`Subscription flow for ${tier.name} is a demonstration placeholder.`, 'info')}
              className="w-full bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white text-xs font-semibold py-2.5 rounded transition-all cursor-pointer"
            >
              Select Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. CONTACT VIEW
function ContactView() {
  const { addToast } = usePlatform();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    addToast('Message dispatched to support team!', 'success');
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-16 font-sans">
      <div className="bg-white border border-brand-stone p-8 rounded-xl shadow-sm">
        <h1 className="text-2xl font-serif text-brand-navy font-bold mb-2">Connect with Us</h1>
        <p className="text-xs text-brand-warmgray mb-8">Have structural inquiries or need verification checks? Drop details below.</p>

        {sent ? (
          <div className="bg-brand-alt border border-brand-stone rounded p-6 text-center text-xs flex flex-col items-center gap-3">
            <CheckCircle className="w-10 h-10 text-brand-olive-light" />
            <div>
              <p className="font-semibold text-brand-navy">Message Received!</p>
              <p className="text-brand-warmgray mt-0.5">Our support office will reply to your registered mailbox within 12 hours.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Full Name</label>
                <input type="text" required className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]" />
              </div>
              <div>
                <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Company</label>
                <input type="text" className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]" />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Email Address</label>
              <input type="email" required className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]" />
            </div>

            <div>
              <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Message</label>
              <textarea rows={4} required className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59] resize-none" />
            </div>

            <button
              type="submit"
              className="bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white text-xs font-semibold py-2.5 rounded transition-all cursor-pointer mt-4"
            >
              Dispatch Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// 7. NOT FOUND VIEW
function NotFoundView() {
  const { navigateTo } = usePlatform();
  return (
    <div className="max-w-md mx-auto px-6 py-24 text-center font-sans">
      <AlertCircle className="w-16 h-16 text-brand-terracotta mx-auto mb-6 animate-bounce" />
      <h1 className="text-3xl font-serif text-brand-navy font-bold mb-2">Coordinate Not Found</h1>
      <p className="text-[10px] font-mono text-[#C68B59] uppercase tracking-wider mb-6">Error Code 404: Structural Null</p>
      
      <p className="text-xs text-brand-warmgray leading-relaxed mb-8">
        The architectural layout you requested does not exist or has been relocated to another coordinate frame inside the registry.
      </p>

      <button
        onClick={() => navigateTo('home')}
        className="bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white text-xs font-semibold px-6 py-3 rounded-lg shadow-md transition-all cursor-pointer"
      >
        Return to Home Station
      </button>
    </div>
  );
}
