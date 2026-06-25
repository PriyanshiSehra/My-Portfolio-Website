"use client";

import dynamic from "next/dynamic";
import CometField from "@/components/shared/CometField";

const ParticleField = dynamic(() => import("@/components/three/ParticleField"), {
  ssr: false,
});

export default function LandingBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Layer 1 — galaxy particle field (full page) */}
      <ParticleField />

      {/* Nebula glow — cosmic gas clouds */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[10%] left-[8%] w-[600px] h-[600px] rounded-full bg-accent/[0.06] blur-[150px] animate-pulse-soft" />
        <div className="absolute bottom-[12%] right-[8%] w-[500px] h-[500px] rounded-full bg-pro/[0.07] blur-[130px] animate-pulse-soft" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[55%] left-[45%] w-[420px] h-[420px] rounded-full bg-personal/[0.05] blur-[120px] animate-pulse-soft" style={{ animationDelay: "4s" }} />
        <div className="absolute top-[25%] right-[28%] w-[340px] h-[340px] rounded-full bg-indigo-500/[0.05] blur-[110px] animate-pulse-soft" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-[30%] left-[22%] w-[300px] h-[300px] rounded-full bg-violet-500/[0.04] blur-[100px] animate-pulse-soft" style={{ animationDelay: "5s" }} />
      </div>

      {/* Layer 2 — shared comet system (cool violet-white tint) */}
      <CometField rgb="195,205,255" headRgb="234,242,255" />
    </div>
  );
}
