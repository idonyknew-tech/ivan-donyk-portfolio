"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    // Skip on touch-only devices for better performance
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId: number | null = null;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    const updateGlow = () => {
      el.style.background = `radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255,85,0,0.06), transparent 45%)`;
      rafId = null;
    };

    const handleMouseMove = (ev: MouseEvent) => {
      mouseX = ev.clientX;
      mouseY = ev.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateGlow);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
    />
  );
}
