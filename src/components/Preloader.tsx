"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { EASE, DURATION } from "@/lib/gsap-config";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const state = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.to(state, {
        value: 100,
        duration: 0.75,
        ease: "power2.out",
        onUpdate: () => {
          setProgress(Math.round(state.value));
        },
      })
        .to(counterRef.current, {
          opacity: 0,
          y: -16,
          duration: 0.25,
          ease: EASE,
        })
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: DURATION.base,
            ease: EASE,
          },
          "-=0.1"
        );
    });

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-background flex flex-col justify-between p-8 md:p-12 text-white pointer-events-none"
    >
      <div className="text-sm font-bold tracking-widest uppercase text-neutral-500">
        PORT<span className="text-accent">FOLIO</span>
      </div>
      <div
        ref={counterRef}
        className="self-end text-7xl md:text-9xl font-black text-gradient-accent tracking-tighter tabular-nums"
      >
        {progress}%
      </div>
    </div>
  );
}
