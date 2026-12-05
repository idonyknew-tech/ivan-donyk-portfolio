"use client";

import { ExternalLink, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { EASE, DURATION } from "@/lib/gsap-config";
import { useLanguage, CategoryKey } from "@/lib/i18n";

const PROJECT_IMAGES: Record<number, string> = {
  1: "./images/project-01.jpg",
  2: "./images/project-02.jpg",
  3: "./images/project-03.jpg",
  4: "./images/project-04.jpg",
  5: "./images/project-05.jpg",
  6: "./images/project-06.jpg",
};

const CATEGORY_KEYS: CategoryKey[] = [
  "all",
  "photo",
  "drone",
  "fpv",
  "video",
  "podcasts",
  "streams",
];

export default function Portfolio() {
  const { t } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const projects = t.portfolio.projects.map((p) => ({
    ...p,
    image: PROJECT_IMAGES[p.id],
    categoryLabel: t.portfolio.categories[p.categoryKey],
  }));

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.categoryKey === activeCategory);

  const selectedProject =
    selectedProjectId !== null
      ? projects.find((p) => p.id === selectedProjectId) ?? null
      : null;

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

      tl.from(titleRef.current, {
        y: 24,
        opacity: 0,
        duration: DURATION.base,
        ease: EASE,
        clearProps: "transform",
      }).from(
        cardsRef.current?.children || [],
        {
          y: 30,
          opacity: 0,
          stagger: 0.08,
          duration: DURATION.base,
          ease: EASE,
          clearProps: "transform",
        },
        "-=0.4"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProjectId(null);
      }
    };

    if (selectedProjectId !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProjectId]);

  return (
    <section id="portfolio" ref={sectionRef} className="py-24 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <div ref={titleRef} className="text-center space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">
              {t.portfolio.titleStart}{" "}
              <span className="text-accent">{t.portfolio.titleAccent}</span>
            </h2>
            <p className="mt-4 text-neutral-400">{t.portfolio.subtitle}</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {CATEGORY_KEYS.map((categoryKey) => (
              <button
                key={categoryKey}
                type="button"
                onClick={() => setActiveCategory(categoryKey)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  activeCategory === categoryKey
                    ? "bg-accent text-white shadow-[0_0_20px_rgba(255,85,0,0.3)]"
                    : "bg-surface border border-border/50 text-neutral-400 hover:text-white hover:border-neutral-600"
                }`}
              >
                {t.portfolio.categories[categoryKey]}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={cardsRef}
          className={
            filteredProjects.length === 1
              ? "grid grid-cols-1 max-w-md mx-auto gap-8"
              : filteredProjects.length === 2
                ? "grid grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto gap-8"
                : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          }
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProjectId(project.id);
                }
              }}
              className="group relative rounded-2xl overflow-hidden bg-surface border border-neutral-800 hover:border-accent/50 transition-colors duration-300 cursor-pointer"
              onClick={() => setSelectedProjectId(project.id)}
            >
              <div className="aspect-video w-full relative bg-neutral-900 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-medium text-neutral-200 border border-white/10">
                  {project.categoryLabel}
                </div>
                <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <ExternalLink size={20} />
                  </span>
                </div>
              </div>

              <div className="p-6">
                <p className="text-accent text-sm font-medium mb-2">
                  {project.categoryLabel}
                </p>
                <h3 className="text-xl font-semibold group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-400 line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div
            className="absolute inset-0"
            onClick={() => setSelectedProjectId(null)}
          />
          <div className="relative w-full max-w-4xl bg-[#111114] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
            <button
              type="button"
              aria-label={t.portfolio.closeModal}
              onClick={() => setSelectedProjectId(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/60 hover:bg-accent rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="aspect-video w-full bg-black relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8">
              <span className="text-accent text-sm font-medium uppercase tracking-wider">
                {selectedProject.categoryLabel}
              </span>
              <h3 className="text-2xl font-bold mt-2 mb-4">
                {selectedProject.title}
              </h3>
              <p className="text-neutral-300 leading-relaxed">
                {selectedProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
