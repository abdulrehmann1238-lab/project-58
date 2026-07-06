'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Company, Project, Job, NewsArticle, KnowledgeArticle, ForumTopic,
  initialCompanies, initialProjects, initialJobs, initialNews, initialKnowledgeBase, initialForumTopics 
} from '../data/mockData';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface PlatformContextType {
  currentView: string;
  viewParams: any;
  navigateTo: (view: string, params?: any) => void;
  companies: Company[];
  projects: Project[];
  jobs: Job[];
  news: NewsArticle[];
  kb: KnowledgeArticle[];
  forumTopics: ForumTopic[];
  userRole: 'candidate' | 'employer' | 'admin';
  setUserRole: (role: 'candidate' | 'employer' | 'admin') => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toasts: Toast[];
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  applyForJob: (jobId: string, applicant: { name: string; email: string }) => void;
  addJob: (job: Omit<Job, 'id' | 'applicantsCount' | 'applicants' | 'postedAt'>) => void;
  updateJobApplicantStage: (jobId: string, email: string, stage: Job['applicants'][0]['stage']) => void;
  addForumReply: (topicId: string, replyContent: string) => void;
  addCompany: (company: Omit<Company, 'id' | 'rating' | 'reviews'>) => void;
  updateCompanyStatus: (companyId: string, status: Company['status']) => void;
}

const PlatformContext = createContext<PlatformContextType | undefined>(undefined);

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  // Navigation State
  const [currentView, setCurrentView] = useState('home');
  const [viewParams, setViewParams] = useState<any>({});
  
  // Database States
  const [companies, setCompanies] = useState<Company[]>(initialCompanies);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [news, setNews] = useState<NewsArticle[]>(initialNews);
  const [kb] = useState<KnowledgeArticle[]>(initialKnowledgeBase);
  const [forumTopics, setForumTopics] = useState<ForumTopic[]>(initialForumTopics);
  
  // User/UI States
  const [userRole, setUserRole] = useState<'candidate' | 'employer' | 'admin'>('candidate');
  const [searchOpen, setSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Navigation logic synced with location hash
  const navigateTo = (view: string, params: any = {}) => {
    setCurrentView(view);
    setViewParams(params);
    
    // Construct hash URL
    let hash = `#/${view}`;
    if (params.id) hash += `?id=${params.id}`;
    if (params.slug) hash += `?slug=${params.slug}`;
    
    window.history.pushState(null, '', hash);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Listen for hash change for browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash) {
        setCurrentView('home');
        setViewParams({});
        return;
      }
      
      const cleanHash = hash.replace('#/', '');
      const parts = cleanHash.split('?');
      const view = parts[0] || 'home';
      
      const params: any = {};
      if (parts[1]) {
        const queryParams = new URLSearchParams(parts[1]);
        if (queryParams.has('id')) params.id = queryParams.get('id');
        if (queryParams.has('slug')) params.slug = queryParams.get('slug');
      }
      
      setCurrentView(view);
      setViewParams(params);
    };

    window.addEventListener('hashchange', handleHashChange);
    // Trigger on initial load
    handleHashChange();
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Keyboard shortcut for Command Palette (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Toast Helper
  const addToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(7);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Job Board Interactions
  const applyForJob = (jobId: string, applicant: { name: string; email: string }) => {
    setJobs(prevJobs => prevJobs.map(job => {
      if (job.id !== jobId) return job;
      
      const applicantExists = job.applicants.some(a => a.email === applicant.email);
      if (applicantExists) return job;

      return {
        ...job,
        applicantsCount: job.applicantsCount + 1,
        applicants: [
          ...job.applicants,
          {
            name: applicant.name,
            email: applicant.email,
            stage: 'Applied',
            date: new Date().toISOString().split('T')[0]
          }
        ]
      };
    }));
    addToast('Application submitted successfully!', 'success');
  };

  const addJob = (newJobData: Omit<Job, 'id' | 'applicantsCount' | 'applicants' | 'postedAt'>) => {
    const newId = `job-${jobs.length + 1}`;
    const newJob: Job = {
      ...newJobData,
      id: newId,
      postedAt: 'Just now',
      applicantsCount: 0,
      applicants: []
    };
    setJobs(prev => [newJob, ...prev]);
    addToast('Job posting listed successfully!', 'success');
  };

  const updateJobApplicantStage = (jobId: string, email: string, stage: Job['applicants'][0]['stage']) => {
    setJobs(prevJobs => prevJobs.map(job => {
      if (job.id !== jobId) return job;
      return {
        ...job,
        applicants: job.applicants.map(applicant => {
          if (applicant.email !== email) return applicant;
          return { ...applicant, stage };
        })
      };
    }));
    addToast(`Applicant stage updated to ${stage}`, 'info');
  };

  // Forum Operations
  const addForumReply = (topicId: string, replyContent: string) => {
    setForumTopics(prevTopics => prevTopics.map(topic => {
      if (topic.id !== topicId) return topic;
      return {
        ...topic,
        repliesCount: topic.repliesCount + 1,
        replies: [
          ...topic.replies,
          {
            id: `reply-${topic.replies.length + 1}`,
            author: {
              name: 'Demo Architect',
              role: 'User (You)',
              avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
              badges: ['Pro Contributor']
            },
            content: replyContent,
            likes: 0,
            timeAgo: 'Just now'
          }
        ]
      };
    }));
    addToast('Reply posted to topic thread!', 'success');
  };

  // Company Moderator Actions
  const addCompany = (companyData: Omit<Company, 'id' | 'rating' | 'reviews'>) => {
    const newId = companyData.name.toLowerCase().replace(/\s+/g, '-');
    const newCompany: Company = {
      ...companyData,
      id: newId,
      rating: 5.0,
      awards: [],
      status: 'Pending'
    };
    setCompanies(prev => [...prev, newCompany]);
    addToast('Company profile submitted for review.', 'info');
  };

  const updateCompanyStatus = (companyId: string, status: Company['status']) => {
    setCompanies(prev => prev.map(company => {
      if (company.id !== companyId) return company;
      return { ...company, status };
    }));
    addToast(`Company status updated: ${status}`, 'info');
  };

  return (
    <PlatformContext.Provider value={{
      currentView, viewParams, navigateTo,
      companies, projects, jobs, news, kb, forumTopics,
      userRole, setUserRole, searchOpen, setSearchOpen,
      toasts, addToast, applyForJob, addJob, updateJobApplicantStage,
      addForumReply, addCompany, updateCompanyStatus
    }}>
      {children}
      
      {/* Toast Notification Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`px-4 py-3 rounded-lg shadow-lg text-xs font-mono font-medium flex items-center gap-2 border pointer-events-auto backdrop-blur-md animate-slide-in
              ${toast.type === 'success' 
                ? 'bg-emerald-500/90 text-white border-emerald-600' 
                : toast.type === 'warning'
                ? 'bg-amber-500/90 text-white border-amber-600'
                : 'bg-brand-navy/95 text-white border-brand-navy-light'
              }`}
          >
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  const context = useContext(PlatformContext);
  if (!context) throw new Error('usePlatform must be used within PlatformProvider');
  return context;
}
