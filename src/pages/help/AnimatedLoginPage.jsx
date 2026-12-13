// PREMIUM RESPONSIVE CONSTELLATION LOGIN – MOBILE/TABLET FRIENDLY
// With elegant random star‑network, parallax, glowing nodes, pulse lines, orbit animations

import React, { useRef, useMemo } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

export const MAIN_ICON = '/images/hero/p.png';
export const SMALL_ICONS = [
  {
    id: 1,
    icon: '/images/hero/p.png',
  },
  {
    id: 2,
    icon: '/images/hero/p.png',
  },
  {
    id: 3,
    icon: '/images/hero/p.png',
  },
  {
    id: 4,
    icon: '/images/hero/p.png',
  },
  {
    id: 5,
    icon: '/images/hero/p.png',
  },
];

// ANIMATION CONFIG
export const ANIM = {
  driftMin: 3,
  driftMax: 6,
  linePulse: 3,
  mainRotate: 30,
};

// Generate elegant star‑like random constellation pattern
function generateConstellation(count, radius = 36) {
  return Array.from({ length: count }).map(() => {
    const angle = Math.random() * Math.PI * 2;
    const r = radius * (0.25 + Math.random() * 0.75);
    return {
      x: 50 + r * Math.cos(angle),
      y: 50 + r * Math.sin(angle),
    };
  });
}

// Random connection lines like galaxy constellation
function MeshLines({ nodes }) {
  const lines = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (Math.random() > 0.38) continue;
      lines.push({ a: nodes[i], b: nodes[j] });
    }
  }

  return (
    <>
      {lines.map((ln, i) => (
        <motion.line
          key={i}
          x1={ln.a.x}
          y1={ln.a.y}
          x2={ln.b.x}
          y2={ln.b.y}
          stroke="#fda4af"
          strokeWidth={0.22}
          initial={{ opacity: 0.15 }}
          animate={{ opacity: [0.15, 0.8, 0.15] }}
          transition={{
            repeat: Infinity,
            duration: ANIM.linePulse,
            delay: (i % 5) * 0.25,
          }}
        />
      ))}
    </>
  );
}

// Soft glowing particles
function Particles({ count = 40 }) {
  const arr = Array.from({ length: count });
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {arr.map((_, i) => (
        <motion.span
          key={i}
          className="absolute block rounded-full bg-rose-300/50"
          style={{
            width: 3 + Math.random() * 4,
            height: 3 + Math.random() * 4,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            y: [0, -14, 0],
            scale: [0.7, 1.4, 0.7],
          }}
          transition={{ repeat: Infinity, duration: 3 + Math.random() * 4 }}
        />
      ))}
    </div>
  );
}

export default function PremiumConstellationLogin() {
  const ref = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const parallaxX = useTransform(mouseX, [0, 1], [-28, 28]);
  const parallaxY = useTransform(mouseY, [0, 1], [-20, 20]);

  const circle = useMemo(
    () => generateConstellation(SMALL_ICONS.length, 44),
    []
  );

  const center = { id: 'center', icon: MAIN_ICON, x: 50, y: 50 };
  const nodes = [
    center,
    ...SMALL_ICONS.map((s, i) => ({
      id: s.id,
      icon: s.icon,
      x: circle[i].x,
      y: circle[i].y,
    })),
  ];

  const handleMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - r.left) / r.width);
    mouseY.set((e.clientY - r.top) / r.height);
  };

  return (
    <div className="relative isolate grid w-full overflow-hidden bg-[#100609] text-white md:min-h-[calc(100svh-110px)] md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
      {/* Volumetric Fog / Nebula */}
      <div className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen  bg-cover animate-pulse" />

      {/* LEFT ANIMATION */}
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        style={{ x: parallaxX, y: parallaxY }}
        className="relative min-h-[220px] select-none md:min-h-0"
      >
        <motion.div
          className="absolute inset-0 bg-[url('/images/hero/hero3.jpg')] opacity-10 bg-cover"
          animate={{ backgroundPositionX: ['0%', '100%'] }}
          transition={{ repeat: Infinity, duration: 55, ease: 'linear' }}
        />

        <Particles count={60} />

        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <MeshLines nodes={nodes} />
        </svg>

        {/* NODES with multilayer orbit */}
        {nodes.map((node, i) => {
          const isCenter = node.id === 'center';
          const size = isCenter ? 54 : 14;

          return (
            <motion.div
              key={node.id}
              className="absolute"
              style={{
                top: `${node.y}%`,
                left: `${node.x}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: ANIM.mainRotate + i * 6,
                  ease: 'linear',
                }}
                className="relative flex items-center justify-center"
              >
                {/* Outer Nebula Glow */}
                <div
                  className="absolute rounded-full blur-3xl"
                  style={{
                    width: size * 6,
                    height: size * 6,
                    background: 'rgba(244,63,94,0.15)',
                  }}
                />

                {/* orbit layers */}
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    width: size * 4,
                    height: size * 4,
                    border: '1px solid rgba(253,164,175,0.25)',
                  }}
                  animate={{ rotate: -360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 30,
                    ease: 'linear',
                  }}
                />
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    width: size * 5,
                    height: size * 5,
                    border: '1px solid rgba(225,29,72,0.18)',
                  }}
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 36,
                    ease: 'linear',
                  }}
                />
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    width: size * 6.2,
                    height: size * 6.2,
                    border: '1px solid rgba(190,18,60,0.12)',
                  }}
                  animate={{ rotate: -360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 40,
                    ease: 'linear',
                  }}
                />
                {/* === PREMIUM ARC SWEEP 1 === */}
                <motion.div
                  className="absolute"
                  style={{
                    width: size * 3,
                    height: size * 3,
                    borderRadius: '50%',
                    borderTop: '4px solid rgba(251,113,133,0.7)', // hanya bagian atas → jadi arc melengkung
                    borderLeft: '4px solid transparent',
                    borderRight: '4px solid transparent',
                    borderBottom: '4px solid transparent',
                    filter: 'blur(1px)',
                  }}
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: 'easeInOut',
                  }}
                />

                {/* === PREMIUM ARC SWEEP 2 (delay, warna lebih soft) === */}
                <motion.div
                  className="absolute"
                  style={{
                    width: size * 3.4,
                    height: size * 3.4,
                    borderRadius: '50%',
                    borderTop: '4px solid rgba(225,29,72,0.4)',
                    borderLeft: '4px solid transparent',
                    borderRight: '4px solid transparent',
                    borderBottom: '4px solid transparent',
                    filter: 'blur(2px)',
                  }}
                  animate={{ rotate: -360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 5.6,
                    ease: 'easeInOut',
                    delay: 0.6,
                  }}
                />

                <img
                  src={node.icon}
                  style={{
                    width: size,
                    filter: 'drop-shadow(0 0 14px rgba(253,164,175,0.7))',
                  }}
                  className="z-10"
                />
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* RIGHT LOGIN FORM */}
      <div className="relative flex min-w-0 items-center justify-center px-6 pb-12 pt-4 md:py-12 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-full max-w-md rounded-xl border border-rose-300/20 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
        >
          <h2 className="text-3xl font-bold mb-6">Login</h2>

          <label className="text-sm mb-1 block">Account</label>
          <input className="w-full mb-4 p-3 bg-white/10 border border-white/20 rounded text-white" />

          <label className="text-sm mb-1 block">Password</label>
          <input
            type="password"
            className="w-full mb-6 p-3 bg-white/10 border border-white/20 rounded text-white"
          />

          <button className="w-full py-3 bg-gradient-to-r from-rose-400 to-red-600 rounded-lg font-semibold shadow-lg">
            Login
          </button>
        </motion.div>
      </div>
    </div>
  );
}
