import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import logo from '../assets/logo.png';
import brochure from '../assets/brochure.pdf';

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
      <div className="max-w-[1800px] mx-auto px-8 py-4 flex items-center justify-between">
        {/* Logo Section - Shifted Right with ml-12 */}
        <Link to="home" smooth={true} duration={500} className="cursor-pointer group ml-12 flex-shrink-0">
          <motion.img
            src={logo}
            alt="TrainZ Logo"
            animate={{
              scale: [1, 1.05, 1],
              filter: [
                'drop-shadow(0 0 10px rgba(255,0,33,0.3))',
                'drop-shadow(0 0 25px rgba(255,0,33,0.6))',
                'drop-shadow(0 0 10px rgba(255,0,33,0.3))'
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.1, filter: 'drop-shadow(0 0 30px rgba(255,0,33,0.8))' }}
            className="h-20 w-auto transition-all duration-300"
          />
        </Link>

        {/* Desktop Navigation - Centered & Bold with Red Effect */}
        <div className="flex-grow flex justify-center ml-10">
          <ul className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  activeClass="navbar-active"
                  className="relative group cursor-pointer font-orbitron font-black text-sm tracking-[0.4em] text-white/70 hover:text-neon-red transition-all duration-300 uppercase block"
                >
                  <motion.span
                    animate={{
                      textShadow: [
                        "0 0 0px rgba(255,0,51,0)",
                        "0 0 10px rgba(255,0,51,0.5)",
                        "0 0 0px rgba(255,0,51,0)"
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="inline-block"
                  >
                    {link.name}
                  </motion.span>
                  {/* Underline Animation */}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-neon-red transform group-hover:w-full transition-all duration-300 ease-out shadow-[0_0_10px_#FF0033]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Download Button - Right End */}
        <div className="hidden lg:block ml-8">
          <a
            href={brochure}
            download="TrainZ_Mission_Brief.pdf"
            className="btn-101 !w-auto !min-w-0 !py-1 !px-4 !text-sm !tracking-[0.4em] font-orbitron font-black"
          >
            <svg>
              <rect x="0" y="0" width="100%" height="100%"></rect>
            </svg>
            <span>DOWNLOAD BROCHURE</span>
          </a>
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
                className="fixed top-0 right-0 h-full w-[300px] bg-[#0a0a0a] border-l border-white/5 z-[105] p-12 flex flex-col justify-center"
              >
                {/* HUD Corners for Mobile Menu */}
                <div className="hud-corner hud-corner-tl opacity-20" />
                <div className="hud-corner hud-corner-br opacity-20" />

                <div className="space-y-8">
                  {navLinks.map((link) => (
                    <motion.div key={link.name} variants={itemVariants}>
                      <Link
                        to={link.to}
                        spy={true}
                        smooth={true}
                        offset={-80}
                        duration={500}
                        onClick={() => setIsOpen(false)}
                        className="block text-white font-orbitron font-black text-2xl hover:text-neon-red transition-all duration-300 tracking-widest uppercase border-l-2 border-transparent hover:border-neon-red pl-4"
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}

                  {/* Mobile Mobile Download Button */}
                  <motion.div variants={itemVariants} className="pt-6">
                    <a
                      href={brochure}
                      download="TrainZ_Mission_Brief.pdf"
                      onClick={() => setIsOpen(false)}
                      className="block text-neon-red font-orbitron font-black text-lg tracking-widest uppercase border-l-2 border-neon-red pl-4"
                    >
                      DOWNLOAD BROCHURE
                    </a>
                  </motion.div>
                </div>

                <div className="mt-20 border-t border-white/5 pt-8">
                  <p className="tech-readout text-[8px] text-gray-500 uppercase tracking-[0.5em]">SYSTEM_VERSION_4.0.2</p>
                  <p className="tech-readout text-[8px] text-neon-blue mt-2">UPLINK_STATUS: CONNECTED</p>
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
      `}</style>
    </motion.nav>
  );
}
