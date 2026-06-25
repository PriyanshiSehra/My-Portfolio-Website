"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedCounter from "@/components/shared/AnimatedCounter";
import { achievements } from "@/data/achievements";

export default function AchievementStats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 px-6 max-w-6xl 2xl:max-w-7xl mx-auto">
      <SectionHeading
        label="05 / Achievements"
        title="Numbers That Matter"
        gradientClass="text-gradient-pro"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {achievements.map((ach, i) => (
          <motion.div
            key={ach.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative p-6 rounded-xl bg-surface border border-white/5 text-center group hover:border-pro/20 transition-colors"
          >
            <div className="absolute inset-0 rounded-xl bg-pro/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="text-3xl md:text-4xl font-display font-bold text-gradient-pro">
                {ach.numericValue ? (
                  <AnimatedCounter
                    value={ach.numericValue}
                    suffix={ach.suffix}
                  />
                ) : (
                  ach.value
                )}
              </div>
              <div className="text-xs text-text-secondary mt-2 font-medium">
                {ach.label}
              </div>
              <div className="text-[10px] text-text-muted mt-1 font-mono">
                {ach.description}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
