"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { personalHeroSlides } from "@/data/hero-content";

export default function PersonalHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % personalHeroSlides.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);

  const handleClick = () => {
    setIsAutoPlaying(false);
    next();
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const slide = personalHeroSlides[activeIndex];

  return (
    <section className="min-h-screen flex items-center px-6 md:px-12 lg:px-16 2xl:px-24 relative overflow-hidden pt-24 pb-12">
      <div className="max-w-7xl 2xl:max-w-[1480px] mx-auto w-full grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] gap-10 lg:gap-20 items-center">
        {/* Left: Text */}
        <div className="relative z-10 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[10px] uppercase tracking-[0.4em] text-personal/70 mb-5"
          >
            Personal / 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="leading-[0.9]"
          >
            <span className="block text-[clamp(3rem,6vw,5.75rem)] font-display font-extrabold uppercase tracking-wider text-text">
              Beyond
            </span>
            <span className="block text-[clamp(3rem,6vw,5.75rem)] font-brand font-bold italic text-gradient-personal mt-2 pb-2">
              The Code
            </span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-20 h-px bg-gradient-to-r from-personal/50 to-transparent mt-6 mb-5 origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-text-secondary text-base sm:text-lg lg:text-xl max-w-xl font-light leading-relaxed"
          >
            A singer, dancer, artist, and lifelong learner. Here&apos;s the human
            behind the terminal — my passions, my moments, and the things that
            make me, me.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {["🎵 Music", " Dance", "Art", " Reading"].map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="px-3 py-1.5 text-xs text-personal/60 border border-personal/10 rounded-full"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Right: Interactive Circle — Scrapbook / Polaroid style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex items-center justify-center min-w-0"
        >
          <div className="relative w-[clamp(18rem,33vw,31rem)] max-w-full aspect-square mx-auto">
            {/* Outer organic ring */}
            <motion.div
              className="absolute inset-[-12px] rounded-full border border-personal/12"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute top-0 left-1/3 -translate-y-1/2 w-2 h-2 rounded-full bg-personal/50" />
              <div className="absolute bottom-1/4 right-0 translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent/30" />
            </motion.div>

            {/* Second ring — soft, organic */}
            <motion.div
              className="absolute inset-[-28px] rounded-full border border-personal/6"
              animate={{ rotate: -360 }}
              transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute bottom-0 left-1/2 translate-y-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-pink-400/25" />
            </motion.div>

            {/* Third — outermost */}
            <motion.div
              className="absolute inset-[-44px] rounded-full border border-personal/4"
              animate={{ rotate: 360 }}
              transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            >
              <svg className="absolute top-1/4 right-0 translate-x-1/2" width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 0L6 4L10 5L6 6L5 10L4 6L0 5L4 4L5 0Z" fill="#f472b6" opacity="0.3" />
              </svg>
            </motion.div>

            {/* Warm glow */}
            <div className="absolute inset-[-60px] rounded-full bg-personal/[0.04] blur-[60px]" />

            {/* Floating decorative elements around circle */}
            <motion.div
              className="absolute -top-6 -right-6 w-12 h-14 rounded-sm border border-personal/10 bg-surface/50 rotate-6 flex items-center justify-center text-xs"
              animate={{ y: [0, -6, 0], rotate: [6, 3, 6] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-personal/30">📌</span>
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 w-10 h-10 rounded-full border border-accent/10 bg-surface/30"
              animate={{ y: [0, 5, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />

            {/* Main circle — image showcase */}
            <div
              onClick={handleClick}
              className="relative w-full h-full rounded-full overflow-hidden border border-white/10 bg-surface cursor-pointer group"
              data-cursor-hover
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0"
                >
                  {slide.image ? (
                    <Image
                      src={slide.image}
                      alt={slide.title || "Showcase image"}
                      fill
                      sizes="(min-width: 768px) 33vw, 90vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} flex items-center justify-center`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.2}
                        className="w-12 h-12 text-personal/40"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                    </div>
                  )}

                  {/* Caption — sits near the lower edge, shown only when filled in */}
                  {(slide.title || slide.caption) && (
                    <div className="absolute inset-x-0 bottom-0 px-8 pb-[13%] pt-16 text-center bg-gradient-to-t from-black/75 via-black/35 to-transparent">
                      {slide.title && (
                        <div className="font-display font-semibold text-text text-sm lg:text-base leading-snug">
                          {slide.title}
                        </div>
                      )}
                      {slide.caption && (
                        <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-personal/70">
                          {slide.caption}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress dots */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-1.5">
              {personalHeroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveIndex(i);
                    setIsAutoPlaying(false);
                    setTimeout(() => setIsAutoPlaying(true), 10000);
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "bg-personal w-4"
                      : "bg-white/15 hover:bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
