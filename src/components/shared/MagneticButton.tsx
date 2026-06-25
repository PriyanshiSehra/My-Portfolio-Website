"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  as?: "button" | "a";
  href?: string;
  target?: string;
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  as = "button",
  href,
  target,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.3);
    y.set((e.clientY - centerY) * 0.3);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const Component = motion[as] as typeof motion.button;

  const props = {
    ref: ref as React.RefObject<HTMLButtonElement>,
    className,
    onMouseMove: handleMouse,
    onMouseLeave: reset,
    onClick,
    style: { x: springX, y: springY },
    whileTap: { scale: 0.95 },
    ...(as === "a" ? { href, target, rel: target === "_blank" ? "noopener noreferrer" : undefined } : {}),
  };

  return <Component {...props}>{children}</Component>;
}
