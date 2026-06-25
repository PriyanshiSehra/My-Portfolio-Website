"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects, projectCategories, getProjectsByCategory } from "@/data/projects";

export default function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const filtered = getProjectsByCategory(activeCategory);

  return (
    <section className="py-24 lg:py-32 px-6 max-w-6xl 2xl:max-w-7xl mx-auto">
      <SectionHeading
        label="03 / Projects"
        title="What I've Built"
        description="A growing collection of projects across AI, web development, and more."
        gradientClass="text-gradient-pro"
      />

      <div className="flex flex-wrap gap-2 mb-12">
        {projectCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full border transition-all duration-200 ${
              activeCategory === cat.id
                ? "bg-pro/10 border-pro/40 text-pro"
                : "border-white/10 text-text-muted hover:text-text hover:border-white/20"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}

          {/* Coming soon placeholder card */}
          {filtered.length > 0 && filtered.length < 6 && (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: filtered.length * 0.1 }}
              className="rounded-xl border border-dashed border-white/10 bg-surface/40 p-6 flex flex-col items-center justify-center min-h-[200px]"
            >
              <div className="text-2xl mb-2 opacity-20">🚀</div>
              <div className="font-display font-semibold text-sm text-text-muted">
                More Coming Soon
              </div>
              <div className="text-[11px] text-text-muted mt-1 font-mono">
                New projects in progress
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
