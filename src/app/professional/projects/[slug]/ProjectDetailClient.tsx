"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageTransition from "@/components/layout/PageTransition";
import type { Project } from "@/data/projects";
import { formatDate } from "@/lib/utils";

export default function ProjectDetailClient({
  project,
}: {
  project: Project;
}) {
  return (
    <PageTransition>
      <div className="pt-24 pb-16 px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/professional/projects"
            className="text-sm text-text-muted hover:text-text transition-colors font-mono"
          >
            ← Back to Projects
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider rounded-full bg-pro/10 text-pro border border-pro/20">
              {project.category}
            </span>
            <span className="text-sm text-text-muted font-mono">
              {formatDate(project.date)}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gradient-pro mb-4">
            {project.title}
          </h1>

          <p className="text-text-secondary text-lg leading-relaxed max-w-3xl">
            {project.longDescription}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 aspect-[16/9] rounded-2xl bg-gradient-to-br from-pro/20 via-accent/10 to-surface border border-white/5 flex items-center justify-center"
        >
          <div className="text-center">
            <div className="text-5xl mb-3 opacity-30">
              {project.category === "ai-ml" ? "🧠" : "🌐"}
            </div>
            <div className="text-sm text-text-muted font-mono">
              Project Screenshot
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 grid sm:grid-cols-2 gap-8"
        >
          <div>
            <h3 className="font-display font-semibold text-lg mb-4 text-pro">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 text-sm font-mono rounded-lg bg-pro/10 text-pro border border-pro/20"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4 text-pro">
              Key Highlights
            </h3>
            <ul className="space-y-2">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-pro mt-1.5 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {(project.github || project.demo) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex gap-4"
          >
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full border border-pro/30 text-pro text-sm font-medium hover:bg-pro/10 transition-colors"
              >
                View Source →
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full bg-pro text-bg text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Live Demo →
              </a>
            )}
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
