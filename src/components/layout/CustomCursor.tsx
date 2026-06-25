"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useWorldTheme } from "@/hooks/useWorldTheme";

export default function CustomCursor() {
  const { accent } = useWorldTheme();
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const isHovering = useRef(false);
  const dotSize = useMotionValue(8);
  const ringSize = useMotionValue(36);

  const springConfig = { damping: 25, stiffness: 300 };
  const dotX = useSpring(cursorX, springConfig);
  const dotY = useSpring(cursorY, springConfig);
  const ringX = useSpring(cursorX, { damping: 20, stiffness: 150 });
  const ringY = useSpring(cursorY, { damping: 20, stiffness: 150 });
  const springDot = useSpring(dotSize, springConfig);
  const springRing = useSpring(ringSize, springConfig);

  useEffect(() => {
    const mql = window.matchMedia("(pointer: fine)");
    const update = () => setHasFinePointer(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const onEnter = () => {
      if (!isHovering.current) {
        isHovering.current = true;
        dotSize.set(12);
        ringSize.set(52);
      }
    };

    const onLeave = () => {
      isHovering.current = false;
      dotSize.set(8);
      ringSize.set(36);
    };

    window.addEventListener("mousemove", onMove);

    const interactives = document.querySelectorAll(
      "a, button, [role='button'], input, textarea, select, [data-cursor-hover]"
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [cursorX, cursorY, dotSize, ringSize]);

  if (!hasFinePointer) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          width: springDot,
          height: springDot,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: accent,
        }}
      />
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full"
        style={{
          x: ringX,
          y: ringY,
          width: springRing,
          height: springRing,
          translateX: "-50%",
          translateY: "-50%",
          border: `1.5px solid ${accent}`,
          opacity: 0.5,
        }}
      />
    </>
  );
}
