"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { EASE, DURATION } from "@/lib/gsap-config";
import { useLanguage } from "@/lib/i18n";
import { Building2, CalendarDays, Zap, Camera, Clapperboard } from "lucide-react";

const SERVICE_ICONS = [Building2, CalendarDays, Zap, Camera, Clapperboard];

export default function Services() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);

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
      )
        .fromTo(
          cardsRef.current?.children || [],
          { y: 20, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.04,
            duration: DURATION.fast,
            ease: EASE,
            clearProps: "transform",
            immediateRender: false,
          },
          "-=0.45"
        )
        .fromTo(
          noteRef.current,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: DURATION.base,
            ease: EASE,
            clearProps: "transform",
            immediateRender: false,
          },
          "-=0.2"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <div ref={titleRef} className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            {t.services.titleStart}{" "}
            <span className="text-accent">{t.services.titleAccent}</span>
          </h2>
          <p className="mt-4 text-neutral-400 max-w-2xl mx-auto">
            {t.services.subtitle}
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {t.services.items.map((item, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            return (
              <div
                key={`service-${index}`}
                className="group relative p-6 rounded-2xl bg-surface border border-border/50 hover:border-accent/50 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10 flex flex-col gap-3 flex-1">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-neutral-100 group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-accent font-bold">{item.price}</span>
                    <a
                      href="#contact"
                      className="text-xs font-medium text-neutral-300 hover:text-accent transition-colors"
                    >
                      {t.services.cta} →
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div ref={noteRef} className="text-center">
          <p className="text-sm text-neutral-400">{t.services.note}</p>
        </div>
      </div>
    </section>
  );
}
