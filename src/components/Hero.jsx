import { motion } from 'framer-motion';

import { useRef, useEffect, useState } from 'react';
import { FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import logo from '../assets/logo.png';
import heroBg from '../assets/hero-bg.png';
import brochure from '../assets/brochure.pdf';
import convergesLogo from "../assets/Converges'26_logo.png";
import rcpitLogo from '../assets/RCPIT Logo.png';
import dataPolarisLogo from '../assets/Datapolaris logo.png';

export default function Hero() {
  const containerRef = useRef(null);

  return (
    <section id="home" ref={containerRef} className="relative h-screen flex flex-col items-center justify-start pt-32 overflow-hidden bg-black">
      {/* Cinematic Background Layer */}
      <motion.div
        className="absolute inset-0 z-0"
      >
        <img
          src={heroBg}
          alt="TrainZ Mission Control"
          className="w-full h-full object-cover opacity-70 contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 z-10" />
      </motion.div>

      {/* Atmospheric Effects */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {/* Light Beams */}
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[140%] bg-white/5 blur-[120px] rotate-[35deg]" />
        <div className="absolute top-[-20%] right-[-5%] w-[40%] h-[140%] bg-neon-red/5 blur-[150px] rotate-[-25deg]" />

        {/* Floating Dust Particles */}
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: `${Math.random() * 100}vw`,
              y: `${Math.random() * 100 + 100}vh`,
              opacity: 0
            }}
            animate={{
              y: '-10vh',
              opacity: [0, 0.4, 0],
              x: [`${Math.random() * 100}vw`, `${Math.random() * 100}vw`]
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              delay: Math.random() * 20
            }}
            className="absolute w-[1px] h-[1px] bg-white rounded-full blur-[0.5px]"
          />
        ))}
      </div>

      {/* ── Top Corner Logos ── */}
      <div className="absolute top-32 left-8 z-40">
        <motion.img
          src={convergesLogo}
          alt="Converges'26"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="hero-corner-logo hero-corner-logo--zoomed"
        />
      </div>
      <div className="absolute top-32 right-8 z-40">
        <motion.img
          src={rcpitLogo}
          alt="RCPIT"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, duration: 1 }}
          className="hero-corner-logo"
        />
      </div>

      <div className="relative z-30 flex flex-col items-center px-6 w-full max-w-6xl">
        {/* Central Logo with Persistent Red Glow */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, filter: 'blur(20px)' }}
          animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="relative mb-12"
        >
          <motion.img
            src={logo}
            alt="TrainZ Logo"
            animate={{
              filter: [
                'drop-shadow(0 0 20px rgba(255,0,51,0.5))',
                'drop-shadow(0 0 60px rgba(255,0,51,0.9))',
                'drop-shadow(0 0 20px rgba(255,0,51,0.5))'
              ],
              scale: [1, 1.02, 1]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-80 md:w-[550px] h-auto pointer-events-none"
          />
        </motion.div>

        {/* Tactical Tagline - Maximized spacing for premium feel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 1.5 }}
          className="text-center mt-12"
        >
          <h1 className="text-white font-roboto-slab font-black text-3xl md:text-5xl uppercase tracking-wider">
            ARRIVAL IS THE ONLY <span className="text-red-600 drop-shadow-[0_0_20px_#FF0033] animate-pulse">SURVIVAL</span>
          </h1>
        </motion.div>

        {/* Data Polaris Credit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="hero-organized-by"
        >
          <span className="hero-organized-label">Organized by</span>
          <img src={dataPolarisLogo} alt="Data Polaris" className="hero-dp-logo hero-dp-logo--zoomed" />
        </motion.div>
      </div>

      {/* Global Filter for Button Glow (Keeping for other potential uses) */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3.5" result="coloredBlur"></feGaussianBlur>
          <feMerge>
            <feMergeNode in="coloredBlur"></feMergeNode>
            <feMergeNode in="SourceGraphic"></feMergeNode>
          </feMerge>
        </filter>
      </svg>

      {/* Venue & Date Card - Bottom Left */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 1 }}
        className="hero-event-card"
      >
        <div className="event-info-panel-v2">
          <div className="info-row-v2">
            <div className="info-icon-v2"><FaMapMarkerAlt /></div>
            <div className="info-text-v2">
              <h4>Venue</h4>
              <p>R C Patel Institute of Technology, Shirpur</p>
            </div>
          </div>
          <div className="info-row-v2">
            <div className="info-icon-v2"><FaCalendarAlt /></div>
            <div className="info-text-v2">
              <h4>Dates</h4>
              <p>6th &amp; 7th March 2026</p>
            </div>
          </div>

          {/* Subtle glow behind icons */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-32 h-64 bg-neon-red/[0.03] blur-[60px] rounded-full" />
        </div>
      </motion.div>

      {/* Mission Controller Status Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="flex gap-2 mb-4">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
              className="w-1.5 h-1.5 bg-neon-red rounded-full shadow-[0_0_8px_#FF0033]"
            />
          ))}
        </div>
        <span className="tech-readout text-[8px] tracking-[0.8em] text-white/30">SYSTEM_ACTIVATED_V4.0</span>
        <motion.div
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="w-[1px] h-12 bg-gradient-to-b from-neon-red to-transparent mt-4 origin-top"
        />
      </motion.div>
    </section>
  );
}
