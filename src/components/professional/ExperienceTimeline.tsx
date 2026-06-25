"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { timeline } from "@/data/experience";

export default function ExperienceTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Scroll progress measured across the timeline track. The fill + indicator
  // advance as the track travels from the lower-middle to the upper-middle of
  // the viewport, so the glow tracks the section the user is reading.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.85", "end 0.55"],
  });

  // Smooth interpolation so the indicator glides instead of snapping.
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    restDelta: 0.001,
  });

  const fillScale = progress;
  const indicatorTop = useTransform(progress, (v) => `${v * 100}%`);
  const indicatorOpacity = useTransform(progress, [0, 0.02, 0.98, 1], [0, 1, 1, 0.6]);

  return (
    <section className="py-24 lg:py-32 px-6 max-w-5xl mx-auto">
      <SectionHeading
        label="04 / Experience"
        title="Journey So Far"
        gradientClass="text-gradient-pro"
      />

      <div ref={trackRef} className="relative">
        {/* Center rail — left on mobile, centered on desktop */}
        <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/10" />

        {/* Animated glowing fill that grows with scroll progress */}
        <motion.div
          className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px origin-top"
          style={{
            scaleY: fillScale,
            background:
              "linear-gradient(to bottom, #60a5fa, #a78bfa, #6ee7b7)",
            boxShadow: "0 0 8px rgba(167,139,250,0.6)",
          }}
        />

        {/* Traveling white indicator */}
        <motion.div
          aria-hidden
          className="absolute left-4 md:left-1/2 z-20 -translate-x-1/2"
          style={{ top: indicatorTop, opacity: indicatorOpacity }}
        >
          <span className="block w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.7)]" />
          <span className="absolute inset-0 -m-1.5 rounded-full border border-white/40 animate-pulse-soft" />
        </motion.div>

        {timeline.map((entry, i) => {
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className={`relative pl-12 md:pl-0 mb-10 last:mb-0 md:w-1/2 ${
                isLeft ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
              }`}
            >
              {/* Node dot anchored on the rail */}
              <div
                className={`absolute w-3 h-3 rounded-full border-2 bg-bg top-5 z-10 ${
                  isLeft
                    ? "left-[12px] md:left-auto md:-right-[6px]"
                    : "left-[12px] md:-left-[6px]"
                }`}
                style={{ borderColor: entry.color }}
              />

              <div
                className="group rounded-xl border border-white/5 bg-surface/60 backdrop-blur-md p-5 transition-all duration-300 hover:border-white/15"
                style={{ boxShadow: "0 1px 0 rgba(255,255,255,0.03) inset" }}
              >
                <div
                  className={`flex items-center gap-2 mb-2.5 flex-wrap ${
                    isLeft ? "md:justify-end" : ""
                  }`}
                >
                  <span
                    className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border"
                    style={{
                      color: entry.color,
                      backgroundColor: entry.color + "12",
                      borderColor: entry.color + "33",
                    }}
                  >
                    {entry.tag}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-base leading-snug">
                  {entry.title}
                </h3>
                <div className="text-sm text-text-secondary mt-0.5">
                  {entry.organization}
                </div>
                <p className="text-xs text-text-muted mt-2 leading-relaxed">
                  {entry.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
