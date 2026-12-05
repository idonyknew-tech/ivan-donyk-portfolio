"use client";

import { useEffect, ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Mobile browsers resize the viewport when the address bar hides/shows;
    // without this, ScrollTrigger recalculates mid-scroll and the page jumps.
    ScrollTrigger.config({ ignoreMobileResize: true });

    // On touch devices use native scrolling — Lenis smoothing fights the
    // native touch scroll and makes the page stutter/jump on phones.
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const lenis = isTouch
      ? null
      : new Lenis({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
          wheelMultiplier: 1,
        });

    const update = (time: number) => {
      lenis?.raf(time * 1000);
    };

    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);
    }

    // Smoothly handle anchor links (#about, #portfolio, etc.) with header offset
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      e.preventDefault();
      if (href === "#") {
        if (lenis) lenis.scrollTo(0, { duration: 1.0 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const section = document.querySelector(href);
      if (section instanceof HTMLElement) {
        if (lenis) {
          lenis.scrollTo(section, { offset: -72, duration: 1.0 });
        } else {
          const top =
            section.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    // Recalculate trigger positions once everything (fonts/images) is loaded
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 800);

    // Language switch changes text lengths and section heights, so trigger
    // positions computed for the previous language go stale (sections can
    // stay hidden / fire at the wrong scroll point). Refresh after re-render.
    let langRefreshTimer = 0;
    const onLangChange = () => {
      window.clearTimeout(langRefreshTimer);
      langRefreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    };
    window.addEventListener("portfolio-lang-change", onLangChange);

    return () => {
      window.removeEventListener("load", onLoad);
      window.removeEventListener("portfolio-lang-change", onLangChange);
      window.clearTimeout(refreshTimer);
      window.clearTimeout(langRefreshTimer);
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(update);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
