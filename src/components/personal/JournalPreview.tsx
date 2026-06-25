"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";

const topics = [
  {
    category: "Engineering",
    title: "Notes from Building",
    excerpt:
      "Debugging stories, small breakthroughs, and lessons from shipping real projects.",
    color: "#60a5fa",
  },
  {
    category: "Creativity",
    title: "Music & Making Things",
    excerpt:
      "On singing, performing, and chasing creative ideas wherever they lead.",
    color: "#f472b6",
  },
  {
    category: "Life & Growth",
    title: "Staying Curious",
    excerpt:
      "Books, reflections, and the messy, rewarding process of always learning.",
    color: "#a78bfa",
  },
];

export default function JournalPreview() {
  return (
    <section className="py-24 lg:py-32 px-6 max-w-6xl mx-auto">
      <SectionHeading
        label="04 / Blog"
        title="Blog"
        description="Long-form writing on engineering, creativity, and everything in between — where my articles, stories, and reflections will live. Launching soon."
        gradientClass="text-gradient-personal"
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((t, i) => (
          <motion.article
            key={t.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md overflow-hidden transition-colors duration-300 hover:border-white/20"
          >
            {/* cover strip — publishing accent */}
            <div
              className="h-24 relative overflow-hidden border-b border-white/5"
              style={{
                background: `linear-gradient(135deg, ${t.color}26, transparent 70%)`,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.4}
                className="absolute bottom-3 left-5 w-8 h-8"
                style={{ color: t.color }}
              >
                <path d="M4 4h11l5 5v11a0 0 0 0 1 0 0H4z" />
                <path d="M15 4v5h5" />
                <path d="M8 13h8M8 16.5h6" />
              </svg>
            </div>

            <div className="p-5">
              <span
                className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border"
                style={{
                  color: t.color,
                  backgroundColor: t.color + "12",
                  borderColor: t.color + "33",
                }}
              >
                {t.category}
              </span>
              <h3 className="font-display font-semibold text-lg mt-3">
                {t.title}
              </h3>
              <p className="text-sm text-text-secondary mt-1.5 leading-relaxed">
                {t.excerpt}
              </p>

              {/* faux article lines */}
              <div className="mt-4 space-y-1.5 opacity-40">
                <div className="h-1 rounded-full bg-white/15 w-full" />
                <div className="h-1 rounded-full bg-white/15 w-[85%]" />
                <div className="h-1 rounded-full bg-white/15 w-[60%]" />
              </div>

              <div className="mt-5 flex items-center justify-between text-[11px] font-mono text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: t.color }} />
                  Coming soon
                </span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: t.color }}>
                  Read →
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
