"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";

/*
  TO ADD YOUR PHOTO:
  1. Drop the image into  public/images/  (e.g. me.jpg)
  2. Set `photoSrc` to its path WITHOUT "public", e.g. "/images/me.jpg"
  Leave it "" to keep the placeholder frame.
*/
const photoSrc = "/images/gallery/about-me.jpeg";

export default function AboutPersonal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 px-6 max-w-6xl mx-auto">
      <SectionHeading
        label="01 / About Me"
        title="Who I Am"
        gradientClass="text-gradient-personal"
      />

      <div className="grid md:grid-cols-[1.3fr_1fr] gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-5 text-text-secondary leading-relaxed max-w-prose"
        >
          <p>
            I&apos;m the kind of person who asks &ldquo;why?&rdquo; a little too
            often and then happily disappears down a rabbit hole looking for
            answers.
          </p>
          <p>
            Most days, you&apos;ll find me somewhere between code, music, and a
            growing collection of books that I keep promising myself I&apos;ll
            finish before buying more. I love building things, solving problems,
            and learning something new every day.
          </p>
          <p>
            When I&apos;m not coding, I&apos;m probably singing along with more
            confidence than accuracy, getting lost in a good book, or convincing
            myself that starting yet another creative project is a perfectly
            reasonable idea.
          </p>
          <p>
            I enjoy conversations that wander off-script, ideas that challenge
            the way I think, and the simple joy of creating something
            meaningful. At the end of the day, I&apos;m just a curious person
            who loves learning, creating, and exploring wherever that curiosity
            leads.
          </p>
          <p className="text-text font-medium">
            Still learning, still creating, and still keeping way too many
            browser tabs open.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center md:justify-end"
        >
          {/* Opaque photo frame — ready to hold a solid, vibrant image */}
          <div className="relative w-full max-w-[400px]">
            <div className="aspect-[4/5] rounded-2xl bg-surface border border-white/10 shadow-2xl shadow-black/40 overflow-hidden flex items-center justify-center p-2">
              {photoSrc ? (
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  <Image
                    src={photoSrc}
                    alt="Priyanshi Sehra"
                    fill
                    sizes="(min-width: 768px) 400px, 90vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-full rounded-xl border border-white/[0.06] bg-surface-alt flex flex-col items-center justify-center text-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-9 h-9 text-personal/60 mb-3">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                  <div className="font-display text-sm font-semibold text-text-secondary">
                    Photo coming soon
                  </div>
                  <div className="text-[10px] text-text-muted mt-1 font-mono uppercase tracking-wider">
                    A glimpse into my world
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
