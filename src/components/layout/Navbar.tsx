"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useWorldTheme } from "@/hooks/useWorldTheme";
import { cn } from "@/lib/utils";

const proLinks = [
  { href: "/professional", label: "About" },
  { href: "/professional/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
  { href: "/resume", label: "Resume" },
];

const personalLinks = [
  { href: "/personal", label: "About Me" },
  { href: "/personal/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { world, accent } = useWorldTheme();

  if (pathname === "/") return null;

  const links =
    world === "professional"
      ? proLinks
      : world === "personal"
        ? personalLinks
        : proLinks;

  const otherWorld =
    world === "professional" ? "/personal" : "/professional";
  const otherLabel =
    world === "professional" ? "Personal" : "Professional";

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-[100] backdrop-blur-xl border-b"
        style={{
          background: `linear-gradient(180deg, ${accent}1f, ${accent}0a), linear-gradient(rgba(10,10,15,0.55), rgba(10,10,15,0.55))`,
          borderColor: `${accent}2e`,
          boxShadow: `0 6px 30px -16px ${accent}66`,
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-brand font-bold italic text-xl tracking-tight">
            PS
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-200",
                  pathname === link.href
                    ? "text-text"
                    : "text-text-secondary hover:text-text"
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="h-[2px] mt-1 rounded-full"
                    style={{ backgroundColor: accent }}
                  />
                )}
              </Link>
            ))}

            <Link
              href={otherWorld}
              className="ml-4 px-4 py-1.5 text-xs font-mono uppercase tracking-wider rounded-full border transition-all duration-300 hover:scale-105"
              style={{ borderColor: accent, color: accent }}
            >
              {otherLabel} →
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[2px] bg-text"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-[2px] bg-text"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[2px] bg-text"
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-16 z-[99] backdrop-blur-xl md:hidden"
            style={{
              background: `linear-gradient(180deg, ${accent}1a, transparent 40%), linear-gradient(rgba(10,10,15,0.94), rgba(10,10,15,0.94))`,
            }}
          >
            <div className="flex flex-col items-center justify-center gap-8 pt-20">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-display font-semibold"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={otherWorld}
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-6 py-2 text-sm font-mono uppercase tracking-wider rounded-full border"
                style={{ borderColor: accent, color: accent }}
              >
                Switch to {otherLabel}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
