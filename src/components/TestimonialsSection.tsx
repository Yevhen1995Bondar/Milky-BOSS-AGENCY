import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Quote, Pause, Play, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const TestimonialsSection: React.FC = () => {
  const { testimonials, dict, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<number>(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const total = testimonials.length;

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const goToSlide = (idx: number) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, total, currentIndex]);

  const current = testimonials[currentIndex] || testimonials[0];

  const variants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 40 : -40,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.35,
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -40 : 40,
      opacity: 0,
      transition: {
        duration: 0.25,
      },
    }),
  };

  return (
    <section
      id="testimonials"
      className="py-24 bg-[#090a0f] border-t border-white/10 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Lightweight CSS radial lighting */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(200, 30, 50, 0.12) 0%, rgba(9, 10, 15, 0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#f43f5e]">
            {dict.testimonials.tag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2 tracking-tight">
            {dict.testimonials.heading}
          </h2>
          <p className="text-zinc-400 mt-3 text-base block">
            {dict.testimonials.subtext}
          </p>
        </div>

        {/* Testimonial Slider Card */}
        <div className="mt-12 relative">
          <div className="rounded-2xl border border-white/10 bg-[#11141c] p-8 sm:p-12 shadow-2xl relative min-h-[340px] flex flex-col justify-between">
            {/* Top decorative quote icon & rating stars */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#f43f5e]/15 text-[#f43f5e] flex items-center justify-center">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>
                <div role="img" className="flex items-center gap-1 text-amber-400" aria-label={`${current.rating || 5} von 5 Sternen`}>
                  {[...Array(current.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
              </div>

              {/* Metric tag */}
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold font-mono">
                <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{current.metricsResult}</span>
              </div>
            </div>

            {/* Animated Quote Area */}
            <div className="py-6 flex-1 flex items-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id + language}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full space-y-4"
                >
                  <p className="text-lg sm:text-xl md:text-2xl font-medium text-zinc-100 leading-relaxed font-display">
                    &bdquo;{current.quote}&ldquo;
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/5">
                    <div>
                      <div className="text-base font-bold text-white font-display">
                        {current.name}
                      </div>
                      <div className="text-xs text-zinc-400">
                        <span>{current.role}</span>{' '}
                        <span aria-hidden="true">·</span>{' '}
                        <span className="text-zinc-200">{current.company}</span>
                      </div>
                    </div>

                    <div className="text-xs font-mono text-[#f43f5e] font-semibold bg-[#f43f5e]/10 px-2.5 py-1 rounded-md self-start sm:self-auto">
                      {current.projectType}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Bottom Navigation Bar */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              {/* Accessible Pagination Dots: >=24x24px touch target (p-2) and compositor-only transform/opacity */}
              <div className="flex items-center gap-1">
                {testimonials.map((t, idx) => {
                  const isActive = currentIndex === idx;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className="p-2 flex items-center justify-center min-w-[28px] min-h-[28px] rounded-full cursor-pointer group transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f43f5e]"
                      aria-label={`Go to slide ${idx + 1}`}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      <span className="relative block w-6 h-2 rounded-full bg-white/20 overflow-hidden group-hover:bg-white/35 transition-colors duration-300">
                        <span
                          className={`absolute inset-0 rounded-full bg-[#f43f5e] origin-left transition-[transform,opacity] duration-300 ${
                            isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next & Pause Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaused(!isPaused)}
                  className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer mr-1"
                  aria-label={isPaused ? dict.testimonials.autoplay : dict.testimonials.paused}
                  title={isPaused ? dict.testimonials.autoplay : dict.testimonials.paused}
                >
                  {isPaused ? <Play className="w-4 h-4 text-[#f43f5e]" /> : <Pause className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={prevSlide}
                  className="p-2 text-zinc-300 hover:text-white rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 transition-colors cursor-pointer"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  className="p-2 text-zinc-300 hover:text-white rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 transition-colors cursor-pointer"
                  aria-label="Next"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
