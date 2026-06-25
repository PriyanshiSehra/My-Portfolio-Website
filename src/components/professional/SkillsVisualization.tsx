"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { skills, skillCategories } from "@/data/skills";

export default function SkillsVisualization() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 px-6 max-w-6xl mx-auto">
      <SectionHeading
        label="02 / Skills"
        title="Tools & Technologies"
        gradientClass="text-gradient-pro"
      />

      <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
        {skillCategories.map((cat, catIdx) => {
          const items = skills.filter((s) => s.category === cat.id);
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span className="text-base" style={{ color: cat.color }}>
                  {cat.icon}
                </span>
                <span
                  className="font-display font-semibold text-sm tracking-wide"
                  style={{ color: cat.color }}
                >
                  {cat.label}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
              </div>

              <div className="flex flex-wrap gap-2.5">
                {items.map((skill, i) => (
                  <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={
                      inView ? { opacity: 1, y: 0, scale: 1 } : {}
                    }
                    transition={{
                      duration: 0.4,
                      delay: catIdx * 0.08 + i * 0.04 + 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -2 }}
                    className="group relative rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md px-3.5 py-1.5 text-sm text-text-secondary transition-colors duration-300 hover:text-text"
                    style={
                      {
                        "--tag-color": cat.color,
                      } as React.CSSProperties
                    }
                  >
                    {/* soft inner sheen */}
                    <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.06] to-transparent" />
                    {/* border glow on hover */}
                    <span
                      className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        boxShadow: `0 0 0 1px ${cat.color}55, 0 4px 20px -4px ${cat.color}66`,
                      }}
                    />
                    <span className="relative">{skill.name}</span>
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
