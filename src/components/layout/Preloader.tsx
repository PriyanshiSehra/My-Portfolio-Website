"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          ease: "power3.inOut",
          onComplete,
        });
      },
    });

    const counter = { val: 0 };
    tl.to(counter, {
      val: 100,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(counter.val)),
    });

    tl.from(
      lettersRef.current,
      {
        y: 80,
        opacity: 0,
        rotateX: -90,
        stagger: 0.05,
        duration: 0.6,
        ease: "back.out(1.7)",
      },
      0.3
    );

    tl.from(
      subtitleRef.current,
      {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
      },
      1.2
    );

    tl.to({}, { duration: 0.4 });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  const name = "PRIYANSHI SEHRA";

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-bg"
      style={{ clipPath: "inset(0 0 0 0)" }}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-accent/10 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-pro/10 blur-[80px]" />
      </div>

      <div className="relative flex flex-col items-center gap-6">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-brand font-bold italic tracking-tight overflow-visible leading-[1.2]">
          {name.split("").map((char, i) => (
            <span
              key={i}
              ref={(el) => {
                if (el) lettersRef.current[i] = el;
              }}
              className="inline-block"
              style={{ perspective: "600px" }}
            >
              {char === " " ? " " : char}
            </span>
          ))}
        </h1>

        <div
          ref={subtitleRef}
          className="text-text-secondary font-mono text-sm tracking-widest uppercase"
        >
          Computer Science Engineer
        </div>

        <div className="w-48 h-[2px] bg-surface-alt mt-4 overflow-hidden rounded-full">
          <div
            ref={progressRef}
            className="h-full bg-accent transition-none rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="font-mono text-xs text-text-muted">{progress}%</div>
      </div>
    </div>
  );
}
