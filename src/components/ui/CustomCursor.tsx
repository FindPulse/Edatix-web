"use client";

import { useEffect, useRef } from "react";
import { images } from "@/lib/images";

const SIZE = 46;
const HALF = SIZE / 2;
/** Rolling radius in px — tuned so spin rate matches travel distance. */
const ROLL_RADIUS = SIZE * 0.44;

export default function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const rotateRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const last = useRef({ x: -100, y: -100 });
  const rotation = useRef(0);
  const scale = useRef(1);
  const visible = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.documentElement.classList.add("custom-cursor-active");

    const outer = outerRef.current;
    const rotateEl = rotateRef.current;
    const scaleEl = scaleRef.current;
    if (!outer || !rotateEl || !scaleEl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor="pointer"]';

    let hoveringInteractive = false;
    let overTextField = false;

    const applyTransform = (x: number, y: number) => {
      outer.style.transform = `translate3d(${x - HALF}px, ${y - HALF}px, 0)`;
      rotateEl.style.transform = `rotate(${rotation.current}deg)`;
      scaleEl.style.transform = `scale(${scale.current})`;
      outer.style.opacity = visible.current && !overTextField ? "1" : "0";
    };

    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;
      const dist = Math.hypot(dx, dy);

      if (!reduced && dist > 0.05 && last.current.x > -50) {
        const rollRadians = dist / ROLL_RADIUS;
        const rollSign =
          Math.abs(dx) >= Math.abs(dy) ? Math.sign(dx || 1) : Math.sign(dy || 1);
        rotation.current += rollSign * rollRadians * (180 / Math.PI);
      }

      last.current.x = e.clientX;
      last.current.y = e.clientY;
      visible.current = true;

      applyTransform(e.clientX, e.clientY);
    };

    const onLeave = () => {
      visible.current = false;
      outer.style.opacity = "0";
    };

    const onEnter = () => {
      visible.current = true;
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t) return;
      hoveringInteractive = !!t.closest(interactiveSelector);
      overTextField = !!t.closest('input, textarea, [contenteditable="true"]');

      const nextScale = hoveringInteractive && !overTextField ? 1.18 : 1;
      if (scale.current !== nextScale) {
        scale.current = nextScale;
        applyTransform(last.current.x, last.current.y);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block will-change-transform"
      aria-hidden="true"
    >
      <div ref={rotateRef} className="origin-center will-change-transform">
        <div ref={scaleRef} className="custom-cursor-scale relative origin-center">
          {/* Chrome glow */}
          <div
            className="pointer-events-none absolute -inset-2 rounded-full opacity-70 blur-md"
            style={{
              background:
                "radial-gradient(circle, rgba(232,234,237,0.55) 0%, rgba(197,201,206,0.15) 45%, transparent 70%)",
            }}
          />
          {/* Wheel face — owner hero asset, black bg crops cleanly to circle */}
          <div
            className="relative overflow-hidden rounded-full ring-2 ring-rim/35 shadow-[0_0_0_1px_rgba(255,255,255,0.15),0_6px_22px_rgba(0,0,0,0.6),0_0_32px_rgba(224,228,234,0.3)]"
            style={{ width: SIZE, height: SIZE }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- cursor overlay; must follow pointer instantly */}
            <img
              src={images.cursorWheel.src}
              alt=""
              width={SIZE}
              height={SIZE}
              draggable={false}
              className="block h-full w-full scale-[1.42] object-cover object-center brightness-110 contrast-[1.1] saturate-[1.15]"
            />
            {/* Soft vignette hides car/ground edges — keeps focus on the wheel */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                boxShadow: "inset 0 0 14px 6px rgba(0,0,0,0.55)",
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
