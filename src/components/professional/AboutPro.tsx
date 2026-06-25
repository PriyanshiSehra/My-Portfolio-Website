"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";

export default function AboutPro() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 px-6 max-w-6xl mx-auto">
      <SectionHeading
        label="01 / About"
        title="Who I Am"
        gradientClass="text-gradient-pro"
      />

      <div className="grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-5 text-text-secondary leading-relaxed max-w-prose"
        >
          <p>
            I&apos;m Priyanshi, a Computer Science student at IIT Jammu and a
            developer who thrives on turning complex ideas into clean, functional
            code. Beyond the syntax, I&apos;m someone who loves translating
            technical jargon into clear, human conversations and collaborating
            with people who challenge how I think.
          </p>
          <p>
            My approach to tech is straightforward: stay curious, build
            constantly, and never stop learning. I focus on engineering practical
            solutions to real-world problems, whether that&apos;s training machine
            learning models, exploring cybersecurity patterns, or crafting
            seamless web applications. If a project involves critical thinking,
            clear communication, or a steep learning curve, I&apos;m all in.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-xl bg-surface border border-white/5">
            <div className="font-mono text-xs text-pro uppercase tracking-wider mb-3">
              Education
            </div>
            <div className="font-display font-semibold text-lg">
              IIT Jammu — B.Tech CSE
            </div>
            <div className="text-text-secondary text-sm mt-1">
              CGPA: 8.2 | 2024 — 2028
            </div>
          </div>

          <div className="p-6 rounded-xl bg-surface border border-white/5">
            <div className="font-mono text-xs text-pro uppercase tracking-wider mb-3">
              Focus Areas
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Machine Learning",
                "Data Structures",
                "Algorithms",
                "Web Development",
                "Problem Solving",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-mono rounded-full bg-pro/10 text-pro border border-pro/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
