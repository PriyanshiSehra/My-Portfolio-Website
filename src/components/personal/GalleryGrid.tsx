"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";

/*
  TO ADD A PHOTO:
  1. Drop the image file into  public/images/gallery/  (e.g. campus.jpg)
  2. Set its `src` below to the path WITHOUT "public", e.g. "/images/gallery/campus.jpg"
  Leave `src` as "" to keep the placeholder. Images fill the card at full quality.
*/
const placeholderItems = [
  { id: 1, label: "", accent: "#f472b6", span: "col-span-2 row-span-2", src: "/images/gallery/WhatsApp Image 2026-06-25 at 3.12.46 AM.jpeg" },
  { id: 2, label: "", accent: "#f9a8d4", span: "", src: "/images/gallery/WhatsApp Image 2026-06-25 at 2.35.39 AM (1).jpeg" },
  { id: 3, label: "", accent: "#a78bfa", span: "", src: "/images/gallery/WhatsApp Image 2026-06-25 at 2.35.37 AM.jpeg" },
  { id: 4, label: "", accent: "#6ee7b7", span: "col-span-2", src: "/images/gallery/WhatsApp Image 2026-06-25 at 4.09.53 AM (1).jpeg" },
  { id: 5, label: "", accent: "#fbbf24", span: "", src: "/images/gallery/WhatsApp Image 2026-06-25 at 4.17.13 AM.jpeg" },
  { id: 6, label: "", accent: "#818cf8", span: "", src: "/images/gallery/WhatsApp Image 2026-06-25 at 3.12.45 AM.jpeg" },
  { id: 7, label: "", accent: "#fb7185", span: "", src: "/images/gallery/WhatsApp Image 2026-06-25 at 4.21.27 AM.jpeg" },
  { id: 8, label: "", accent: "#60a5fa", span: "", src: "/images/gallery/WhatsApp Image 2026-06-25 at 3.41.30 AM.jpeg" },
];

export default function GalleryGrid() {
  return (
    <section className="py-24 lg:py-32 px-6 max-w-6xl 2xl:max-w-7xl mx-auto">
      <SectionHeading
        label="02 / Gallery"
        title="Moments & Memories"
        gradientClass="text-gradient-personal"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px]">
        {placeholderItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className={`group relative rounded-xl bg-surface-alt border border-white/8 overflow-hidden shadow-lg shadow-black/30 transition-colors duration-300 hover:border-white/20 ${item.span}`}
          >
            {item.src ? (
              /* Real photo — fills the card crisply at full opacity */
              <Image
                src={item.src}
                alt={item.label}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              /* Solid placeholder surface — shown until a photo is added */
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.4}
                  className="w-7 h-7 transition-transform duration-300 group-hover:scale-110"
                  style={{ color: item.accent }}
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
                <div className="text-xs font-display font-semibold text-text-secondary">
                  {item.label}
                </div>
              </div>
            )}

            {/* accent corner + caption reveal on hover */}
            <div
              className="absolute top-0 left-0 h-0.5 w-10 rounded-full opacity-70"
              style={{ backgroundColor: item.accent }}
            />
            <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/70 to-transparent">
              <span className="text-[11px] font-mono uppercase tracking-wider text-text/90">
                {item.label}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
