import React, { useMemo } from 'react';

const UnifiedBackground = ({ children }) => {
    // Pre-compute particle positions so they don't change on re-render
    const particles = useMemo(() =>
        Array.from({ length: 120 }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${3 + Math.random() * 6}px`,
            height: `${3 + Math.random() * 6}px`,
            animationDuration: `${5 + Math.random() * 10}s`,
            animationDelay: `${Math.random() * -12}s`,
            opacity: 0.3 + Math.random() * 0.6,
        })),
        []
    );

    return (
        <div className="unified-bg-wrapper">
            {/* ── Layer 0: Base dark gradient ── */}
            <div className="unified-bg-base" />

            {/* ── Layer 1: Themed radial glows ── */}
            <div className="unified-bg-glows">
                <div className="unified-glow unified-glow-1" />
                <div className="unified-glow unified-glow-2" />
                <div className="unified-glow unified-glow-3" />
                <div className="unified-glow unified-glow-4" />
                <div className="unified-glow unified-glow-5" />
                <div className="unified-glow unified-glow-6" />
            </div>

            {/* ── Layer 2: Animated drifting orbs ── */}
            <div className="unified-bg-orbs">
                {[
                    { cls: 'unified-orb-1', color: 'var(--neon-red)', top: '5%', left: '8%' },
                    { cls: 'unified-orb-2', color: 'var(--neon-blue)', top: '20%', left: '82%' },
                    { cls: 'unified-orb-3', color: 'var(--neon-red)', top: '40%', left: '12%' },
                    { cls: 'unified-orb-4', color: 'var(--neon-blue)', top: '60%', left: '78%' },
                    { cls: 'unified-orb-5', color: 'var(--neon-red)', top: '75%', left: '25%' },
                    { cls: 'unified-orb-6', color: 'var(--neon-blue)', top: '90%', left: '65%' },
                ].map((orb, i) => (
                    <div
                        key={i}
                        className={`unified-orb ${orb.cls}`}
                        style={{
                            top: orb.top,
                            left: orb.left,
                            backgroundColor: orb.color,
                        }}
                    />
                ))}
            </div>

            {/* ── Layer 3: Floating shiny particles ── */}
            <div className="unified-bg-particles">
                {particles.map((p) => (
                    <div
                        key={p.id}
                        className="unified-particle"
                        style={{
                            left: p.left,
                            top: p.top,
                            width: p.width,
                            height: p.height,
                            animationDuration: p.animationDuration,
                            animationDelay: p.animationDelay,
                            opacity: p.opacity,
                        }}
                    />
                ))}
            </div>

            {/* ── Layer 4: Cinematic light sweep ── */}
            <div className="unified-light-sweep" />

            {/* ── Content Layer ── */}
            <div className="unified-bg-content">
                {children}
            </div>
        </div>
    );
};

export default UnifiedBackground;
