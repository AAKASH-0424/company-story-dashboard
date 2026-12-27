"use client";

import { useEffect, useRef } from "react";

const RADIUS = 205;
const TAU = Math.PI * 2;

export function TopographicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)");
    let width = 1;
    let height = 1;
    let frame = 0;
    let lastPaint = 0;
    let elapsed = 0;
    let ambient = 1;
    let energy = 0;
    let x = 0;
    let y = 0;
    let target: { x: number; y: number } | null = null;

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      if (energy > 0.005) {
        const light = ctx.createRadialGradient(x, y, 0, x, y, RADIUS * 1.6);
        light.addColorStop(0, `rgba(5, 150, 105, ${0.12 * energy})`);
        light.addColorStop(0.48, `rgba(111, 184, 190, ${0.055 * energy})`);
        light.addColorStop(1, "rgba(111, 184, 190, 0)");
        ctx.fillStyle = light;
        ctx.fillRect(x - RADIUS * 1.6, y - RADIUS * 1.6, RADIUS * 3.2, RADIUS * 3.2);
      }

      const primary = new Path2D();
      const secondary = new Path2D();
      const period = Math.max(520, width * 0.95);
      const phase = elapsed * TAU / 36_000;
      const spacing = width < 600 ? 19 : 20;
      const lean = Math.min(width * 0.16, 165);
      const step = width > 1800 ? 24 : 16;

      for (let row = -Math.ceil((lean + 105) / spacing); row * spacing <= height + lean + 105; row++) {
        const level = row * spacing;
        const path = row % 4 === 0 ? primary : secondary;
        for (let px = -step; px <= width + step; px += step) {
          const u = px / period;
          const v = level / 475;
          let py = level + lean * (px / width - 0.5)
            + 52 * Math.sin(TAU * (u * 0.79 + v * 0.24) + 0.24 * ambient * Math.sin(phase))
            + 22 * Math.sin(TAU * (u * 1.47 - v * 0.27) + 0.32 * ambient * Math.sin(elapsed * TAU / 59_000))
            + 8 * Math.sin(TAU * (u * 2.25 + v * 0.15));

          if (energy > 0.005) {
            const dx = (px - x) / RADIUS;
            const dy = (py - y) / RADIUS;
            const distanceSquared = dx * dx + dy * dy;
            if (distanceSquared < 1) {
              const falloff = (1 - distanceSquared) ** 2;
              py += energy * falloff * dy * (66 + 8 * Math.sin(distanceSquared * TAU - phase * 3));
            }
          }

          if (px === -step) path.moveTo(px, py);
          else path.lineTo(px, py);
        }
      }

      ctx.lineJoin = "round";
      ctx.lineWidth = 0.65;
      ctx.strokeStyle = "rgba(15, 76, 73, 0.09)";
      ctx.stroke(secondary);
      ctx.lineWidth = 0.9;
      ctx.strokeStyle = "rgba(5, 112, 90, 0.14)";
      ctx.stroke(primary);

      if (energy > 0.005) {
        const highlight = ctx.createRadialGradient(x, y, 0, x, y, RADIUS);
        highlight.addColorStop(0, `rgba(5, 130, 104, ${0.21 * energy})`);
        highlight.addColorStop(1, "rgba(5, 130, 104, 0)");
        ctx.lineWidth = 0.85;
        ctx.strokeStyle = highlight;
        ctx.stroke(secondary);
        ctx.stroke(primary);
      }
    };

    const resize = () => {
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(5_000_000 / (width * height)));
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      if (!document.hidden) paint();
    };

    const tick = (now: number) => {
      const dense = window.scrollY > height * 0.65;
      const interval = target || energy > 0.005 ? 32 : dense ? 82 : 48;
      if (now - lastPaint >= interval) {
        const dt = Math.min(now - lastPaint, 95);
        lastPaint = now;
        elapsed += dt;
        const ease = 1 - Math.exp(-dt / 85);
        ambient += ((dense ? 0.32 : 1) - ambient) * ease;
        energy += ((target ? (dense ? 0.64 : 1) : 0) - energy) * ease;
        if (target) {
          x += (target.x - x) * ease;
          y += (target.y - y) * ease;
        }
        paint();
      }
      frame = requestAnimationFrame(tick);
    };

    const clearPointer = () => { target = null; };
    const trackPointer = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== "mouse") {
        clearPointer();
        return;
      }
      if (!target && energy < 0.005) {
        x = event.clientX;
        y = event.clientY;
      }
      target = { x: event.clientX, y: event.clientY };
    };

    const updateAnimation = () => {
      cancelAnimationFrame(frame);
      clearPointer();
      energy = 0;
      if (document.hidden) return;
      if (motion.matches) {
        lastPaint = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        elapsed = 0;
        paint();
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    updateAnimation();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", trackPointer, { passive: true });
    window.addEventListener("pointercancel", clearPointer);
    window.addEventListener("blur", clearPointer);
    document.documentElement.addEventListener("pointerleave", clearPointer);
    document.addEventListener("visibilitychange", updateAnimation);
    motion.addEventListener("change", updateAnimation);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", trackPointer);
      window.removeEventListener("pointercancel", clearPointer);
      window.removeEventListener("blur", clearPointer);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
      document.removeEventListener("visibilitychange", updateAnimation);
      motion.removeEventListener("change", updateAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} className="fs-background" aria-hidden="true" />;
}
