"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { formatDate } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <a
        href={project.github || `/professional/projects/${project.slug}`}
        target={project.github ? "_blank" : undefined}
        rel={project.github ? "noopener noreferrer" : undefined}
      >
        <div className="group relative h-full rounded-xl border border-white/5 bg-surface overflow-hidden hover:border-pro/30 transition-all duration-300">
          <div className="aspect-[16/8] relative overflow-hidden bg-surface-alt">
            <div className="absolute inset-0 bg-gradient-to-br from-pro/20 via-accent/10 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-4xl opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500">
                {project.category === "ai-ml" ? "🧠" : "🌐"}
              </div>
            </div>
            <div className="absolute top-3 right-3">
              <span className="px-2.5 py-0.5 text-[9px] font-mono uppercase tracking-wider rounded-full bg-bg/80 text-text-secondary border border-white/10">
                {project.category}
              </span>
            </div>
          </div>

          <div className="p-4">
            <div className="font-mono text-[11px] text-text-muted mb-1.5">
              {formatDate(project.date)}
            </div>
            <h3 className="font-display font-semibold text-base mb-1.5 group-hover:text-pro transition-colors">
              {project.title}
            </h3>
            <p className="text-text-secondary text-[13px] leading-relaxed line-clamp-2">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mt-3">
              {project.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 text-[10px] font-mono rounded bg-white/5 text-text-muted"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-3 text-[11px] font-mono text-pro opacity-0 group-hover:opacity-100 transition-opacity">
              View Project →
            </div>
          </div>
        </div>
      </a>
    </motion.div>
  );
}
