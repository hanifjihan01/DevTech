import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { useI18n } from "../i18n/I18nProvider";
import { dataSlides } from "./utils/dataObject";

const slides = dataSlides;

export default function HeroSlider() {
  const { darkMode } = useApp();
  const { t } = useI18n();
  const reduceMotion = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(
      () => setIdx((i) => (i + 1) % slides.length),
      6000
    );
    return () => clearTimeout(timeout);
  }, [idx]);

  const currentSlide = slides[idx];
  const imageSrc = darkMode
    ? currentSlide.imageDark ?? currentSlide.image
    : currentSlide.image;

  return (
    <section
      className="relative w-full font-[Inter] overflow-hidden"
      style={{ height: "85vh" }}
    >
      {/* Background Image with Motion */}
      <AnimatePresence mode="wait">
        <motion.img
          key={imageSrc}
          src={imageSrc}
          alt={currentSlide.alt}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </AnimatePresence>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/70 dark:from-black/40 dark:via-black/60 dark:to-black/80" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -inset-x-[22%] -inset-y-[20%] blur-[48px] bg-[radial-gradient(ellipse_at_20%_54%,rgba(245,245,245,0.15),transparent_34%),radial-gradient(ellipse_at_60%_80%,rgba(245,245,245,0.10),transparent_36%),radial-gradient(ellipse_at_85%_25%,rgba(245,245,245,0.12),transparent_34%)]"
          animate={reduceMotion ? undefined : { x: ["-6%", "8%", "-6%"], y: ["3%", "-7%", "3%"], scale: [1, 1.12, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -inset-x-[22%] -inset-y-[20%] blur-[40px] bg-[radial-gradient(ellipse_at_28%_79%,rgba(245,245,245,0.14),transparent_29%),radial-gradient(ellipse_at_73%_39%,rgba(245,245,245,0.09),transparent_33%)]"
          animate={reduceMotion ? undefined : { x: ["9%", "-8%", "9%"], y: ["-6%", "4%", "-6%"], opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 29, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Content Section */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center h-full px-6">
        <motion.h2
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg leading-tight font-clash"
        >
          {t.title_main}
        </motion.h2>

        <motion.p
          key={`desc-${idx}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-5 text-white/90 text-sm sm:text-lg max-w-2xl leading-relaxed font-light"
        >
          {t.description_main}
        </motion.p>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === idx ? "bg-white w-6" : "bg-white/50 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Bottom Blur Transition */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-gray-50/40 dark:from-gray-950/60 to-transparent backdrop-blur-sm" />
    </section>
  );
}
