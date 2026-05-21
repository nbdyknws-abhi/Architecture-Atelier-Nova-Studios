import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { GrainOverlay } from './components/GrainOverlay';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Philosophy } from './components/Philosophy';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { Awards } from './components/Awards';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Preloader progress simulation
  useEffect(() => {
    if (progress < 100) {
      const timeout = setTimeout(() => {
        // Fast at start, slow near the end
        const diff = progress < 30 ? 6 : progress < 70 ? 4 : progress < 90 ? 2 : 1;
        setProgress(Math.min(progress + diff, 100));
      }, 35);
      return () => clearTimeout(timeout);
    } else {
      const fadeTimeout = setTimeout(() => {
        setLoading(false);
      }, 700); // Wait for the 100% to display fully
      return () => clearTimeout(fadeTimeout);
    }
  }, [progress]);

  return (
    <>
      {/* Persistent Film Grain Overlay */}
      <GrainOverlay />

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-between p-8 select-none"
          >
            {/* Top coordinate tracking */}
            <div className="flex justify-between w-full max-w-7xl text-[8px] tracking-superwide text-sand/40 uppercase font-mono mt-4">
              <span>SYSTEM BOOT // PROTOCOL 0.081</span>
              <span>ESTABLISHING SECURE CONNECTION</span>
            </div>

            {/* Centered Brand Title & Loading Progress */}
            <div className="flex flex-col items-center justify-center my-auto">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="flex flex-col items-center"
              >
                <span className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-[0.3em] text-bone font-medium leading-none">
                  ATELIER NOVA
                </span>
                <span className="text-[8px] uppercase tracking-[0.45em] text-accent mt-3 font-semibold">
                  ARCHITECTURAL LABORATORY
                </span>
              </motion.div>

              {/* Progress counter */}
              <div className="mt-16 flex flex-col items-center space-y-3 font-mono">
                <span className="text-xl md:text-2xl text-accent font-light tracking-widest tabular-nums">
                  {progress.toString().padStart(3, '0')}%
                </span>
                
                {/* Horizontal progress bar */}
                <div className="w-48 h-[1px] bg-borderMuted relative overflow-hidden">
                  <motion.div
                    className="absolute top-0 left-0 h-full bg-accent"
                    style={{ width: `${progress}%` }}
                    transition={{ ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>

            {/* Bottom status text */}
            <div className="flex flex-col items-center space-y-1 mb-4 text-[8px] tracking-superwide text-sand/40 uppercase text-center font-mono">
              <span>OSLO FJORD PAVILION DATA RECURSING...</span>
              <span className="text-accent/60">ALL ASSETS SECURE &mdash; BOOT COMPLETE</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main App Content - Only render scroll wrapper if loading is false */}
      {!loading && (
        <SmoothScroll>
          <div className="min-h-screen bg-background relative selection:bg-accent selection:text-background text-bone font-sans overflow-hidden">
            
            {/* Ambient Background Grid lines */}
            <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.02] flex justify-between px-6 lg:px-12 max-w-7xl mx-auto">
              <div className="w-[1px] h-full bg-bone" />
              <div className="w-[1px] h-full bg-bone" />
              <div className="w-[1px] h-full bg-bone" />
              <div className="w-[1px] h-full bg-bone" />
            </div>

            {/* Global floating Navigation bar */}
            <Navbar />

            {/* Main Sections */}
            <main className="relative z-10">
              <Hero />
              <Projects />
              <Philosophy />
              <Process />
              <Testimonials />
              <Awards />
              <Contact />
            </main>

            {/* Footer */}
            <Footer />
            
          </div>
        </SmoothScroll>
      )}
    </>
  );
};
export default App;
