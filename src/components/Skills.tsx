"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { EASE, DURATION } from "@/lib/gsap-config";
import { useLanguage } from "@/lib/i18n";
import {
  Camera,
  Film,
  Plane,
  Mic,
  Radio,
  Sun,
  Compass,
  Video,
  Zap,
} from "lucide-react";

const SKILL_ICONS = [Camera, Film, Plane, Mic, Radio, Sun];
const EQUIPMENT_ICONS = [Camera, Plane, Plane, Compass, Compass, Video, Zap];

export default function Skills() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const eqTitleRef = useRef<HTMLDivElement>(null);
  const eqCardsRef = useRef<HTMLDivElement>(null);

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
          eqTitleRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: DURATION.base,
            ease: EASE,
            clearProps: "transform",
            immediateRender: false,
          },
          "-=0.2"
        )
        .fromTo(
          eqCardsRef.current?.children || [],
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
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-4 bg-surface/30">
      <div className="max-w-6xl mx-auto space-y-24">
        {/* Skills Section */}
        <div className="space-y-12">
          <div ref={titleRef} className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold">
              {t.skills.titleStart}{" "}
              <span className="text-accent">{t.skills.titleAccent}</span>
            </h2>
            <p className="mt-4 text-neutral-400">{t.skills.subtitle}</p>
          </div>

          <div
            ref={cardsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {t.skills.items.map((skill, index) => {
              const Icon = SKILL_ICONS[index % SKILL_ICONS.length];
              return (
                <div
                  key={`skill-${index}`}
                  className="group relative p-6 rounded-2xl bg-surface border border-border/50 hover:border-accent/50 transition-all duration-300 cursor-default overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10 flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-100 group-hover:text-white transition-colors">
                        {skill.title}
                      </h3>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                        {skill.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Equipment Section */}
        <div className="space-y-12">
          <div ref={eqTitleRef} className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold">
              {t.skills.eqTitleStart}{" "}
              <span className="text-accent">{t.skills.eqTitleAccent}</span>
            </h2>
            <p className="mt-4 text-neutral-400">{t.skills.eqSubtitle}</p>
          </div>

          <div
            ref={eqCardsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {t.skills.equipment.map((item, index) => {
              const Icon = EQUIPMENT_ICONS[index % EQUIPMENT_ICONS.length];
              return (
                <div
                  key={`eq-${index}`}
                  className="group relative p-6 rounded-2xl bg-surface border border-border/50 hover:border-accent/50 transition-all duration-300 cursor-default overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10 flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 group-hover:text-accent group-hover:border-accent/30 transition-colors">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-100 group-hover:text-white transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
