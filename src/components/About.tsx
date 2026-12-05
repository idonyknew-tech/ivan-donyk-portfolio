"use client";

import { useEffect, useRef } from "react";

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
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-border/50"
            >
              {t.about.facts.map((fact) => (
                <div key={fact.value} className="min-w-0">
                  <p className="text-lg md:text-xl font-black leading-tight break-words text-transparent bg-clip-text bg-gradient-to-br from-white to-neutral-400 mb-1">
                    {fact.value}
                  </p>
                  <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider break-words">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Placeholder */}
          <div
            ref={imageRef}
            className="w-full md:w-2/5 aspect-[4/5] md:aspect-auto md:self-stretch rounded-3xl bg-surface relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-[1px] rounded-3xl bg-background overflow-hidden">
              <img
                src="./images/portrait.jpg"
                alt={t.about.photoTitle}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-accent/5 group-hover:bg-accent/0 transition-colors duration-500 z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
