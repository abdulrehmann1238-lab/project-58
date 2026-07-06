'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Pouring structural footings...');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const textStages = [
      { prg: 20, text: 'Pouring structural footings...' },
      { prg: 45, text: 'Assembling structural columns...' },
      { prg: 70, text: 'Installing double-glazed façade...' },
      { prg: 90, text: 'Optimizing thermal envelopes...' },
      { prg: 100, text: 'Completing final structural review...' },
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 800); // Allow fadeout animation to complete
          }, 400);
          return 100;
        }
        
        // Update loading text based on progress
        const stage = textStages.find(s => next <= s.prg);
        if (stage) setLoadingText(stage.text);
        
        return next;
      });
    }, 25); // ~2.5 seconds total

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1B2A4A] text-[#FAF9F6] p-6 select-none overflow-hidden"
        >
          {/* Architectural Blueprint Background */}
          <div className="absolute inset-0 blueprint-grid opacity-25" />

          {/* Blueprint Axis Lines */}
          <div className="absolute inset-x-0 top-1/2 h-[1px] bg-white/10" />
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-white/10" />

          {/* Animated Construction Shapes */}
          <div className="relative flex flex-col items-center max-w-sm w-full z-10">
            {/* Logo Outline SVG Animation */}
            <div className="relative w-24 h-24 mb-10">
              <svg viewBox="0 0 100 100" className="w-full h-full text-[#C68B59] overflow-visible">
                {/* Horizontal Ground Line */}
                <motion.line
                  x1="10" y1="85" x2="90" y2="85"
                  stroke="currentColor" strokeWidth="2" strokeDasharray="100"
                  initial={{ strokeDashoffset: 100 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
                {/* Left Pillar */}
                <motion.rect
                  x="25" y="40" width="12" height="45"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  initial={{ strokeDasharray: 200, strokeDashoffset: 200 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.8, delay: 0.2, ease: 'easeInOut' }}
                />
                {/* Right Pillar */}
                <motion.rect
                  x="63" y="40" width="12" height="45"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  initial={{ strokeDasharray: 200, strokeDashoffset: 200 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.8, delay: 0.4, ease: 'easeInOut' }}
                />
                {/* Roof Triangle (Pediment) */}
                <motion.polygon
                  points="15,40 50,15 85,40"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  initial={{ strokeDasharray: 250, strokeDashoffset: 250 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 2, delay: 0.6, ease: 'easeInOut' }}
                />
                {/* Center Arch / Accent */}
                <motion.path
                  d="M 43,85 A 7,7 0 0 1 57,85"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  initial={{ strokeDasharray: 50, strokeDashoffset: 50 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.2, delay: 1, ease: 'easeInOut' }}
                />
              </svg>

              {/* Decorative dimension markers */}
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-white/40 tracking-wider">H: 100m</span>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-white/40 tracking-wider">W: 100m</span>
            </div>

            {/* Platform Branding */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-2xl font-serif tracking-widest uppercase mb-1 font-semibold"
            >
              STRUCTURA
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.7 }}
              className="text-[10px] uppercase tracking-[0.25em] text-[#EBEAE4] font-mono mb-8"
            >
              Custom Architecture Platform
            </motion.p>

            {/* Custom Premium Progress Bar */}
            <div className="w-full h-[2px] bg-white/10 rounded-full mb-3 overflow-hidden relative">
              <motion.div 
                className="h-full bg-[#C68B59]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            {/* Informational Microtext */}
            <div className="flex justify-between w-full text-[10px] font-mono text-[#FAF9F6]/50">
              <span className="animate-pulse">{loadingText}</span>
              <span>{progress}%</span>
            </div>
          </div>

          {/* Technical metadata footer */}
          <div className="absolute bottom-6 left-6 right-6 flex justify-between text-[8px] font-mono text-white/20 uppercase tracking-widest z-10">
            <span>WP-CORE v6.8-BETA</span>
            <span>SYSTEM INITIALIZED</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
