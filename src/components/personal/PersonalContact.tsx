"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SocialLinks from "@/components/shared/SocialLinks";

export default function PersonalContact() {
  return (
    <section className="py-24 lg:py-28 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="max-w-xl mx-auto"
      >
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted mb-3">
          05 / Connect
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gradient-personal mb-4">
          Let&apos;s stay in touch
        </h2>
        <p className="text-text-secondary mb-9 max-w-md mx-auto font-light leading-relaxed">
          Whether it&apos;s music, books, a new project idea, or just a good
          conversation that wanders off-script — my inbox is always open.
        </p>

        <div className="flex justify-center mb-9">
          <SocialLinks />
        </div>

        <Link
          href="/contact"
          className="inline-block px-8 py-3 bg-personal text-bg font-display font-semibold rounded-full hover:opacity-90 transition-opacity"
        >
          Say Hello
        </Link>
      </motion.div>
    </section>
  );
}
