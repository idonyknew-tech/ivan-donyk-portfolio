"use client";

import { ArrowRight, Camera, Video, Plane, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { EASE, DURATION } from "@/lib/gsap-config";
import { useLanguage } from "@/lib/i18n";

export default function Hero() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-element", {
        y: 30,
        opacity: 0,
        scale: 0.98,
        duration: DURATION.base,
        stagger: 0.1,
        ease: EASE,
        delay: 0.85,
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="min-h-svh flex flex-col justify-center items-center text-center px-4 relative overflow-hidden pt-24 pb-28">
      {/* Premium Background glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[150px] -z-10 pointer-events-none mix-blend-screen" />
      <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -z-10 pointer-events-none mix-blend-screen" />

      <div ref={containerRef} className="max-w-4xl mx-auto space-y-6 sm:space-y-10 z-10">
        <div className="hero-element inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border text-sm font-medium text-neutral-300 mb-4 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          {t.hero.badge}
        </div>

        <h1 className="hero-element text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[1.1]">
          {t.hero.greeting} <br className="md:hidden" />
          <span className="text-gradient-accent drop-shadow-[0_0_30px_rgba(255,85,0,0.3)]">
            {t.hero.name}
          </span>
        </h1>

        <p className="hero-element text-xl md:text-3xl text-neutral-400 max-w-3xl mx-auto leading-relaxed font-light">
          {t.hero.role1} <span className="text-accent/50 mx-3">•</span>{" "}
          {t.hero.role2} <span className="text-accent/50 mx-3">•</span>{" "}
          {t.hero.role3}
        </p>

        <div className="hero-element flex flex-wrap justify-center gap-4 sm:gap-8 text-neutral-500 pt-4">
          <div className="flex items-center gap-3 bg-surface/50 px-6 py-3 rounded-2xl border border-border/50 backdrop-blur-sm">
            <Camera size={20} className="text-neutral-300" />
            <span className="font-medium text-neutral-300">{t.hero.pill1}</span>
          </div>
          <div className="flex items-center gap-3 bg-surface/50 px-6 py-3 rounded-2xl border border-border/50 backdrop-blur-sm">
            <Video size={20} className="text-neutral-300" />
            <span className="font-medium text-neutral-300">{t.hero.pill2}</span>
          </div>
          <div className="flex items-center gap-3 bg-surface/50 px-6 py-3 rounded-2xl border border-border/50 backdrop-blur-sm">
            <Plane size={20} className="text-neutral-300" />
            <span className="font-medium text-neutral-300">{t.hero.pill3}</span>
          </div>
        </div>

        <div className="hero-element pt-8 sm:pt-12">
          <a
            href="#portfolio"
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            <span>{t.hero.cta}</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label={t.hero.scrollAria}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs uppercase tracking-widest text-neutral-500 hover:text-neutral-300 transition-colors"
      >
        <span>{t.hero.scrollDown}</span>
        <ChevronDown size={18} className="animate-bounce text-accent" />
      </a>
    </section>
  );
}
