"use client";

import { useRef, useEffect } from "react";

/* ──────────────────────────────────────────────────────────
   Shared comet system — identical motion on every page.
   Only the color (rgb) is themed per world.
   Ported from the Professional page's original comet logic.
   ────────────────────────────────────────────────────────── */
interface Comet { x: number; y: number; vx: number; vy: number; len: number; }

interface CometFieldProps {
  rgb?: string;        // "r,g,b"
  headRgb?: string;    // brighter head, defaults to lightened rgb
  maxComets?: number;
  minMs?: number;
  maxMs?: number;
}

export default function CometField({
  rgb = "170,210,255",
  headRgb,
  maxComets = 3,
  minMs = 2500,
  maxMs = 6000,
}: CometFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);
    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const head = headRgb ?? rgb;
    const comets: Comet[] = [];
    let nextComet = performance.now() + 800;

    const spawn = () => {
      const fromTop = Math.random() < 0.55;
      const sp = 6 + Math.random() * 4;
      comets.push({
        x: fromTop ? Math.random() * W : W + 40,
        y: fromTop ? -40 : Math.random() * H * 0.5,
        vx: -(sp * (0.6 + Math.random() * 0.3)),
        vy: sp * (0.5 + Math.random() * 0.35),
        len: 120 + Math.random() * 110,
      });
    };

    let raf = 0;
    const animate = () => {
      ctx.clearRect(0, 0, W, H);

      const now = performance.now();
      if (now > nextComet && comets.length < maxComets) {
        spawn();
        nextComet = now + minMs + Math.random() * (maxMs - minMs);
      }

      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.x += c.vx;
        c.y += c.vy;
        const sp = Math.hypot(c.vx, c.vy);
        const tailX = c.x - (c.vx / sp) * c.len;
        const tailY = c.y - (c.vy / sp) * c.len;
        const grad = ctx.createLinearGradient(c.x, c.y, tailX, tailY);
        grad.addColorStop(0, `rgba(${rgb},0.8)`);
        grad.addColorStop(1, `rgba(${rgb},0)`);
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(c.x, c.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${head},0.9)`;
        ctx.fill();
        if (c.x < -c.len || c.y > H + c.len) comets.splice(i, 1);
      }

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
  }, [rgb, headRgb, maxComets, minMs, maxMs]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
