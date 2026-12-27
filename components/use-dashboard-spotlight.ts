"use client";

import { useEffect, useRef } from "react";

export function useDashboardSpotlight() {
  const dashboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dashboard = dashboardRef.current;
    if (!dashboard) return;

    const motion = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame: number | null = null;
    let currentCard: HTMLElement | null = null;
    let pointer: { x: number; y: number; card: HTMLElement | null } | null = null;

    const clearSpotlight = () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      pointer = null;
      currentCard?.removeAttribute("data-spotlight");
      currentCard = null;
    };

    const moveSpotlight = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const card = event.target instanceof Element
        ? event.target.closest<HTMLElement>(".fs-card-hover, .fs-card-spotlight")
        : null;
      pointer = { x: event.clientX, y: event.clientY, card };
      if (frame !== null) return;

      // Read geometry before writing styles and update at most once per frame.
      frame = window.requestAnimationFrame(() => {
        frame = null;
        if (!pointer) return;

        const { x, y, card: nextCard } = pointer;
        const bounds = nextCard?.getBoundingClientRect();
        if (currentCard !== nextCard) {
          currentCard?.removeAttribute("data-spotlight");
          currentCard = nextCard;
        }
        if (nextCard && bounds) {
          nextCard.style.setProperty("--spotlight-x", `${x - bounds.left}px`);
          nextCard.style.setProperty("--spotlight-y", `${y - bounds.top}px`);
          nextCard.dataset.spotlight = "true";
        }
      });
    };

    function clearForTouch(event: PointerEvent) {
      if (event.pointerType !== "mouse") clearSpotlight();
    }

    dashboard.addEventListener("pointermove", moveSpotlight, { passive: true });
    dashboard.addEventListener("pointerleave", clearSpotlight);
    dashboard.addEventListener("pointercancel", clearSpotlight);
    dashboard.addEventListener("pointerdown", clearForTouch, { passive: true });
    motion.addEventListener("change", clearSpotlight);
    window.addEventListener("blur", clearSpotlight);

    return () => {
      dashboard.removeEventListener("pointermove", moveSpotlight);
      dashboard.removeEventListener("pointerleave", clearSpotlight);
      dashboard.removeEventListener("pointercancel", clearSpotlight);
      dashboard.removeEventListener("pointerdown", clearForTouch);
      motion.removeEventListener("change", clearSpotlight);
      window.removeEventListener("blur", clearSpotlight);
      clearSpotlight();
    };
  }, []);

  return dashboardRef;
}
