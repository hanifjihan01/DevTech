import React, { useState, useEffect, useLayoutEffect, useRef, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ImageOff } from 'lucide-react';
import {
  motion,
  animate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { useI18n } from '../../i18n/I18nProvider';
import GlobalSectionTitle from '../../components/GlobalSectionTitle';

function ImageWithSkeleton({ src, nearby }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div aria-hidden="true" className="grid h-full w-full place-items-center bg-gradient-to-br from-rose-100 to-neutral-100 text-rose-500 dark:from-rose-950 dark:to-neutral-900">
        <ImageOff className="h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="w-full h-full relative bg-gray-100 dark:bg-gray-800 overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-pulse w-14 h-14 rounded-md bg-gray-200 dark:bg-gray-700" />
        </div>
      )}
      <img
        src={src}
        alt=""
        loading={nearby ? 'eager' : 'lazy'}
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default function PortfolioSection({
  autoPlay = true,
  autoPlayInterval = 6500,
}) {
  const [portfolioData, setPortfolioData] = useState([]);
  const [perSlide, setPerSlide] = useState(3);
  const [isMobile, setIsMobile] = useState(false);
  const [itemsPerSlide, setItemsPerSlide] = useState(3);
  const { lang, t } = useI18n();

  const x = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const trackRef = useRef(null);
  const slideIndex = useRef(0);
  const animationRef = useRef(null);
  const dragging = useRef(false);
  const [paused, setPaused] = useState(false);

  // Load JSON data
  useEffect(() => {
    fetch('/data/portfolio.json')
      .then((res) => res.json())
      .then((json) => setPortfolioData(json.portfolio || []))
      .catch((err) => console.error('Failed to load portfolio:', err));
  }, []);

  // Detect mobile & lock 1 perSlide
  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      setItemsPerSlide(mobile ? 1 : perSlide);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [perSlide]);

  // Create slides
  const slides = useMemo(() => {
    const count = itemsPerSlide || 1;
    const output = [];
    for (let i = 0; i < portfolioData.length; i += count) {
      output.push(portfolioData.slice(i, i + count));
    }
    return output.length ? output : [[]];
  }, [portfolioData, itemsPerSlide]);

  const triplicated = useMemo(
    () => [...slides, ...slides, ...slides],
    [slides]
  );

  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const slideCount = slides.length;

  useLayoutEffect(() => {
    const track = trackRef.current;
    const observer = new ResizeObserver(() => setWidth(track.getBoundingClientRect().width));
    setWidth(track.getBoundingClientRect().width);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const active = Math.min(slideIndex.current, slideCount - 1);
    slideIndex.current = active;
    setIndex(active);
    x.set(-(slideCount + active) * width);
    return () => {
      animationRef.current?.stop();
      animationRef.current = null;
    };
  }, [slideCount, width, x]);

  const moveTo = useCallback((target) => {
    if (!width || slideCount < 2 || animationRef.current || dragging.current) return;

    const active = (target + slideCount) % slideCount;
    const center = -(slideCount + active) * width;
    if (reduceMotion) {
      x.set(center);
      slideIndex.current = active;
      setIndex(active);
      return;
    }

    animationRef.current = animate(x, -(slideCount + target) * width, {
      duration: target === slideIndex.current ? 0.28 : 0.52,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        // Move from a loop copy to the identical middle slide before the next paint.
        x.set(center);
        slideIndex.current = active;
        setIndex(active);
        animationRef.current = null;
      },
    });
  }, [reduceMotion, slideCount, width, x]);

  const next = () => moveTo(slideIndex.current + 1);
  const prev = () => moveTo(slideIndex.current - 1);

  useEffect(() => {
    if (!autoPlay || isMobile || paused || reduceMotion || slideCount < 2) return;
    const auto = setInterval(() => moveTo(slideIndex.current + 1), autoPlayInterval);
    return () => clearInterval(auto);
  }, [index, autoPlay, autoPlayInterval, isMobile, paused, reduceMotion, slideCount, moveTo]);

  // ratio konsisten
  const gridCols =
    itemsPerSlide === 1
      ? 'grid-cols-1'
      : itemsPerSlide === 2
      ? 'grid-cols-2 md:grid-cols-2'
      : 'grid-cols-3 md:grid-cols-3';

  return (
    <section className="w-full px-4 mt-5">
      {/* header */}
      <div className="text-center mb-10">
        <GlobalSectionTitle
          title={lang === 'en' ? 'Our Portfolio' : 'Portfolio Kami'}
          subtitle={
            lang === 'id'
              ? 'Solusi Pengawasan AI Premium'
              : 'Premium AI Surveillance Solutions'
          }
        />
        {!isMobile && (
          <div className="flex justify-center gap-2 mt-6">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={perSlide === n}
                onClick={() => setPerSlide(n)}
                className={`px-3 py-1 rounded-full text-sm border ${
                  perSlide === n
                    ? 'bg-red-700 text-white border-red-700'
                    : 'border-rose-200 text-rose-900 hover:bg-rose-50 dark:border-rose-950 dark:text-rose-200 dark:hover:bg-rose-950'
                }`}
              >
                {n} slide
              </button>
            ))}
          </div>
        )}
      </div>

      {/* carousel container */}
      <div
        className="relative overflow-hidden rounded-2xl max-w-6xl mx-auto"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* arrows */}
        <button
          type="button"
          aria-label={lang === 'id' ? 'Slide sebelumnya' : 'Previous slide'}
          onClick={prev}
          className="absolute left-4 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-red-800 text-xl text-white shadow-md hover:bg-red-700"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label={lang === 'id' ? 'Slide berikutnya' : 'Next slide'}
          onClick={next}
          className="absolute right-4 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-red-800 text-xl text-white shadow-md hover:bg-red-700"
        >
          ›
        </button>

        {/* track */}
        <motion.div
          ref={trackRef}
          className="flex will-change-transform"
          drag={slideCount > 1 ? 'x' : false}
          dragMomentum={false}
          dragElastic={0}
          dragConstraints={{ left: -(triplicated.length - 1) * width, right: 0 }}
          onDragStart={() => {
            animationRef.current?.stop();
            animationRef.current = null;
            dragging.current = true;
          }}
          onDragEnd={(_, info) => {
            dragging.current = false;
            const offset = info.offset.x;
            const direction = Math.abs(offset) > Math.min(width * 0.16, 90)
              ? Math.sign(-offset)
              : 0;
            moveTo(slideIndex.current + direction);
          }}
          style={{
            x,
            touchAction: 'pan-y',
            display: 'grid',
            gridAutoFlow: 'column',
            gridAutoColumns: '100%',
          }}
        >
          {triplicated.map((slideChunk, si) => (
            <div key={si} className="min-w-full px-2" inert={si !== slideCount + index}>
              <div className={`grid gap-6 ${gridCols}`}>
                {slideChunk.map((item) => {
                  const title = lang === 'id' ? item.title_id : item.title_en;
                  const desc = lang === 'id' ? item.desc_id : item.desc_en;

                  return (
                    <Link
                      key={item.id}
                      to={`/portfolio/${item.id}`}
                      draggable={false}
                      className="
                        flex flex-col grow bg-white dark:bg-neutral-900
                        border border-rose-100 dark:border-rose-950
                        shadow-sm hover:border-rose-400 hover:shadow-md transition-all
                        rounded-2xl overflow-hidden focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-red-600
                      "
                    >
                      {/* IMAGE PART ⬇️ Anda bisa edit max-height di sini saat slide=1 */}
                      <div
                        className={`w-full aspect-[16/10] relative ${
                          itemsPerSlide === 1
                            ? 'h-32 md:h-[80vh] max-h-[520px]'
                            : ''
                        }`}
                      >
                        <ImageWithSkeleton
                          key={item.image}
                          src={item.image}
                          nearby={Math.min(
                            Math.abs((si % slideCount) - index),
                            slideCount - Math.abs((si % slideCount) - index)
                          ) <= 1}
                        />
                      </div>
                      {/* IMAGE PART ⬆️ Anda bisa edit di sini */}

                      {/* body */}
                      <div className="p-5 flex flex-col grow">
                        <h3 className="text-lg font-semibold leading-tight text-neutral-900 dark:text-white">
                          {title}
                        </h3>
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed min-h-[40px]">
                          {desc}
                        </p>
                        <span className="mt-auto text-xs tracking-widest text-red-600 dark:text-red-400 uppercase pt-4">
                          {t.section_portfolio?.label || 'AI SECURITY'}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </motion.div>

        {/* dots */}
        <div className="mt-6 flex justify-center gap-2">
          {slides.map((_, i) => (
            <motion.button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              aria-current={index === i ? 'true' : undefined}
              onClick={() => moveTo(i)}
              className={`h-2 transition-all rounded-full ${
                index === i
                  ? 'bg-red-600 w-6'
                  : 'bg-gray-300 dark:bg-gray-700 w-2'
              }`}
              animate={{ scale: index === i ? 1.4 : 1 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
