"use client";

import { useEffect, useRef } from "react";
import { Camera } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { EASE, DURATION } from "@/lib/gsap-config";
import { useLanguage } from "@/lib/i18n";

export default function About() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      tl.from(textRef.current, {
        y: 36,
        opacity: 0,
        duration: DURATION.base,
        ease: EASE,
        clearProps: "transform",
      })
        .from(
          statsRef.current?.children || [],
          {
            y: 24,
            opacity: 0,
            stagger: 0.12,
            duration: DURATION.base,
            ease: EASE,
            clearProps: "transform",
          },
          "-=0.5"
        )
        .from(
          imageRef.current,
          {
            scale: 0.94,
            opacity: 0,
            duration: DURATION.base,
            ease: EASE,
            clearProps: "transform",
          },
          "-=0.6"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 px-4 bg-surface/30">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          {/* Text Content */}
          <div
            ref={textRef}
            className="flex-1 space-y-8 bg-surface/50 p-8 md:p-12 rounded-3xl border border-border/50 backdrop-blur-md"
          >
            <h2 className="text-4xl md:text-5xl font-black">
              {t.about.titleStart}{" "}
              <span className="text-gradient-accent">{t.about.titleAccent}</span>
            </h2>

            <div className="space-y-6 text-neutral-300 leading-relaxed text-lg font-light">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            <div
              ref={statsRef}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-border/50"
            >
              {t.about.facts.map((fact) => (
                <div key={fact.value}>
                  <p className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-neutral-400 mb-1">
                    {fact.value}
                  </p>
                  <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Placeholder */}
          <div
            ref={imageRef}
            className="w-full md:w-1/3 aspect-[4/5] rounded-3xl bg-surface relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-[1px] rounded-3xl bg-background overflow-hidden">
              <div className="absolute inset-0 bg-accent/5 group-hover:bg-accent/0 transition-colors duration-500 z-10" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                  <Camera size={28} />
                </div>
                <p className="text-sm font-semibold text-neutral-300">
                  {t.about.photoTitle}
                </p>
                <p className="text-xs text-neutral-500 max-w-[190px]">
                  {t.about.photoHint}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
