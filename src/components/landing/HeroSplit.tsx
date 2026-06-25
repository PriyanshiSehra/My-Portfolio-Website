"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function HeroSplit() {
  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-10">
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl 2xl:max-w-6xl">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="overflow-visible"
        >
          <span
            style={{ fontSize: "clamp(3rem, min(16.5vw, 21.5vh), 15rem)" }}
            className="block font-brand font-bold italic tracking-[-0.02em] text-gradient-accent leading-[1.05] pb-1"
          >
            Priyanshi
          </span>
          <span
            style={{ fontSize: "clamp(2.6rem, min(13.5vw, 16.5vh), 12.5rem)" }}
            className="block font-display font-extrabold uppercase tracking-[0.05em] text-text leading-[0.95] mt-[-0.05em]"
          >
            Sehra
          </span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent mt-[1.5vh] mb-[1vh]"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-text-secondary text-base sm:text-lg max-w-lg font-light leading-relaxed"
        >
          Engineer. Creator. Explorer.
          <br />
          Building at the intersection of technology &amp; creativity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-[2vh] flex flex-col sm:flex-row flex-wrap justify-center gap-5 sm:gap-8"
        >
          <WorldCard
            href="/professional"
            label="Professional"
            sublabel="Explore my work"
            color="#60a5fa"
            gradient="from-blue-500/10 to-violet-500/10"
          />
          <WorldCard
            href="/personal"
            label="Personal"
            sublabel="Know me"
            color="#f472b6"
            gradient="from-pink-500/10 to-violet-500/10"
          />
        </motion.div>
      </div>
    </section>
  );
}

function WorldCard({
  href,
  label,
  sublabel,
  color,
  gradient,
}: {
  href: string;
  label: string;
  sublabel: string;
  color: string;
  gradient: string;
}) {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 15);
    rotateX.set(-py * 15);
  };

  const resetMouse = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div style={{ perspective: 800 }}>
      <Link href={href}>
        <motion.div
          onMouseMove={handleMouse}
          onMouseLeave={resetMouse}
          style={{ rotateX, rotateY }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`relative w-64 sm:w-72 lg:w-80 2xl:w-[360px] py-5 lg:py-6 px-6 rounded-2xl border border-white/10 bg-gradient-to-br ${gradient} backdrop-blur-sm overflow-hidden group`}
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${color}15, transparent 70%)`,
            }}
          />
          <div className="relative">
            <div
              className="font-script text-5xl lg:text-6xl leading-[1.25] pb-1"
              style={{ color }}
            >
              {label}
            </div>
            <div className="text-sm text-text-secondary font-light mt-1">{sublabel}</div>
            <div
              className="mt-4 text-[10px] font-mono uppercase tracking-[0.2em] opacity-50 group-hover:opacity-100 transition-opacity"
              style={{ color }}
            >
              Enter →
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
