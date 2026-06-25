"use client";

import { usePathname } from "next/navigation";

export type World = "landing" | "professional" | "personal";

interface WorldTheme {
  world: World;
  accent: string;
  accentDim: string;
  gradientClass: string;
  glowClass: string;
}

const themes: Record<World, WorldTheme> = {
  landing: {
    world: "landing",
    accent: "#a78bfa",
    accentDim: "#a78bfa33",
    gradientClass: "text-gradient-accent",
    glowClass: "",
  },
  professional: {
    world: "professional",
    accent: "#60a5fa",
    accentDim: "#60a5fa33",
    gradientClass: "text-gradient-pro",
    glowClass: "glow-pro",
  },
  personal: {
    world: "personal",
    accent: "#f472b6",
    accentDim: "#f472b633",
    gradientClass: "text-gradient-personal",
    glowClass: "glow-personal",
  },
};

export function useWorldTheme(): WorldTheme {
  const pathname = usePathname();
  if (pathname.startsWith("/professional")) return themes.professional;
  if (pathname.startsWith("/personal")) return themes.personal;
  return themes.landing;
}
