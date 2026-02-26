import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Rounds from './components/Rounds';
import Timeline from './components/Timeline';
import Prizes from './components/Prizes';
import Organizers from './components/Organizers';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Background from './components/Background';
import UnifiedBackground from './components/UnifiedBackground';
import logo from './assets/logo.png';

function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[10000] bg-[#050505] flex items-center justify-center crt-effect"
        >
          <div className="max-w-md w-full px-10 text-center space-y-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative inline-block"
            >
              <img
                src={logo}
                alt="Initializing..."
                className="w-32 h-auto mx-auto relative z-10 filter drop-shadow-[0_0_20px_rgba(255,0,33,0.5)]"
              />
              <div className="absolute inset-[-20px] border border-white/5 rounded-full animate-spin" />
            </motion.div>

            <div className="space-y-2">
              <div className="flex justify-between tech-readout text-[8px] mb-2">
                <span>INITIALIZING_GRID_RECON</span>
                <span>{progress}%</span>
              </div>
              <div className="h-[2px] w-full bg-white/5 relative overflow-hidden">
                <motion.div
                  className="absolute top-0 left-0 h-full bg-neon-red"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="tech-readout text-[8px] animate-pulse">CONNECTING_TO_MAINFRAME...</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function App() {
  return (
    <div className="bg-black min-h-screen selection:bg-neon-red selection:text-white">
      {/* Global Cinematic Layers */}
      <Background />
      <div className="fixed inset-0 pointer-events-none z-[9998] crt-effect opacity-30" />
      <div className="fixed inset-0 pointer-events-none z-[9997] bg-scanlines opacity-20" />

      <Preloader />
      <Navbar />

      <main className="relative">
        <Hero />

        <UnifiedBackground>
          <About />
          <Rounds />
          <Timeline />
          <Prizes />
          <Organizers />
          <FAQ />
          <Contact />
          <Footer />
        </UnifiedBackground>
      </main>
    </div>
  );
}

export default App;
