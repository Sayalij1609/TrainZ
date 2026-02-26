import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const TechModule = ({ x, y, size, delay, duration, color }) => {
    return (
        <motion.div
            initial={{ x: `${x}vw`, y: `${y}vh`, opacity: 0, rotate: 0 }}
            animate={{
                y: [`${y}vh`, `${y - 10}vh`, `${y}vh`],
                opacity: [0.1, 0.4, 0.1],
                rotate: [0, 90, 180, 270, 360]
            }}
            transition={{
                duration,
                delay,
                repeat: Infinity,
                ease: "linear"
            }}
            className="absolute pointer-events-none"
            style={{
                width: size,
                height: size,
                border: `1px solid ${color}`,
                borderRadius: Math.random() > 0.5 ? '2px' : '50%',
                boxShadow: `0 0 15px ${color}44`
            }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
            {/* Small tech details inside */}
            <div className="absolute top-1 left-1 w-1 h-1 bg-white opacity-20" />
            <div className="absolute bottom-1 right-1 w-1 h-1 bg-white opacity-20" />
        </motion.div>
    );
};

const StreamLines = ({ color, duration, delay, top }) => (
    <motion.div
        initial={{ x: '-100%', opacity: 0 }}
        animate={{ x: '200%', opacity: [0, 0.5, 0] }}
        transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
        className="absolute h-[1px] w-[50vw] pointer-events-none bg-gradient-to-r from-transparent via-current to-transparent"
        style={{ top: `${top}%`, color }}
    />
);

export default function Background() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouse = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouse);
        return () => window.removeEventListener('mousemove', handleMouse);
    }, []);

    // Parallax layers
    const x = (mousePos.x - window.innerWidth / 2) * 0.02;
    const y = (mousePos.y - window.innerHeight / 2) * 0.02;

    return (
        <div className="fixed inset-0 w-full h-full z-[-1] bg-[#020202] overflow-hidden select-none crt-effect">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:100px_100px] opacity-20" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.01)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20" />

            {/* Parallax Layer 1 (Deep) */}
            <motion.div style={{ x: x * 0.5, y: y * 0.5 }} className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-neon-red/5 rounded-full blur-[150px]" />
                <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-neon-blue/5 rounded-full blur-[150px]" />
            </motion.div>

            {/* Parallax Layer 2 (Modules) */}
            <motion.div style={{ x, y }} className="absolute inset-0">
                <TechModule x={10} y={15} size={60} delay={0} duration={20} color="#FF0033" />
                <TechModule x={85} y={10} size={40} delay={5} duration={15} color="#00D4FF" />
                <TechModule x={15} y={75} size={80} delay={2} duration={25} color="#FF8C00" />
                <TechModule x={75} y={80} size={50} delay={8} duration={18} color="#00FF41" />
                <TechModule x={50} y={45} size={30} delay={12} duration={22} color="#ffffff" />
            </motion.div>

            {/* Stream Lines */}
            <StreamLines color="#FF0033" duration={10} delay={0} top={20} />
            <StreamLines color="#00D4FF" duration={12} delay={5} top={50} />
            <StreamLines color="#00FF41" duration={8} delay={3} top={80} />

            {/* Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />

            {/* Noise / Grain */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
        </div>
    );
}
