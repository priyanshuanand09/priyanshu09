import { useEffect } from "react";

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isCoarsePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="interactive"]';

export function TouchRipple() {
  useEffect(() => {
    if (!isCoarsePointer() || prefersReducedMotion()) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      const target = (e.target as Element | null)?.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;

      // Global soft ripple at tap point
      const ripple = document.createElement("span");
      ripple.className = "lov-tap-ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 650);

      if (target) {
        target.classList.add("lov-press");
        const release = () => {
          target.classList.remove("lov-press");
          window.removeEventListener("pointerup", release);
          window.removeEventListener("pointercancel", release);
        };
        window.addEventListener("pointerup", release, { once: true });
        window.addEventListener("pointercancel", release, { once: true });
      }
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}

export default TouchRipple;