import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

const FeatureCard = ({ title, description }) => (
  <div className="tech-card group">
    <div className="tech-circle circle-top" />
    <div className="tech-circle circle-bottom" />
    <div className="tech-card-inner bg-neon-red/[0.05] border-neon-red/10 hover:bg-neon-red/[0.08] transition-all duration-300">
      <h3 className="text-xl font-roboto-slab font-black text-white mb-4 uppercase tracking-wider group-hover:text-neon-red transition-colors duration-300">
        {title}
      </h3>
      <p className="text-gray-400 font-poppins text-xs leading-relaxed tracking-wide">
        {description}
      </p>

      {/* Decorative Scanline inside card */}
      <div className="absolute inset-x-0 bottom-4 px-8 opacity-20 group-hover:opacity-100 transition-opacity">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-neon-red to-transparent" />
      </div>
    </div>
  </div>
);

export default function About() {
  return (
    <section id="about" className="standard-section overflow-hidden">

      <div className="max-w-7xl w-full relative z-10 flex flex-col items-center justify-center">

        {/* Header Section */}
        <div className="section-heading-wrapper px-4">
          <div className="inline-block relative">
            <motion.h2
              animate={{
                textShadow: [
                  "0 0 10px rgba(255,0,51,0.3)",
                  "0 0 30px rgba(255,0,51,0.7)",
                  "0 0 10px rgba(255,0,51,0.3)"
                ],
                scale: [1, 1.02, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-white font-roboto-slab font-black text-3xl md:text-5xl uppercase tracking-wider"
            >
              Event Description
            </motion.h2>
            {/* Neon Underline Accent */}
            <div className="mt-4 h-[2px] w-full bg-gradient-to-r from-transparent via-neon-red to-transparent shadow-[0_0_20px_#FF0033]" />
          </div>
          <p className="tech-readout text-[10px] text-white/20 tracking-[0.8em] font-mono mt-6 uppercase">Mission_Intelligence_Report</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full">

          {/* Left Column: Event Description Content */}
          <div className="space-y-10 text-justify">
            <div className="space-y-8 max-w-2xl text-gray-300 font-poppins text-lg md:text-xl leading-relaxed">
              <p>
                <span className="text-neon-red font-bold">Train Z</span> is a survival-driven technical battleground inspired by the intensity of <span className="text-white font-bold">Train to Busan</span>.
              </p>

              <p>
                Designed as a high-pressure elimination journey, the event pushes teams to rely on strategy, speed, intelligence, and flawless teamwork to <span className="text-white border-b border-neon-red/30">stay in the game</span>.
              </p>

              <p className="opacity-80 border-l-2 border-neon-red/20 pl-8 py-4 bg-white/[0.01]">
                Structured across three progressive rounds, the competition blends physical coordination, logical puzzle-solving, AI prompt engineering, and competitive coding into one immersive survival experience. Each stage introduces new challenges, demanding adaptability, focus, and resilience under time constraints.
              </p>
            </div>

            {/* Tactical Status Footer (Left Aligned) */}
            <div className="flex gap-12 py-8 border-y border-white/5 max-w-xl opacity-60">
              <div className="flex flex-col">
                <span className="tech-readout text-[8px] text-white/40 tracking-[0.4em] mb-2 uppercase">Core_System</span>
                <span className="text-white font-orbitron font-bold text-xs tracking-widest">ACTIVE</span>
              </div>
              <div className="flex flex-col">
                <span className="tech-readout text-[8px] text-white/40 tracking-[0.4em] mb-2 uppercase">Threat_Level</span>
                <span className="text-neon-red font-orbitron font-bold text-xs tracking-widest">CRITICAL</span>
              </div>
              <div className="flex flex-col">
                <span className="tech-readout text-[8px] text-white/40 tracking-[0.4em] mb-2 uppercase">Sector</span>
                <span className="text-white font-orbitron font-bold text-xs tracking-widest">METRO_09</span>
              </div>
            </div>
          </div>

          {/* Right Column: Cards Grid */}
          <div className="flex flex-wrap gap-6 justify-center lg:justify-end">
            <FeatureCard
              title="Intelligence"
              description="Strategic logical analysis for sector-wide security bypass."
            />
            <FeatureCard
              title="Technical"
              description="High-frequency code execution under extreme grid stress."
            />
            <FeatureCard
              title="Interaction"
              description="Master AI prompt engineering to override neural firewalls."
            />
            <FeatureCard
              title="Survival"
              description="Unified team coordination to reach the Final Station."
            />
          </div>

        </div>
      </div>
    </section>
  );
}
