// import React, { useEffect, useState, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function GlobalPremiumIntro({ onFinish }) {
//   const [step, setStep] = useState(0);
//   const audioRef = useRef(null);

//   useEffect(() => {
//     // Try play audio
//     audioRef.current?.play().catch(() => {});

//     const timeline = [
//       { id: 0, duration: 1500 }, // text 1
//       { id: 1, duration: 2000 }, // galaxy animation
//       { id: 2, duration: 1500 }, // text 2
//     ];

//     let total = 0;
//     timeline.forEach((s) => {
//       setTimeout(() => setStep(s.id), total);
//       total += s.duration;
//     });

//     setTimeout(() => onFinish?.(), total + 300);
//   }, []);

//   return (
//     <div className="fixed inset-0 z-[99995] bg-black flex items-center justify-center overflow-hidden">
//       <audio ref={audioRef} src="/sounds/tech_intro.mp3" />

//       {/* Galaxy background blur */}
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.25),transparent_70%)] blur-2xl" />

//       <AnimatePresence mode="wait">
//         {/* STEP 1 – Text */}
//         {step === 0 && (
//           <motion.h1
//             key="t1"
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -25 }}
//             transition={{ duration: 0.7, ease: 'easeOut' }}
//             className="text-white text-3xl md:text-5xl font-light tracking-tight"
//           >
//             Transfroming Business Connectivity
//           </motion.h1>
//         )}

//         {/* STEP 2 — Blue Galaxy Premium Animation */}
//         {step === 1 && (
//           <motion.div
//             key="gx"
//             className="relative flex items-center justify-center"
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.8, ease: 'easeOut' }}
//           >
//             {/* Core glowing orb */}
//             <motion.div
//               className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-red-500 via-rose-400 to-purple-600 blur-xl opacity-70"
//               animate={{ scale: [1, 1.12, 1] }}
//               transition={{
//                 duration: 2.5,
//                 repeat: Infinity,
//                 ease: 'easeInOut',
//               }}
//             />

//             {/* Outer rotating ring */}
//             <motion.div
//               className="absolute w-56 h-56 md:w-80 md:h-80 border border-red-400/40 rounded-full"
//               animate={{ rotate: 360 }}
//               transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
//             />

//             {/* Aurora sweep */}
//             <motion.div
//               className="absolute w-80 h-80 md:w-[420px] md:h-[420px] bg-gradient-to-r from-red-500/20 to-purple-500/20 blur-3xl rounded-full"
//               animate={{ rotate: -360 }}
//               transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
//             />

//             {/* Floating particles */}
//             {[...Array(12)].map((_, i) => (
//               <motion.div
//                 key={i}
//                 className="absolute w-1.5 h-1.5 bg-white/70 rounded-full shadow-md"
//                 initial={{
//                   x: (Math.random() - 0.5) * 200,
//                   y: (Math.random() - 0.5) * 200,
//                   opacity: 0,
//                 }}
//                 animate={{
//                   x: (Math.random() - 0.5) * 260,
//                   y: (Math.random() - 0.5) * 260,
//                   opacity: [0, 1, 0],
//                 }}
//                 transition={{
//                   duration: 3 + Math.random() * 2,
//                   repeat: Infinity,
//                   ease: 'easeInOut',
//                 }}
//               />
//             ))}
//           </motion.div>
//         )}

//         {/* STEP 3 — Final text */}
//         {step === 2 && (
//           <motion.h1
//             key="t2"
//             initial={{ opacity: 0, y: 25 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.7, ease: 'easeOut' }}
//             className="text-white text-4xl md:text-6xl font-medium tracking-tight"
//           >
//             DevTech
//           </motion.h1>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '../i18n/I18nProvider';

export default function GlobalPremiumIntro({ mode = 'cinematic', onFinish }) {
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 1.2 : 3.6;

  useEffect(() => {
    const timer = setTimeout(() => onFinish?.(), duration * 1000);
    return () => clearTimeout(timer);
  }, [duration, onFinish]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] isolate flex items-center justify-center overflow-hidden bg-[#0b0508] px-6 text-white"
      animate={reduceMotion ? undefined : { opacity: [1, 1, 0] }}
      transition={{ duration, times: [0, 0.85, 1], ease: 'easeInOut' }}
    >
      {mode === 'cinematic' && <CinematicBG />}
      {mode === 'mobile' && <MobileLightBG />}
      {mode === 'particle' && <ParticleBG />}
      {mode === 'warp' && <WarpBG />}

      <motion.div
        className="relative z-10 flex flex-col items-center gap-5 text-center sm:gap-7"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.85, ease: 'easeOut' }}
      >
        <h1>
          <img
            src="/images/logo/logodark.png"
            alt="DevTech"
            width={455}
            height={112}
            className="h-auto w-[min(64vw,330px)]"
            draggable={false}
          />
        </h1>
        <p className="text-sm font-light tracking-wide text-rose-50/80 sm:text-lg">
          {t.intro_tagline}
        </p>
        <div
          aria-hidden="true"
          className="h-px w-16 bg-gradient-to-r from-transparent via-rose-400 to-transparent"
        />
      </motion.div>
    </motion.div>
  );
}

function CinematicBG() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_76%,#581228_0%,#260a16_38%,transparent_72%)]" />
      <div
        className="absolute inset-0 opacity-[0.13] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_50%_64%,black_5%,transparent_70%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fb7185 1px, transparent 1px), linear-gradient(to bottom, #fb7185 1px, transparent 1px)',
        }}
      />
      <div className="absolute left-1/2 top-[69%] aspect-square w-[min(112vw,56rem)] -translate-x-1/2 rounded-full border border-rose-400/25 shadow-[0_0_42px_rgba(244,63,94,0.22)]" />
      <div className="absolute left-1/2 top-[73%] aspect-square w-[min(124vw,62rem)] -translate-x-1/2 rounded-full border border-rose-300/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0508] via-transparent to-transparent" />
    </div>
  );
}

function MobileLightBG() {
  return (
    <motion.div
      className="absolute inset-0 bg-black"
      animate={{ opacity: [1, 0.9, 1] }}
      transition={{ duration: 4, repeat: Infinity }}
    >
      <div className="absolute inset-0 bg-red-900/20 blur-[80px]" />
    </motion.div>
  );
}
function ParticleBG() {
  const particles = Array.from({ length: 50 });

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0.2 + Math.random() * 0.8,
          }}
          animate={{
            y: -20,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}
function WarpBG() {
  const lines = Array.from({ length: 40 });

  return (
    <div className="absolute inset-0 overflow-hidden">
      {lines.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[2px] h-12 bg-gradient-to-b from-red-400 to-transparent"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scaleY: 0.2,
          }}
          animate={{
            y: -200,
            scaleY: 1.5,
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 0.9 + Math.random() * 0.6,
            repeat: Infinity,
            delay: Math.random() * 1.5,
          }}
        />
      ))}
    </div>
  );
}
