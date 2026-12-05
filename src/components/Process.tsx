"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { EASE, DURATION } from "@/lib/gsap-config";
import { useLanguage } from "@/lib/i18n";

export default function Process() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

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

      tl.fromTo(
        titleRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.base,
          ease: EASE,
          clearProps: "transform",
          immediateRender: false,
        }
      ).fromTo(
        stepsRef.current?.children || [],
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: DURATION.fast,
          ease: EASE,
          clearProps: "transform",
          immediateRender: false,
        },
        "-=0.45"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="py-24 px-4 bg-surface/30">
      <div className="max-w-6xl mx-auto space-y-12">
        <div ref={titleRef} className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            {t.process.titleStart}{" "}
            <span className="text-accent">{t.process.titleAccent}</span>
          </h2>
          <p className="mt-4 text-neutral-400">{t.process.subtitle}</p>
        </div>

        <div
          ref={stepsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {t.process.steps.map((step, index) => (
            <div
              key={`step-${index}`}
              className="group relative p-6 rounded-2xl bg-surface border border-border/50 hover:border-accent/50 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex flex-col gap-3">
                <span className="text-4xl font-extrabold text-accent/25 group-hover:text-accent/50 transition-colors">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-semibold text-neutral-100 group-hover:text-white transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
