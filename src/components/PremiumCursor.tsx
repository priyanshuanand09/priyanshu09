import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="interactive"], .group\\/card, .timeline-milestone';

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isLowPerfDevice() {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { deviceMemory?: number; hardwareConcurrency?: number };
  if ((nav.deviceMemory ?? 8) < 4) return true;
  if ((nav.hardwareConcurrency ?? 8) < 4) return true;
  return false;
}

function hasFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function PremiumCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const hovering = useRef(false);
  const visible = useRef(false);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion() || isLowPerfDevice()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const r = ringRef.current;
    if (!dot || !r) return;

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!visible.current) {
        visible.current = true;
        dot.style.opacity = "1";
        r.style.opacity = "1";
      }
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    };
    const onLeave = () => {
      visible.current = false;
      dot.style.opacity = "0";
      r.style.opacity = "0";
    };
    const onDown = () => {
      r.style.transform += " scale(0.85)";
    };

    const updateHover = (el: Element | null) => {
      const isInteractive = !!el?.closest(INTERACTIVE_SELECTOR);
      if (isInteractive !== hovering.current) {
        hovering.current = isInteractive;
        r.dataset.hover = isInteractive ? "true" : "false";
      }
    };
    const onOver = (e: PointerEvent) => updateHover(e.target as Element);

    const tick = () => {
      ring.current.x += (target.current.x - ring.current.x) * 0.18;
      ring.current.y += (target.current.y - ring.current.y) * 0.18;
      r.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%) scale(${hovering.current ? 1.8 : 1})`;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.documentElement.classList.add("has-premium-cursor");

    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-premium-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 34,
          height: 34,
          borderRadius: "9999px",
          border: "1.5px solid color-mix(in oklab, var(--primary) 70%, transparent)",
          pointerEvents: "none",
          zIndex: 9998,
          opacity: 0,
          transition: "opacity 200ms ease, border-color 200ms ease, background-color 200ms ease",
          mixBlendMode: "multiply",
          willChange: "transform",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: "9999px",
          background: "var(--primary)",
          boxShadow: "0 0 12px color-mix(in oklab, var(--primary) 60%, transparent)",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0,
          transition: "opacity 200ms ease",
          willChange: "transform",
        }}
      />
    </>
  );
}

export default PremiumCursor;