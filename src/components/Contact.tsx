"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { EASE, DURATION } from "@/lib/gsap-config";
import { useLanguage } from "@/lib/i18n";
import {
  Mail,
  MapPin,
  Camera,
  Play,
  Music2,
  Send,
  CheckCircle2,
} from "lucide-react";

const OWNER_EMAIL = "i.donyk98@gmail.com";

export default function Contact() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [submitted, setSubmitted] = useState(false);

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
      })
        .from(
          infoRef.current,
          {
            x: -24,
            opacity: 0,
            duration: DURATION.base,
            ease: EASE,
            clearProps: "transform",
          },
          "-=0.4"
        )
        .from(
          formRef.current,
          {
            x: 24,
            opacity: 0,
            duration: DURATION.base,
            ease: EASE,
            clearProps: "transform",
          },
          "-=0.5"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(
      `${t.contact.mailtoSubjectPrefix} ${name}`
    );
    const body = encodeURIComponent(
      `${t.contact.nameLabel}: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            {t.contact.titleStart}{" "}
            <span className="text-accent">{t.contact.titleAccent}</span>
          </h2>
          <p className="mt-4 text-neutral-400">{t.contact.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div ref={infoRef} className="md:col-span-2 space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">
                {t.contact.infoTitle}
              </h3>
              <div className="space-y-4">
                <a
                  href={`mailto:${OWNER_EMAIL}`}
                  className="flex items-center gap-3 text-neutral-300 hover:text-white transition-colors"
                >
                  <Mail className="text-accent shrink-0" size={20} />
                  <span>{OWNER_EMAIL}</span>
                </a>
                <div className="flex items-center gap-3 text-neutral-400">
                  <MapPin className="text-accent shrink-0" size={20} />
                  <span>{t.contact.locationLabel}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">
                {t.contact.socialTitle}
              </h3>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/id.waw.photo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors group"
                >
                  <span className="w-10 h-10 rounded-full bg-surface border border-border/50 flex items-center justify-center group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-colors">
                    <Camera size={18} />
                  </span>
                  <span className="text-sm font-medium">Instagram @id.waw.photo</span>
                </a>

                <a
                  href="https://www.youtube.com/@CopterGeek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors group"
                >
                  <span className="w-10 h-10 rounded-full bg-surface border border-border/50 flex items-center justify-center group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-colors">
                    <Play size={18} />
                  </span>
                  <span className="text-sm font-medium">YouTube @CopterGeek</span>
                </a>

                <a
                  href="https://www.tiktok.com/@coptergeek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors group"
                >
                  <span className="w-10 h-10 rounded-full bg-surface border border-border/50 flex items-center justify-center group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-colors">
                    <Music2 size={18} />
                  </span>
                  <span className="text-sm font-medium">TikTok @coptergeek</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form (mailto) */}
          <div ref={formRef} className="md:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-neutral-400"
                >
                  {t.contact.nameLabel}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-surface border border-neutral-800 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all text-white placeholder:text-neutral-600"
                  placeholder={t.contact.namePlaceholder}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-neutral-400"
                >
                  {t.contact.emailLabel}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-surface border border-neutral-800 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all text-white placeholder:text-neutral-600"
                  placeholder={t.contact.emailPlaceholder}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-neutral-400"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-surface border border-neutral-800 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all text-white placeholder:text-neutral-600 resize-none"
                  placeholder={t.contact.messagePlaceholder}
                />
              </div>

              {submitted && (
                <div className="flex items-start gap-3 p-4 rounded-lg text-sm border bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                  <span>{t.contact.mailtoOpenedMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white font-medium rounded-lg hover:bg-accent-hover transition-colors cursor-pointer"
              >
                {t.contact.submit}
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
