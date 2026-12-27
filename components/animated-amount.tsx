"use client";

import { useEffect, useRef } from "react";
import { formatCr } from "../lib/company-story";

export function AnimatedAmount({ value, animate }: { value?: number | null; animate: boolean }) {
  const visible = useRef<HTMLSpanElement>(null);
  const formatted = formatCr(value);

  useEffect(() => {
    const target = visible.current;
    if (!target) return;
    target.textContent = formatted;
    if (!animate || value == null || !Number.isFinite(value) || value === 0) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches) return;

    const start = performance.now();
    let frame = 0;
    const finish = () => {
      cancelAnimationFrame(frame);
      target.textContent = formatted;
    };
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 280);
      target.textContent = formatCr(value * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    motion.addEventListener("change", finish);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", finish);
    };
  }, [animate, formatted, value]);

  return <span className="inline-grid max-w-full">
    <span className="invisible col-start-1 row-start-1" aria-hidden="true">{formatted}</span>
    <span className="sr-only">{formatted}</span>
    <span ref={visible} className="col-start-1 row-start-1" aria-hidden="true">{formatted}</span>
  </span>;
}
