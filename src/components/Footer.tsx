"use client";

import { useLanguage } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-8 text-center text-neutral-500 border-t border-neutral-800 bg-surface/30">
      <p>
        © {new Date().getFullYear()} {t.footer.rights}
      </p>
    </footer>
  );
}
