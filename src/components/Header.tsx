"use client";

import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage, LANGUAGES } from "@/lib/i18n";

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: "hero", name: t.nav.home, href: "#" },
    { id: "about", name: t.nav.about, href: "#about" },
    { id: "portfolio", name: t.nav.projects, href: "#portfolio" },
    { id: "services", name: t.nav.services, href: "#services" },
    { id: "skills", name: t.nav.skills, href: "#skills" },
    { id: "contact", name: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 40);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      setScrollProgress(progress);

      if (scrollY < 200) {
        setActiveSection("hero");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const sectionIds = ["about", "portfolio", "skills", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#050507]/95 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
          : "bg-[#050507]/60 backdrop-blur-md py-5"
      }`}
    >
      {/* Subtle scroll progress bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-accent to-amber-400 transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#" className="text-xl font-bold tracking-tight shrink-0">
          {t.brand.firstName}{" "}
          <span className="text-accent">{t.brand.lastName}</span>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label={t.nav.mainNavLabel}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  isActive
                    ? "text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-accent" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right controls: Language Switcher + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <div
            className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10"
            role="group"
            aria-label="Language switcher"
          >
            <Globe size={14} className="text-neutral-400 ml-2 mr-1" />
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                title={item.name}
                onClick={() => setLang(item.code)}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  lang === item.code
                    ? "bg-accent text-white shadow-[0_0_12px_rgba(255,85,0,0.4)]"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <a
            href="#contact"
            className="px-5 py-2 text-sm font-semibold bg-accent/15 hover:bg-accent text-accent hover:text-white border border-accent/40 rounded-full transition-all shrink-0"
          >
            {t.nav.cta}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          <div
            className="flex items-center gap-0.5 p-1 rounded-full bg-white/5 border border-white/10"
            role="group"
            aria-label="Language switcher"
          >
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                title={item.name}
                onClick={() => setLang(item.code)}
                className={`px-2 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                  lang === item.code
                    ? "bg-accent text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="text-neutral-300 hover:text-white p-1.5 rounded-lg bg-white/5 border border-white/10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#0a0a0e]/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col gap-2 shadow-2xl">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`text-base font-medium rounded-xl px-4 py-3 transition-colors ${
                  isActive
                    ? "bg-accent/15 text-accent"
                    : "text-neutral-300 hover:bg-white/5 hover:text-white"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
