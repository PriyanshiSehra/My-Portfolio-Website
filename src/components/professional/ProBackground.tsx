"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import CometField from "@/components/shared/CometField";

/* ──────────────────────────────────────────────────────────
   DENSITY — tune live.
   ────────────────────────────────────────────────────────── */
const NODE_COUNT = 130;
const MOTE_COUNT = 150;
const MAX_DIST = 160;

interface Node { x: number; y: number; vx: number; vy: number; r: number; }
interface Mote { x: number; y: number; vx: number; vy: number; r: number; a: number; }

function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offsetRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const nodeCount = Math.round(NODE_COUNT * (isMobile ? 0.55 : 1));
    const moteCount = Math.round(MOTE_COUNT * (isMobile ? 0.5 : 1));

    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const nodes: Node[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
    }));

    const motes: Mote[] = Array.from({ length: moteCount }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      r: Math.random() * 1 + 0.3,
      a: Math.random() * 0.25 + 0.05,
    }));

    const cell = MAX_DIST;

    const drawStatic = () => {
      ctx.clearRect(0, 0, W, H);
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(185,215,255,0.6)";
        ctx.fill();
      }
    };

    if (reduced) {
      drawStatic();
      return () => window.removeEventListener("resize", resize);
    }

    let raf = 0;

    const animate = () => {
      ctx.clearRect(0, 0, W, H);

      // smooth parallax follow
      const o = offsetRef.current;
      o.x += (o.tx - o.x) * 0.06;
      o.y += (o.ty - o.y) * 0.06;

      // ---- Motes (move more for depth) ----
      ctx.save();
      ctx.translate(o.x * 1.6, o.y * 1.6);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.x < 0) m.x = W;
        if (m.x > W) m.x = 0;
        if (m.y < 0) m.y = H;
        if (m.y > H) m.y = 0;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(120,180,250,${m.a})`;
        ctx.fill();
      }
      ctx.restore();

      // ---- Network nodes + links (spatial grid) ----
      ctx.save();
      ctx.translate(o.x * 0.6, o.y * 0.6);

      const grid = new Map<string, number[]>();
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        n.x = Math.max(0, Math.min(W, n.x));
        n.y = Math.max(0, Math.min(H, n.y));
        const key = `${Math.floor(n.x / cell)},${Math.floor(n.y / cell)}`;
        const arr = grid.get(key);
        if (arr) arr.push(i);
        else grid.set(key, [i]);
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const cx = Math.floor(n.x / cell);
        const cy = Math.floor(n.y / cell);
        for (let gx = cx - 1; gx <= cx + 1; gx++) {
          for (let gy = cy - 1; gy <= cy + 1; gy++) {
            const arr = grid.get(`${gx},${gy}`);
            if (!arr) continue;
            for (const j of arr) {
              if (j <= i) continue;
              const dx = n.x - nodes[j].x;
              const dy = n.y - nodes[j].y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < MAX_DIST) {
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(nodes[j].x, nodes[j].y);
                ctx.strokeStyle = `rgba(125,185,255,${(1 - dist / MAX_DIST) * 0.4})`;
                ctx.lineWidth = 0.9;
                ctx.stroke();
              }
            }
          }
        }
      }

      for (const n of nodes) {
        // soft halo glow
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(125,185,255,0.12)";
        ctx.fill();
        // bright core
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(185,215,255,0.7)";
        ctx.fill();
      }
      ctx.restore();

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(animate);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => {
      offsetRef.current.tx = (e.clientX / window.innerWidth - 0.5) * 24;
      offsetRef.current.ty = (e.clientY / window.innerHeight - 0.5) * 24;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

const codeFragments = [
  "const solve = (n) => {",
  "if (n <= 1) return n;",
  "import torch.nn as nn",
  "model.fit(X_train)",
  "O(n log n)",
  "dp[i] = max(dp[i-1])",
  "async function fetch()",
  "class Solution {",
];

export default function ProBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Layer 1 — network + motes */}
      <NetworkCanvas />

      {/* Layer 2 — shared comet system (cool blue-white tint) */}
      <CometField rgb="170,210,255" headRgb="210,230,255" />

      {/* Ambient glow */}
      <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-pro/[0.03] blur-[180px] animate-pulse-soft" />
      <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full bg-accent/[0.025] blur-[150px] animate-pulse-soft" style={{ animationDelay: "2s" }} />
      <div className="absolute top-[50%] left-[40%] w-[300px] h-[300px] rounded-full bg-pro/[0.02] blur-[120px] animate-pulse-soft" style={{ animationDelay: "4s" }} />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(96,165,250,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.3) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* HUD wireframe accents */}
      <svg className="absolute top-[18%] right-[12%] w-32 h-32 opacity-[0.06]" viewBox="0 0 100 100">
        <motion.polygon
          points="50,5 90,28 90,72 50,95 10,72 10,28"
          fill="none" stroke="#60a5fa" strokeWidth="0.6"
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "50px 50px" }}
        />
      </svg>
      <svg className="absolute bottom-[22%] left-[10%] w-28 h-28 opacity-[0.06]" viewBox="0 0 100 100">
        <motion.circle
          cx="50" cy="50" r="46" fill="none" stroke="#a78bfa" strokeWidth="0.6" strokeDasharray="4 6"
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "50px 50px" }}
        />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#60a5fa" strokeWidth="0.4" />
      </svg>

      {/* Data-stream tick columns */}
      {[20, 80].map((left, ci) => (
        <div key={ci} className="absolute top-0 h-full flex flex-col gap-3 opacity-[0.05]" style={{ left: `${left}%` }}>
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="w-3 h-px bg-pro"
              animate={{ opacity: [0.2, 0.8, 0.2] }}
              transition={{ duration: 2, repeat: Infinity, delay: (i % 6) * 0.3 + ci }}
            />
          ))}
        </div>
      ))}

      {/* Floating code fragments */}
      {codeFragments.map((code, i) => (
        <motion.div
          key={i}
          className="absolute font-mono text-[10px] text-pro/[0.06] whitespace-nowrap select-none"
          style={{ top: `${8 + (i * 11) % 85}%`, left: `${3 + (i * 13.7) % 90}%` }}
          animate={{ y: [0, -15, 0], opacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 8 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
        >
          {code}
        </motion.div>
      ))}

      {/* Corner brackets */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-pro/10" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r border-t border-pro/10" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-pro/10" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-pro/10" />
    </div>
  );
}
