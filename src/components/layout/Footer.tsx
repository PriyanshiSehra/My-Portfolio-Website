"use client";

import Link from "next/link";
import SocialLinks from "@/components/shared/SocialLinks";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        <Link href="/" className="font-brand text-2xl font-bold italic text-text tracking-tight">
          Priyanshi Sehra
        </Link>

        <SocialLinks compact />

        <div className="flex items-center gap-8 text-sm text-text-muted">
          <Link href="/professional" className="hover:text-text-secondary transition-colors">
            Professional
          </Link>
          <Link href="/personal" className="hover:text-text-secondary transition-colors">
            Personal
          </Link>
          <Link href="/contact" className="hover:text-text-secondary transition-colors">
            Contact
          </Link>
          <Link href="/resume" className="hover:text-text-secondary transition-colors">
            Resume
          </Link>
        </div>

        <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="text-xs text-text-muted">
          © {new Date().getFullYear()} Priyanshi Sehra. Crafted with intention.
        </div>
      </div>
    </footer>
  );
}
