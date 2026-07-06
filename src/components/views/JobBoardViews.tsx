'use client';

import React, { useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { Job } from '../../data/mockData';
import { 
  ArrowLeft, Search, Briefcase, MapPin, DollarSign, Calendar, 
  Send, User, FileText, CheckCircle2, AlertCircle, ChevronDown, Check 
} from 'lucide-react';

export default function JobBoardViews() {
  const { currentView } = usePlatform();

  if (currentView === 'employer-dashboard') return <EmployerDashboardView />;
  if (currentView === 'candidate-dashboard') return <CandidateDashboardView />;
  
  return <JobBoardView />;
}

// 1. JOB BOARD VIEW (Candidate Job Search)
function JobBoardView() {
  const { jobs, applyForJob, addToast } = usePlatform();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  // Application Modal state
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  const [applicantName, setApplicantName] = useState('Sarah Vance');
  const [applicantEmail, setApplicantEmail] = useState('sarah.vance@engineering.com');

  // Filter logic
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) || 
                          job.companyName.toLowerCase().includes(search.toLowerCase());
    
    const matchesCategory = categoryFilter === 'All' || job.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail || !applicantEmail.includes('@')) {
      addToast('Please input a valid name and email address.', 'warning');
      return;
    }
    if (activeJob) {
      applyForJob(activeJob.id, { name: applicantName, email: applicantEmail });
      setApplyModalOpen(false);
      setActiveJob(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <span className="text-[9px] font-mono tracking-widest text-brand-olive uppercase font-bold">Careers Portal</span>
          <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Structural Opportunities</h1>
          <p className="text-xs text-brand-warmgray mt-2 max-w-lg">
            Browse verified job openings at leading architectural studios and civil construction companies.
          </p>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white border border-brand-stone p-4 rounded-xl shadow-sm">
        <div className="flex-1 flex items-center bg-brand-alt border border-brand-stone rounded px-3 py-2">
          <Search className="w-4 h-4 text-brand-warmgray mr-2" />
          <input 
            type="text" 
            placeholder="Search by job title, firm name, keyword..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-xs text-brand-navy outline-none placeholder-brand-warmgray"
          />
        </div>
        <div className="flex gap-2">
          {['All', 'Engineering', 'Architecture', 'Operations'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded border transition-all cursor-pointer
                ${categoryFilter === cat 
                  ? 'bg-brand-navy border-brand-navy text-white shadow-sm' 
                  : 'bg-brand-alt border-brand-stone text-brand-navy hover:bg-brand-beige'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Job list grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="bg-white border border-brand-stone p-6 rounded-xl shadow-sm flex flex-col hover:border-[#C68B59] transition-colors relative"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="w-10 h-10 rounded bg-[#C68B59]/15 flex items-center justify-center text-brand-navy font-serif font-bold text-xs">
                {job.companyLogo}
              </span>
              <span className="text-[9px] font-mono bg-brand-beige border border-brand-beige-dark/30 px-2 py-0.5 rounded text-brand-navy uppercase font-semibold">
                {job.type}
              </span>
            </div>

            <h3 className="text-sm font-semibold text-brand-navy">{job.title}</h3>
            <p className="text-[10px] text-brand-warmgray mt-0.5">{job.companyName} • {job.location}</p>

            <p className="text-xs text-brand-warmgray/90 mt-4 leading-relaxed line-clamp-3">
              {job.description}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-2 mt-6 mb-6 text-[10px] font-mono text-brand-navy bg-brand-alt border border-brand-stone/60 p-2.5 rounded">
              <div>XP: <span className="font-sans font-bold">{job.experience}</span></div>
              <div>SALARY: <span className="font-sans font-bold">{job.salary.split(' - ')[0]}</span></div>
            </div>

            {/* Apply Button */}
            <button
              onClick={() => {
                setActiveJob(job);
                setApplyModalOpen(true);
              }}
              className="w-full mt-auto bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white text-xs font-semibold py-2 rounded transition-colors cursor-pointer"
            >
              Apply to Position
            </button>
          </div>
        ))}
      </div>

      {/* 2. MOCK APPLICATION FORM MODAL */}
      {applyModalOpen && activeJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setApplyModalOpen(false)} />
          
          <div className="bg-white border border-brand-stone rounded-xl shadow-2xl max-w-md w-full relative z-10 overflow-hidden">
            <div className="bg-brand-navy text-white p-6 border-b border-brand-navy-light">
              <span className="text-[9px] font-mono text-[#C68B59] uppercase tracking-wider">MOCK INTEGRATION DIALOG</span>
              <h3 className="text-base font-serif font-bold mt-1">Submit Application</h3>
              <p className="text-[11px] text-white/60 mt-0.5">{activeJob.title} @ {activeJob.companyName}</p>
            </div>

            <form onSubmit={handleApplySubmit} className="p-6 flex flex-col gap-4 font-sans">
              <div>
                <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Full Name</label>
                <input 
                  type="text" 
                  value={applicantName} 
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
                  required
                />
              </div>

              <div>
                <label className="text-[9px] font-mono uppercase tracking-wider text-[#C68B59]">Applicant Email Address</label>
                <input 
                  type="email" 
                  value={applicantEmail} 
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
                  required
                />
              </div>

              <div className="bg-brand-alt border border-brand-stone p-3 rounded text-[11px] text-brand-warmgray flex gap-2">
                <FileText className="w-4 h-4 text-brand-olive-light flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-brand-navy">Default Resume Attached</p>
                  <p className="text-[9px] mt-0.5">sarah-vance-structural-pe.pdf (245 KB)</p>
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setApplyModalOpen(false)}
                  className="flex-1 bg-brand-alt hover:bg-brand-stone border border-brand-stone text-brand-navy py-2 rounded text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white py-2 rounded text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Submit Proposal <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// 2. EMPLOYER DASHBOARD VIEW (Moderate Applicants & Post Jobs)
function EmployerDashboardView() {
  const { jobs, addJob, updateJobApplicantStage, addToast } = usePlatform();
  const [activeJobId, setActiveJobId] = useState(jobs[0]?.id || '');
  const activeJob = jobs.find(j => j.id === activeJobId) || jobs[0];

  // Job Listing Creation Modal state
  const [addJobOpen, setAddJobOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('Structural Inspector');
  const [newSalary, setNewSalary] = useState('$90,000 - $110,000');
  const [newCategory, setNewCategory] = useState('Engineering');
  const [newDescription, setNewDescription] = useState('Responsible for site testing, concrete cylinder crushing audits, and steel structural certifications.');

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) {
      addToast('Please input a job title.', 'warning');
      return;
    }
    addJob({
      title: newTitle,
      companyId: 'apex-structures',
      companyName: 'Apex Structural Group',
      companyLogo: 'AS',
      location: 'Denver, CO',
      salary: newSalary,
      type: 'Full-Time',
      experience: '4+ Years',
      category: newCategory,
      description: newDescription,
      requirements: ['PE certification in CO', '2+ years concrete inspection testing']
    });
    setAddJobOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans">
      
      {/* Dashboard header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-brand-stone pb-6 mb-10 gap-4">
        <div>
          <span className="text-[9px] font-mono tracking-widest text-[#C68B59] uppercase font-bold">Employer Workspace</span>
          <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Applicant Pipeline Control</h1>
          <p className="text-xs text-brand-warmgray mt-2">Post structural jobs and move candidate applications through stages.</p>
        </div>
        <button
          onClick={() => setAddJobOpen(true)}
          className="bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
        >
          Post New Job Opening
        </button>
      </div>

      {/* Main split dashboard layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Select Active Job openings */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-brand-warmgray mb-2">Active Job Openings</h3>
          {jobs.map((j) => (
            <div
              key={j.id}
              onClick={() => setActiveJobId(j.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col gap-1.5
                ${activeJobId === j.id 
                  ? 'bg-white border-[#C68B59] shadow-sm' 
                  : 'bg-brand-alt border-brand-stone/60 hover:bg-white'}`}
            >
              <h4 className="text-xs font-bold text-brand-navy">{j.title}</h4>
              <div className="flex justify-between text-[10px] font-mono text-brand-warmgray">
                <span>{j.category}</span>
                <span className="font-semibold text-brand-olive">{j.applicantsCount} applicants</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Applicant table list with stage moderator actions */}
        <div className="lg:col-span-8 bg-white border border-brand-stone rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center border-b border-brand-stone pb-4 mb-6">
            <div>
              <h3 className="text-sm font-serif font-bold text-brand-navy">Applicants: {activeJob?.title}</h3>
              <p className="text-[10px] text-brand-warmgray mt-0.5">{activeJob?.companyName} • {activeJob?.location}</p>
            </div>
            <span className="text-[10px] font-mono bg-brand-beige text-brand-navy px-2 py-0.5 rounded">
              Base Salary: {activeJob?.salary.split(' - ')[0]}
            </span>
          </div>

          {activeJob?.applicants.length === 0 ? (
            <div className="py-16 text-center text-xs font-mono text-brand-warmgray">
              No applications submitted for this listing yet.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {activeJob?.applicants.map((app, idx) => (
                <div key={idx} className="border border-brand-stone rounded-lg p-4 bg-brand-alt/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <User className="w-8 h-8 rounded-full bg-brand-stone p-1.5 text-brand-navy" />
                    <div>
                      <h4 className="text-xs font-semibold text-brand-navy">{app.name}</h4>
                      <p className="text-[10px] text-brand-warmgray mt-0.5">{app.email} • Applied {app.date}</p>
                    </div>
                  </div>

                  {/* Stage toggle action */}
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded border mr-2 uppercase
                      ${app.stage === 'Applied' ? 'bg-[#FAF9F6] border-brand-stone text-brand-navy' : 
                        app.stage === 'Interview' ? 'bg-amber-500/10 border-amber-500/20 text-amber-600 font-bold' :
                        app.stage === 'Offered' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 font-bold' :
                        'bg-red-500/10 border-red-500/20 text-red-600'}`}>
                      {app.stage}
                    </span>

                    {/* Quick stage controls */}
                    <div className="flex gap-1.5">
                      {['Review', 'Interview', 'Offered', 'Declined'].map((stg) => (
                        <button
                          key={stg}
                          onClick={() => updateJobApplicantStage(activeJob.id, app.email, stg as any)}
                          className="px-2 py-1 text-[9px] font-semibold bg-white border border-brand-stone hover:bg-brand-beige rounded transition-colors text-brand-navy cursor-pointer"
                        >
                          {stg}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* 3. POST A JOB MODAL */}
      {addJobOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm" onClick={() => setAddJobOpen(false)} />
          
          <div className="bg-white border border-brand-stone rounded-xl shadow-2xl max-w-md w-full relative z-10 overflow-hidden font-sans">
            <div className="bg-brand-navy text-white p-6 border-b border-brand-navy-light">
              <h3 className="text-base font-serif font-bold">List Structural Position</h3>
              <p className="text-[11px] text-white/60 mt-0.5">Post an opening for licensed engineers or operators.</p>
            </div>

            <form onSubmit={handlePostJob} className="p-6 flex flex-col gap-4">
              <div>
                <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Position Title</label>
                <input 
                  type="text" 
                  value={newTitle} 
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Architecture">Architecture</option>
                    <option value="Operations">Operations</option>
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Salary Range</label>
                  <input 
                    type="text" 
                    value={newSalary} 
                    onChange={(e) => setNewSalary(e.target.value)}
                    className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[9px] font-mono uppercase tracking-wider text-brand-warmgray">Brief Job Description</label>
                <textarea 
                  value={newDescription} 
                  onChange={(e) => setNewDescription(e.target.value)}
                  rows={3}
                  className="w-full mt-1.5 bg-brand-alt border border-brand-stone rounded px-3 py-2 text-xs text-brand-navy outline-none focus:border-[#C68B59] resize-none"
                  required
                />
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setAddJobOpen(false)}
                  className="flex-1 bg-brand-alt hover:bg-brand-stone border border-brand-stone text-brand-navy py-2 rounded text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-brand-navy hover:bg-[#C68B59] hover:text-brand-navy text-white py-2 rounded text-xs font-semibold cursor-pointer"
                >
                  Publish Job Posting
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// 3. CANDIDATE PROFILE / DASHBOARD VIEW (Saved Jobs & Profile Meter)
function CandidateDashboardView() {
  const { jobs } = usePlatform();

  // Find jobs where current candidate applied
  const myEmail = 'sarah.vance@engineering.com';
  const appliedJobs = jobs.filter(job => 
    job.applicants.some(applicant => applicant.email === myEmail)
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 font-sans">
      
      {/* Dashboard header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-brand-stone pb-6 mb-10 gap-4">
        <div>
          <span className="text-[9px] font-mono tracking-widest text-brand-olive uppercase font-bold">Candidate Workspace</span>
          <h1 className="text-3xl font-serif text-brand-navy font-bold mt-2">Professional Career Hub</h1>
          <p className="text-xs text-brand-warmgray mt-2">Manage your structural credentials, resumes, and active applications.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Profile completeness & resumes */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Completeness Card */}
          <div className="bg-white border border-brand-stone p-6 rounded-xl shadow-sm">
            <h3 className="text-xs font-mono uppercase tracking-wider text-brand-navy mb-4">Profile Completeness</h3>
            
            {/* Circle or bar */}
            <div className="w-full bg-brand-alt h-2 rounded-full mb-3 overflow-hidden">
              <div style={{ width: '85%' }} className="bg-[#C68B59] h-full" />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-brand-warmgray">
              <span>Verified AIA Tier 2</span>
              <span className="font-bold text-brand-navy">85% Complete</span>
            </div>
          </div>

          {/* Uploaded Documents */}
          <div className="bg-white border border-brand-stone p-6 rounded-xl shadow-sm flex flex-col gap-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">Uploaded Dossier</h3>
            
            <div className="border border-brand-stone rounded p-3 bg-brand-alt/30 flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-brand-warmgray" />
                <div>
                  <span className="font-semibold text-brand-navy">Curriculum Vitae</span>
                  <p className="text-[9px] text-brand-warmgray mt-0.5">sarah-vance-structural-pe.pdf</p>
                </div>
              </div>
              <span className="text-[9px] font-mono text-brand-olive font-bold">PRIMARY</span>
            </div>

            <div className="border border-brand-stone rounded p-3 bg-brand-alt/30 flex justify-between items-center text-xs opacity-75">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-brand-warmgray" />
                <div>
                  <span className="font-semibold text-brand-navy">Structural Portfolio</span>
                  <p className="text-[9px] text-brand-warmgray mt-0.5">vance-built-exhibits-2025.pdf</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => {}} 
              className="w-full border border-dashed border-brand-stone hover:bg-brand-beige py-2.5 rounded text-xs font-semibold text-brand-navy transition-colors cursor-pointer mt-2"
            >
              Upload New Credential File
            </button>
          </div>

        </div>

        {/* Right Side: Active Applications Tracker */}
        <div className="lg:col-span-8 bg-white border border-brand-stone rounded-xl shadow-sm p-6">
          <h3 className="text-sm font-serif font-bold text-brand-navy border-b border-brand-stone pb-3 mb-6">Active Job Applications</h3>
          
          {appliedJobs.length === 0 ? (
            <div className="py-16 text-center text-xs font-mono text-brand-warmgray">
              No active applications listed. Head over to the Job Board to apply.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {appliedJobs.map((job) => {
                const myApp = job.applicants.find(a => a.email === myEmail);
                return (
                  <div 
                    key={job.id} 
                    className="border border-brand-stone rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-brand-warmgray transition-all"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono bg-brand-alt px-2 py-0.5 rounded text-brand-navy">
                          {job.category}
                        </span>
                        <span className="text-[9px] font-mono text-brand-warmgray">Applied {myApp?.date}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-brand-navy mt-2">{job.title}</h4>
                      <p className="text-[10px] text-brand-warmgray mt-0.5">{job.companyName} • {job.location}</p>
                    </div>

                    {/* State display */}
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-brand-warmgray font-mono">Status:</span>
                      <span className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full border
                        ${myApp?.stage === 'Applied' ? 'bg-[#FAF9F6] border-brand-stone text-brand-navy' : 
                          myApp?.stage === 'Interview' ? 'bg-amber-500/15 border-amber-500/30 text-amber-600' :
                          myApp?.stage === 'Offered' ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-600' :
                          'bg-red-500/15 border-red-500/30 text-red-600'}`}>
                        {myApp?.stage}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
