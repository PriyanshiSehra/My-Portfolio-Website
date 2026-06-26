"use client";

import { motion } from "framer-motion";
import { skills, skillCategories } from "@/data/skills";
import { timeline } from "@/data/experience";
import { achievements } from "@/data/achievements";

export default function ResumeClient() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-12"
      >
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">
            Resume
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-gradient-accent">
            Priyanshi Sehra
          </h1>
          <p className="text-text-secondary mt-1">
            B.Tech CSE — IIT Jammu | CGPA 8.2
          </p>
        </div>
        <a
          href="/resume.pdf"
          download
          className="px-6 py-3 bg-accent text-bg font-display font-semibold rounded-full hover:opacity-90 transition-opacity text-sm"
        >
          Download PDF
        </a>
      </motion.div>

      {/* Embedded PDF resume */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mb-16"
      >
        <div className="rounded-2xl overflow-hidden border border-white/10 bg-surface shadow-2xl shadow-black/40">
          <object
            data="/resume.pdf#view=FitH"
            type="application/pdf"
            className="w-full h-[88vh]"
            aria-label="Priyanshi Sehra resume PDF"
          >
            <iframe
              src="/resume.pdf"
              className="w-full h-[88vh]"
              title="Priyanshi Sehra resume PDF"
            />
          </object>
        </div>
        <p className="text-xs text-text-muted mt-3 text-center font-mono">
          Can&apos;t see the PDF?{" "}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            Open it in a new tab
          </a>
          .
        </p>
      </motion.div>

      {/* Education */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-12"
      >
        <h2 className="font-display font-semibold text-xl mb-4 text-accent">
          Education
        </h2>
        <div className="space-y-3">
          {[
            { degree: "B.Tech CSE", place: "IIT Jammu", score: "CGPA: 8.2", year: "2024–2028" },
            { degree: "Class 12", place: "IDDAV School, Hisar (CBSE)", score: "92%", year: "2024" },
            { degree: "Class 10", place: "St. Mary's School, Hisar (CBSE)", score: "98%", year: "2022" },
          ].map((edu) => (
            <div
              key={edu.degree}
              className="flex items-center justify-between p-4 rounded-lg bg-surface border border-white/5"
            >
              <div>
                <div className="font-semibold text-sm">{edu.degree}</div>
                <div className="text-xs text-text-secondary">{edu.place}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono text-accent">{edu.score}</div>
                <div className="text-xs text-text-muted">{edu.year}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-12"
      >
        <h2 className="font-display font-semibold text-xl mb-4 text-accent">
          Technical Skills
        </h2>
        <div className="space-y-4">
          {skillCategories.map((cat) => (
            <div key={cat.id} className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-text-muted w-24 shrink-0">
                {cat.label}:
              </span>
              {skills
                .filter((s) => s.category === cat.id)
                .map((s) => (
                  <span
                    key={s.name}
                    className="px-2 py-0.5 text-xs font-mono rounded bg-white/5 text-text-secondary"
                  >
                    {s.name}
                  </span>
                ))}
            </div>
          ))}
        </div>
      </motion.section>

      {/* Experience */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-12"
      >
        <h2 className="font-display font-semibold text-xl mb-4 text-accent">
          Experience & Certifications
        </h2>
        <div className="space-y-3">
          {timeline.filter((e) => e.id !== "iit-jammu").map((entry) => (
            <div
              key={entry.id}
              className="p-4 rounded-lg bg-surface border border-white/5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-semibold text-sm">{entry.title}</div>
                  <div className="text-xs text-text-secondary">
                    {entry.organization}
                  </div>
                </div>
                <span
                  className="text-[10px] font-mono uppercase tracking-wider shrink-0 px-2 py-0.5 rounded-full"
                  style={{ color: entry.color, backgroundColor: entry.color + "14" }}
                >
                  {entry.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Achievements */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="font-display font-semibold text-xl mb-4 text-accent">
          Achievements
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className="p-4 rounded-lg bg-surface border border-white/5 text-center"
            >
              <div className="text-xl font-display font-bold text-accent">
                {ach.value}
              </div>
              <div className="text-xs text-text-secondary mt-1">{ach.label}</div>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
