'use client';

import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import LoadingScreen from './LoadingScreen';
import Navbar from './Navbar';
import Footer from './Footer';
import CommandPalette from './CommandPalette';
import { motion, AnimatePresence } from 'framer-motion';

// Page Views
import LandingView from './views/LandingView';
import CalculatorViews from './views/CalculatorViews';
import DirectoryViews from './views/DirectoryViews';
import JobBoardViews from './views/JobBoardViews';
import ForumViews from './views/ForumViews';
import DocViews from './views/DocViews';
import UtilityViews from './views/UtilityViews';

export default function AppShell() {
  const { currentView } = usePlatform();
  const [loading, setLoading] = useState(true);

  // Render proper page view component based on central router state
  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return <LandingView />;
      
      // Calculators
      case 'calculators':
      case 'concrete':
      case 'rebar':
      case 'cost':
        return <CalculatorViews />;
      
      // Directories & Portfolios
      case 'companies':
      case 'company-profile':
      case 'projects':
      case 'project-detail':
        return <DirectoryViews />;

      // Careers
      case 'jobs':
      case 'employer-dashboard':
      case 'candidate-dashboard':
        return <JobBoardViews />;

      // Community
      case 'forum':
      case 'forum-topic':
        return <ForumViews />;

      // Docs & Magazine
      case 'kb-center':
      case 'kb-article':
      case 'news':
      case 'news-detail':
        return <DocViews />;

      // Admin & Utilities
      case 'admin':
      case 'ai-assistant':
      case 'settings':
      case 'about':
      case 'pricing':
      case 'contact':
        return <UtilityViews />;

      default:
        // Renders 404 view by default
        return <UtilityViews />;
    }
  };

  return (
    <>
      <AnimatePresence>
        {loading ? (
          <LoadingScreen onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1B2A4A] relative font-sans"
          >
            {/* Global Navbar */}
            <Navbar />

            {/* Global Search Overlay (Command Palette) */}
            <CommandPalette />

            {/* Dynamic Content wrapper with Framer Motion transitions */}
            <main className="flex-1 flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentView}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1 flex flex-col"
                >
                  {renderActiveView()}
                </motion.div>
              </AnimatePresence>
            </main>

            {/* Global Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
