"use client";

import { useRef, useEffect, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import CometField from "@/components/shared/CometField";

/* ──────────────────────────────────────────────────────────
   Personal background — dreamy, cosmic, expressive & ALIVE.
   Layered for depth, motion slow but ever-present:
     · deep purple base gradient
     · vibrant flowing nebula clouds + aurora ribbons
     · dense twinkling stars (with glow) + drifting dust + constellations
     · soft bokeh orbs with breathing glow
     · subtle orbit rings + ambient glow sphere
     · floating line-art icons of her passions:
       music (clef + notes + headphones), reading (book),
       dance (ballerina), art (paintbrush)
     · gentle mouse parallax across layers for a living feel
   ────────────────────────────────────────────────────────── */

interface Star {
  x: number;
  y: number;
  r: number;
  baseA: number;
  phase: number;
  twSpeed: number;
  dx: number;
  dy: number;
  color: string;
  glow: boolean;
}

interface Constellation {
  dx: number;
  dy: number;
  nodes: { x: number; y: number; r: number }[];
}

const STAR_COLORS = [
  "255,255,255",
  "255,255,255",
  "255,121,185", // #FF79B9
  "255,77,219", // #FF4DDB
  "180,124,255", // #B47CFF
  "125,107,255", // #7D6BFF
];

function StarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let W = 0;
    let H = 0;
    let stars: Star[] = [];
    let dust: Star[] = [];
    let constellations: Constellation[] = [];

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const pickColor = () => STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];

    const build = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = W * H;
      const isMobile = W < 768;
      const starCount = Math.min(isMobile ? 170 : 340, Math.round(area / 5800));
      const dustCount = Math.min(isMobile ? 160 : 340, Math.round(area / 5200));

      stars = Array.from({ length: starCount }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: rand(0.5, 1.9),
        baseA: rand(0.3, 0.95),
        phase: Math.random() * Math.PI * 2,
        twSpeed: rand(0.8, 2.4),
        dx: rand(-0.14, 0.14),
        dy: rand(-0.2, -0.05),
        color: pickColor(),
        glow: i % 11 === 0, // ~9% are bright glowing stars
      }));

      dust = Array.from({ length: dustCount }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: rand(0.3, 0.9),
        baseA: rand(0.06, 0.22),
        phase: Math.random() * Math.PI * 2,
        twSpeed: rand(0.3, 1.1),
        dx: rand(-0.1, 0.1),
        dy: rand(-0.13, 0.02),
        color: pickColor(),
        glow: false,
      }));

      const cCount = isMobile ? 4 : 7;
      constellations = Array.from({ length: cCount }, () => {
        const cx = rand(W * 0.05, W * 0.95);
        const cy = rand(H * 0.05, H * 0.9);
        const n = Math.floor(rand(3, 7));
        const spread = rand(80, 180);
        const nodes = Array.from({ length: n }, () => ({
          x: cx + rand(-spread, spread),
          y: cy + rand(-spread, spread),
          r: rand(0.9, 1.8),
        }));
        return { dx: rand(-0.025, 0.025), dy: rand(-0.03, 0.008), nodes };
      });
    };

    build();

    const wrap = (s: { x: number; y: number }) => {
      if (s.x < -5) s.x = W + 5;
      if (s.x > W + 5) s.x = -5;
      if (s.y < -5) s.y = H + 5;
      if (s.y > H + 5) s.y = -5;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);

      for (const d of dust) {
        d.x += d.dx;
        d.y += d.dy;
        wrap(d);
        const a = d.baseA * (0.6 + 0.4 * Math.sin(t * d.twSpeed + d.phase));
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.color},${a})`;
        ctx.fill();
      }

      // constellations — faint lines + soft nodes
      for (const c of constellations) {
        for (const node of c.nodes) {
          node.x += c.dx;
          node.y += c.dy;
          if (node.y < -200) node.y += H + 400;
        }
        ctx.beginPath();
        for (let i = 0; i < c.nodes.length; i++) {
          const n = c.nodes[i];
          i === 0 ? ctx.moveTo(n.x, n.y) : ctx.lineTo(n.x, n.y);
        }
        ctx.strokeStyle = "rgba(196,150,255,0.13)";
        ctx.lineWidth = 1;
        ctx.stroke();
        for (const n of c.nodes) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,121,185,0.55)";
          ctx.fill();
        }
      }

      // stars (twinkle) — glowing ones get a halo
      for (const s of stars) {
        s.x += s.dx;
        s.y += s.dy;
        wrap(s);
        const a = s.baseA * (0.55 + 0.45 * Math.sin(t * s.twSpeed + s.phase));
        if (s.glow) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = `rgba(${s.color},${a})`;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color},${a})`;
        ctx.fill();
        if (s.glow) ctx.shadowBlur = 0;
      }
    };

    if (reduced) {
      draw(0);
      const onResize = () => {
        build();
        draw(0);
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    let raf = 0;
    const start = performance.now();
    const loop = () => {
      draw((performance.now() - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onResize = () => build();
    window.addEventListener("resize", onResize);
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

/* ── Floating line-art passion icon ─────────────────────────── */
function Icon({
  className,
  color,
  size,
  drift,
  rot,
  duration,
  delay,
  opacity = 0.3,
  children,
}: {
  className: string;
  color: string;
  size: number;
  drift: number;
  rot: number;
  duration: number;
  delay: number;
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      style={{
        width: size,
        height: size,
        color,
        filter: `drop-shadow(0 0 7px ${color}aa)`,
      }}
      animate={{
        y: [0, -drift, 0],
        rotate: [0, rot, 0],
        opacity: [opacity * 0.6, opacity, opacity * 0.6],
      }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

const svgProps = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "w-full h-full",
};

const TrebleClef = () => (
  <svg {...svgProps} viewBox="0 0 40 96">
    <path d="M22 6c-7 6-8 16-2 23 7 8 7 20-1 26-7 5-9 16-1 21 6 4 12-1 11-7-1-5-7-6-9-2" />
    <path d="M20 29l4 38c1 9-7 13-12 8" />
  </svg>
);

const BeamedNotes = () => (
  <svg {...svgProps} viewBox="0 0 56 56">
    <path d="M16 12v30" />
    <path d="M40 6v30" />
    <path d="M16 12l24-6" strokeWidth={4} />
    <ellipse cx="11" cy="43" rx="6.5" ry="5" fill="currentColor" stroke="none" />
    <ellipse cx="35" cy="37" rx="6.5" ry="5" fill="currentColor" stroke="none" />
  </svg>
);

const Headphones = () => (
  <svg {...svgProps} viewBox="0 0 64 56">
    <path d="M12 38v-4a20 20 0 0 1 40 0v4" />
    <rect x="6" y="34" width="12" height="18" rx="5" />
    <rect x="46" y="34" width="12" height="18" rx="5" />
  </svg>
);

const Book = () => (
  <svg {...svgProps} viewBox="0 0 80 60">
    <path d="M40 16C30 8 16 8 6 13v38c10-5 24-5 34 3 10-8 24-8 34-3V13c-10-5-24-5-34 3Z" />
    <path d="M40 16v38" />
    <path d="M14 22h16M14 30h16M50 22h16M50 30h16" strokeWidth={1.4} />
  </svg>
);

const Mic = () => (
  <svg {...svgProps} viewBox="0 0 48 64">
    <rect x="16" y="6" width="16" height="30" rx="8" />
    <path d="M9 28a15 15 0 0 0 30 0" />
    <path d="M24 43v13" />
    <path d="M14 60h20" />
  </svg>
);

const Guitar = () => (
  <svg {...svgProps} viewBox="0 0 44 64">
    <path d="M22 26c8 0 9 6 7 10-2 4-1 5 0 8 2 5 4 7 4 12 0 6-5 9-11 9s-11-3-11-9c0-5 2-7 4-12 1-3 2-4 0-8-2-4-1-10 7-10Z" />
    <circle cx="22" cy="53" r="3.2" fill="currentColor" stroke="none" />
    <path d="M22 26V6" />
    <path d="M16 12h12M16 17h12" strokeWidth={1.3} />
    <rect x="17" y="2" width="10" height="6" rx="2" />
  </svg>
);

export default function PersonalBackground() {
  // Mouse parallax — layers shift at different depths for a living feel.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 22, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 40, damping: 22, mass: 0.6 });

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    )
      return;
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const nebX = useTransform(sx, (v) => v * -26);
  const nebY = useTransform(sy, (v) => v * -26);
  const iconX = useTransform(sx, (v) => v * -52);
  const iconY = useTransform(sy, (v) => v * -52);
  const ringX = useTransform(sx, (v) => v * -16);
  const ringY = useTransform(sy, (v) => v * -16);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{
        background:
          "radial-gradient(125% 95% at 72% 30%, #1d1030 0%, #150c24 42%, #0b0b14 100%)",
      }}
    >
      {/* ── Vibrant flowing nebula clouds + aurora ribbons ───── */}
      <motion.div className="absolute inset-0" style={{ x: nebX, y: nebY }}>
        <motion.div
          className="absolute top-[6%] left-[34%] w-[55vw] h-[55vw] rounded-full blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(255,77,219,0.30), transparent 62%)" }}
          animate={{ x: [0, 50, 0], y: [0, 40, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-8%] left-[28%] w-[60vw] h-[50vw] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(255,121,185,0.26), transparent 62%)" }}
          animate={{ x: [0, 40, 0], y: [0, -34, 0], scale: [1, 1.16, 1] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        />
        <motion.div
          className="absolute top-[24%] right-[-10%] w-[48vw] h-[48vw] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(125,107,255,0.24), transparent 64%)" }}
          animate={{ x: [0, -44, 0], y: [0, 30, 0], scale: [1.08, 1, 1.08] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
        <motion.div
          className="absolute top-[-6%] left-[-8%] w-[42vw] h-[42vw] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(180,124,255,0.18), transparent 64%)" }}
          animate={{ x: [0, 30, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 34, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        {/* aurora ribbons — elongated flowing filaments */}
        <motion.div
          className="absolute top-[34%] left-[20%] w-[70vw] h-[20vw] blur-[80px]"
          style={{
            background: "radial-gradient(closest-side, rgba(255,77,219,0.20), transparent 75%)",
            borderRadius: "50%",
          }}
          animate={{ rotate: [-18, -8, -18], x: [0, 30, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[16%] right-[6%] w-[55vw] h-[16vw] blur-[80px]"
          style={{
            background: "radial-gradient(closest-side, rgba(180,124,255,0.18), transparent 75%)",
            borderRadius: "50%",
          }}
          animate={{ rotate: [24, 14, 24], x: [0, -28, 0], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 32, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      </motion.div>

      {/* ── Stars, dust & constellations ─────────────────────── */}
      <StarCanvas />

      {/* ── Shooting comets (warm pink-violet tint) ──────────── */}
      <CometField rgb="255,150,205" headRgb="255,228,242" maxComets={4} minMs={1800} maxMs={4500} />

      {/* ── Ambient glow sphere + orbit rings (right side) ───── */}
      <motion.div
        className="absolute top-1/2 right-[6%] -translate-y-1/2 hidden md:block"
        style={{ x: ringX, y: ringY }}
      >
        <div className="relative w-[34vw] h-[34vw] max-w-[560px] max-h-[560px]">
          <motion.div
            className="absolute inset-[12%] rounded-full"
            style={{
              background:
                "radial-gradient(circle at 38% 32%, rgba(66,30,88,0.5), rgba(18,11,31,0.3) 60%, transparent 75%)",
              boxShadow: "0 0 130px 24px rgba(180,124,255,0.10)",
            }}
            animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.03, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute inset-[4%] rounded-full border border-personal/[0.12]"
            animate={{ rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute top-1/4 right-0 translate-x-1/2 w-1.5 h-1.5 rounded-full bg-personal/50" />
          </motion.div>
          <motion.div
            className="absolute inset-[-6%] rounded-full border border-accent/[0.08]"
            animate={{ rotate: -360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute bottom-[20%] left-0 -translate-x-1/2 w-1 h-1 rounded-full bg-[#7D6BFF]/50" />
          </motion.div>
        </div>
      </motion.div>

      {/* ── Soft bokeh orbs with breathing glow ──────────────── */}
      {[
        { c: "rgba(255,121,185,0.22)", s: 90, t: "18%", l: "22%", d: 7, delay: 0 },
        { c: "rgba(180,124,255,0.20)", s: 130, t: "62%", l: "12%", d: 9, delay: 2 },
        { c: "rgba(125,107,255,0.18)", s: 70, t: "30%", l: "76%", d: 8, delay: 1 },
        { c: "rgba(255,77,219,0.16)", s: 110, t: "78%", l: "60%", d: 10, delay: 3 },
        { c: "rgba(255,121,185,0.14)", s: 60, t: "50%", l: "46%", d: 6, delay: 1.5 },
      ].map((o, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-[6px]"
          style={{
            width: o.s,
            height: o.s,
            top: o.t,
            left: o.l,
            background: `radial-gradient(circle, ${o.c}, transparent 70%)`,
          }}
          animate={{ opacity: [0.4, 0.95, 0.4], scale: [1, 1.2, 1] }}
          transition={{ duration: o.d, repeat: Infinity, ease: "easeInOut", delay: o.delay }}
        />
      ))}

      {/* ── Floating line-art passion icons (parallax layer) ─── */}
      <motion.div className="absolute inset-0" style={{ x: iconX, y: iconY }}>
        <Icon className="top-[58%] left-[36%]" color="#FF79B9" size={64} drift={16} rot={6} duration={13} delay={0} opacity={0.34}>
          <TrebleClef />
        </Icon>
        <Icon className="top-[16%] left-[20%]" color="#FF4DDB" size={34} drift={14} rot={10} duration={11} delay={1} opacity={0.32}>
          <BeamedNotes />
        </Icon>
        <Icon className="top-[42%] left-[32%]" color="#B47CFF" size={30} drift={18} rot={-8} duration={12} delay={3} opacity={0.3}>
          <BeamedNotes />
        </Icon>
        <Icon className="top-[12%] left-[52%]" color="#FF79B9" size={30} drift={12} rot={8} duration={14} delay={2} opacity={0.28}>
          <BeamedNotes />
        </Icon>
        <Icon className="bottom-[8%] left-[30%]" color="#FF79B9" size={70} drift={12} rot={4} duration={15} delay={1.5} opacity={0.28}>
          <Book />
        </Icon>
        <Icon className="bottom-[7%] left-[52%]" color="#B47CFF" size={62} drift={14} rot={-4} duration={13} delay={0.5} opacity={0.28}>
          <Headphones />
        </Icon>
        <Icon className="bottom-[6%] right-[20%]" color="#FF4DDB" size={38} drift={16} rot={6} duration={12} delay={2.5} opacity={0.3}>
          <Mic />
        </Icon>
        <Icon className="bottom-[16%] right-[7%] hidden md:block" color="#FF79B9" size={48} drift={18} rot={3} duration={14} delay={3.5} opacity={0.3}>
          <Guitar />
        </Icon>
      </motion.div>

      {/* gentle vignette to settle the edges */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 120% at 50% 50%, transparent 52%, rgba(11,11,20,0.6) 100%)" }}
      />
    </div>
  );
}
