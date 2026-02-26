import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import logo from '../assets/logo.png';

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Rounds', to: 'rounds' },
  { name: 'Timeline', to: 'timeline' },
  { name: 'Prizes', to: 'prizes' },
  { name: 'Organizers', to: 'organizers' },
  { name: 'FAQ', to: 'faq' },
  { name: 'Contact', to: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const menuVariants = {
    closed: { x: '100%', opacity: 0 },
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    closed: { x: 20, opacity: 0 },
    open: { x: 0, opacity: 1 }
  };

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled
        ? 'bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-neon-blue/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-[1800px] mx-auto px-8 py-3 flex items-center justify-between">
        {/* Logo Section - Shifted Right with ml-12 */}
        <Link to="home" smooth={true} duration={500} className="cursor-pointer group ml-8 flex-shrink-0">
          <motion.img
            src={logo}
            alt="TrainZ Logo"
            whileHover={{ scale: 1.1, filter: 'drop-shadow(0 0 30px rgba(255,0,33,0.8))' }}
            className="h-16 w-auto transition-all duration-300 drop-shadow-[0_0_10px_rgba(255,0,33,0.3)]"
          />
        </Link>

        {/* Desktop Navigation - Centered & Bold with Red Effect */}
        <div className="flex-grow flex justify-center ml-10">
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  activeClass="navbar-active"
                  className="relative group cursor-pointer font-roboto-slab font-black text-sm tracking-[0.4em] text-white/70 hover:text-neon-red transition-all duration-300 uppercase block"
                >
                  <span className="inline-block">
                    {link.name}
                  </span>
                  {/* Underline Animation */}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-neon-red transform group-hover:w-full transition-all duration-300 ease-out shadow-[0_0_10px_#FF0033]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden relative w-10 h-10 flex items-center justify-center z-[110]"
        >
          <div className="flex flex-col gap-1.5 transition-all duration-300">
            <motion.span
              animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="w-8 h-[2px] bg-white rounded-full block"
            />
            <motion.span
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-8 h-[2px] bg-neon-red rounded-full block"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="w-8 h-[2px] bg-white rounded-full block"
            />
          </div>
        </button>

        {/* Mobile Side Menu */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100]"
              />

              <motion.div
                variants={menuVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="fixed top-0 right-0 h-full w-[320px] bg-gradient-to-b from-[#1a1a1a]/95 to-black/95 backdrop-blur-2xl border-l border-neon-red/30 z-[105] p-10 flex flex-col shadow-[-20px_0_50px_rgba(0,0,0,0.8)]"
              >
                {/* HUD Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neon-red" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neon-blue" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-neon-blue" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-neon-red" />

                  {/* Scanning Line Animation */}
                  <motion.div
                    animate={{ y: ['0%', '100%', '0%'] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 w-full h-[1px] bg-neon-red/20 shadow-[0_0_10px_rgba(255,0,51,0.5)] z-[-1]"
                  />
                </div>

                {/* Logo in Menu */}
                <div className="mb-12 flex justify-center">
                  <motion.img
                    src={logo}
                    alt="TrainZ Logo"
                    className="h-20 w-auto drop-shadow-[0_0_15px_rgba(255,0,33,0.5)]"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  />
                </div>

                <div className="flex-grow flex flex-col justify-center">
                  {navLinks.map((link) => (
                    <motion.div
                      key={link.name}
                      variants={itemVariants}
                      className="border-b border-neon-red/40 last:border-b-0"
                    >
                      <Link
                        to={link.to}
                        spy={true}
                        smooth={true}
                        offset={-80}
                        duration={500}
                        onClick={() => setIsOpen(false)}
                        activeClass="navbar-mobile-active"
                        className="group relative block py-4 text-white/70 font-roboto-slab font-black text-xl hover:text-neon-red transition-all duration-300 tracking-[0.2em] uppercase pl-6 border-l-2 border-transparent hover:border-neon-red"
                      >
                        <span className="relative z-10">{link.name}</span>
                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-neon-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -ml-6" />
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12 border-t border-white/5 pt-8 backdrop-blur-sm">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <p className="tech-readout text-[8px] text-gray-500 uppercase tracking-[0.4em]">SYSTEM_VERSION</p>
                      <p className="tech-readout text-[8px] text-white/50">v42.0.88</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="tech-readout text-[8px] text-gray-500 uppercase tracking-[0.4em]">UPLINK_STATUS</p>
                      <p className="tech-readout text-[8px] text-neon-blue animate-pulse">SECURE_ESTABLISHED</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="tech-readout text-[8px] text-gray-500 uppercase tracking-[0.4em]">GEOLOCATION</p>
                      <p className="tech-readout text-[8px] text-neon-red">SECTOR_7G</p>
                    </div>
                  </div>

                  <div className="mt-6 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="h-full bg-gradient-to-r from-neon-red via-neon-blue to-neon-red"
                    />
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .navbar-active {
          color: white !important;
          text-shadow: 0 0 15px rgba(255, 0, 51, 0.6);
        }
        .navbar-active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #FF0033;
          box-shadow: 0 0 10px #FF0033;
        }
        .navbar-mobile-active {
          color: #FF0033 !important;
          border-left-color: #FF0033 !important;
          text-shadow: 0 0 15px rgba(255, 0, 51, 0.4);
        }
      `}</style>
    </motion.nav>
  );
}
