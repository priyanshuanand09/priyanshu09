import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor], [data-cursor-label]';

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
  const labelRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const hovering = useRef<null | string>(null); // current cursor mode
  const magneticEl = useRef<HTMLElement | null>(null);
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
    const label = labelRef.current;
    if (!dot || !r || !label) return;

    const onMove = (e: PointerEvent) => {
      let x = e.clientX;
      let y = e.clientY;
      // Magnetic pull toward the center of magnetic targets
      if (magneticEl.current) {
        const rect = magneticEl.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        x = x + (cx - x) * 0.18;
        y = y + (cy - y) * 0.18;
      }
      target.current.x = x;
      target.current.y = y;
      if (!visible.current) {
        visible.current = true;
        dot.style.opacity = "1";
        r.style.opacity = "1";
      }
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };
    const onLeave = () => {
      visible.current = false;
      dot.style.opacity = "0";
      r.style.opacity = "0";
    };
    const onDown = (e: PointerEvent) => {
      // Soft pulse from current point
      const pulse = document.createElement("span");
      pulse.className = "lov-cursor-pulse";
      pulse.style.left = `${e.clientX}px`;
      pulse.style.top = `${e.clientY}px`;
      document.body.appendChild(pulse);
      window.setTimeout(() => pulse.remove(), 600);
    };

    const updateHover = (el: Element | null) => {
      const target = el?.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      const mode =
        target?.dataset.cursor ??
        (target ? "interactive" : null);
      const labelText = target?.dataset.cursorLabel ?? "";

      if (mode !== hovering.current) {
        hovering.current = mode;
        r.dataset.mode = mode ?? "";
      }
      magneticEl.current = mode === "card" || mode === "magnetic" ? target : null;
      label.textContent = labelText;
      label.style.opacity = labelText ? "1" : "0";
    };
    const onOver = (e: PointerEvent) => updateHover(e.target as Element);

    let rot = 0;
    const tick = () => {
      ring.current.x += (target.current.x - ring.current.x) * 0.18;
      ring.current.y += (target.current.y - ring.current.y) * 0.18;
      const mode = hovering.current;
      let scale = 1;
      if (mode === "card") scale = 3.4;
      else if (mode === "milestone") scale = 2.2;
      else if (mode === "nav") scale = 1.6;
      else if (mode) scale = 1.9;
      if (mode === "nav") rot += 0.6;
      r.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`;
      label.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y + 28}px, 0) translate(-50%, 0)`;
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
          border: "1.5px solid color-mix(in oklab, var(--primary) 65%, transparent)",
          pointerEvents: "none",
          zIndex: 9998,
          opacity: 0,
          transition: "opacity 200ms ease, border-color 200ms ease, background-color 200ms ease",
          willChange: "transform",
        }}
      />
      <div
        ref={labelRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          padding: "3px 8px",
          borderRadius: "9999px",
          background: "var(--primary)",
          color: "var(--primary-foreground)",
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontFamily: "var(--font-sans)",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0,
          whiteSpace: "nowrap",
          transition: "opacity 180ms ease",
          willChange: "transform, opacity",
          boxShadow: "0 4px 14px color-mix(in oklab, var(--primary) 30%, transparent)",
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