import React, { useEffect, useRef } from 'react';
import { useI18n } from '../../i18n/I18nProvider';
import './stylePrinciple.css';
import PremiumJustifiedParagraph from '../../components/PremiumJustifiedParagraph';
import GlobalSplitShowcase from '../../components/GlobalSplitShowcase';
import principle from '../../data/principle.json';
export default function Principle() {
  const { lang } = useI18n();

  const heroData = principle[lang];
  const bgRef = useRef(null);
  const scrollTimerRef = useRef(null);

  // lightweight scroll blur indicator (debounced)
  useEffect(() => {
    function onScroll() {
      if (!bgRef.current) return;
      bgRef.current.classList.add('scrolling');
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        if (bgRef.current) bgRef.current.classList.remove('scrolling');
      }, 120);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  return (
    <div className="w-full">
      {/* ================= HERO ================= */}
      <section
        className="
    premium-bg relative w-full min-h-[90vh] overflow-hidden
    flex flex-col xl:flex-row
    items-start xl:items-center 
    bg-black
  "
      >
        {/* Background */}
        <div
          ref={bgRef}
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-[position:60%_center] bg-no-repeat will-change-transform animate-bgParallax xl:bg-center"
          style={{ backgroundImage: "url('/images/devtech-ai-globe.jpg')" }}
        />

        {/* HERO CARD */}
        <div
          className="
      hero-card relative z-[20]
      w-[92%] mx-auto mt-8
      px-6 py-6
      max-w-md sm:max-w-lg

      /* ABSOLUTE HANYA DI DESKTOP XL */
      xl:w-auto xl:mx-0 xl:mt-0
      xl:px-10 xl:py-10
      xl:max-w-xl
      xl:absolute xl:left-[6%] xl:top-1/2 xl:-translate-y-1/2
      tilt-card
    "
        >
          <div className="glass-shine" />
          <div className="hero-reflection" aria-hidden="true" />

          <h1 className="text-3xl sm:text-4xl md:text-5xl text-white font-semibold leading-tight drop-shadow-2xl neon-devtech font-clash tracking-tight">
            {heroData.hero_title}
          </h1>

          <p className="mt-3 text-base sm:text-lg md:text-xl text-white/90 font-light tracking-wide">
            {heroData.hero_subtitle}
          </p>

          <div className="mt-5 w-full flex justify-center xl:justify-start">
            <PremiumJustifiedParagraph
              className="
          !indent-0 max-w-[60ch] 
          text-left 
          mx-auto xl:mx-0
          text-white/85 
          text-[15.5px] md:text-[17px]
          tracking-[0.01em]
        "
            >
              {heroData.hero_desc}
            </PremiumJustifiedParagraph>
          </div>
        </div>

        {/* HERO IMAGE */}
        <div className="hero-image-wrap w-full">
          <img
            src="/images/devtech-partnership.jpg"
            alt={lang === 'id' ? 'Dua insinyur memeriksa prototipe robot bersama' : 'Two engineers inspecting a robot prototype together'}
            width={1536}
            height={1024}
            className="
        object-contain opacity-95 
        hero-visual
        drop-shadow-[0_12px_40px_rgba(0,0,0,0.45)]
        animate-premiumFloat rounded-xl border border-rose-200/20

        /* SIZE CONTROL — TABLET LANDSCAPE FIX */
        max-h-[32vh]
        sm:max-h-[40vh]
        md:max-h-[42vh]
        lg:max-h-[44vh]
        xl:max-h-[72vh]
      "
          />
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <div className="mt-20 px-1 md:px-4 ">
        <GlobalSplitShowcase
          title={heroData.about_title}
          paragraph={heroData.about_description}
          image="/images/devtech-connected-city.jpg"
          reverse={false}
        />



        <GlobalSplitShowcase
          title={heroData.identity_title}
          paragraph={heroData.identity_description}
          image="/images/devtech-intelligent-vision.jpg"
          reverse={true}
        />

      </div>
    </div>
  );
}
