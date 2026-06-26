"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/shared/ContactForm";
import SocialLinks from "@/components/shared/SocialLinks";

export default function ContactClient() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3"
          >
            Get in Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gradient-accent mb-6"
          >
            Let&apos;s Connect
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-text-secondary text-lg leading-relaxed mb-8"
          >
            Whether you have an opportunity, a project idea, or just want to
            say hello — I&apos;d love to hear from you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <SocialLinks />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 p-5 rounded-xl bg-surface border border-white/5"
          >
            <div className="font-mono text-xs text-text-muted uppercase tracking-wider mb-3">
              Quick Contact
            </div>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:priyanshisehra407@gmail.com"
                className="text-sm text-text hover:text-accent transition-colors"
              >
                priyanshisehra407@gmail.com
              </a>
              <a
                href="tel:+918572877275"
                className="text-sm text-text hover:text-accent transition-colors"
              >
                +91 85728 77275
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </div>
  );
}
