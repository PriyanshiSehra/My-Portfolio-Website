"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import SectionHeading from "@/components/shared/SectionHeading";
import { interests } from "@/data/interests";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "w-6 h-6",
};

const ICONS: Record<string, ReactNode> = {
  music: (
    <svg {...iconProps}>
      <path d="M9 18V5l10-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="16" cy="16" r="3" />
    </svg>
  ),
  dance: (
    <svg {...iconProps}>
      <circle cx="13" cy="4" r="2" />
      <path d="M13 6c-1 4-2 6-4 8" />
      <path d="M13 7c2 2 5 1 7-1" />
      <path d="M9 14c-1 3-3 5-5 6" />
      <path d="M9 14c2 3 3 6 4 9" />
    </svg>
  ),
  reading: (
    <svg {...iconProps}>
      <path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Z" />
      <path d="M12 6v14" />
    </svg>
  ),
  tech: (
    <svg {...iconProps}>
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
      <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
    </svg>
  ),
  growth: (
    <svg {...iconProps}>
      <path d="M12 21v-9" />
      <path d="M12 13c0-3.3-2.2-5.5-6.5-5.5C5.5 11.8 8.3 13 12 13Z" />
      <path d="M12 11c0-3 2-4.5 5.5-4.5C17.5 9.7 15.3 11 12 11Z" />
    </svg>
  ),
};

export default function InterestSection() {
  return (
    <section className="py-24 lg:py-32 px-6 max-w-6xl mx-auto">
      <SectionHeading
        label="03 / Interests"
        title="Interests & Hobbies"
        gradientClass="text-gradient-personal"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {interests.map((interest, i) => (
          <motion.div
            key={interest.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-6 overflow-hidden transition-colors duration-300 hover:border-white/20"
          >
            {/* soft inner sheen */}
            <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.05] to-transparent" />
            {/* hover glow */}
            <span
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ boxShadow: `inset 0 0 0 1px ${interest.color}40, 0 10px 40px -12px ${interest.color}55` }}
            />

            <div className="relative flex items-start gap-4">
              <div
                className="flex-shrink-0 grid place-items-center w-11 h-11 rounded-xl border"
                style={{
                  color: interest.color,
                  backgroundColor: interest.color + "14",
                  borderColor: interest.color + "33",
                }}
              >
                {ICONS[interest.id]}
              </div>
              <div className="flex-1 min-w-0">
                <h3
                  className="font-display font-semibold text-lg"
                  style={{ color: interest.color }}
                >
                  {interest.title}
                </h3>
                <p className="text-sm text-text-secondary mt-1.5 leading-relaxed">
                  {interest.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
