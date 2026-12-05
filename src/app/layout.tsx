import type { Metadata } from "next";
import "./globals.css";
import CursorGlow from "@/components/CursorGlow";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import { LanguageProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Іван Доник — Фотограф, відеограф та оператор дрона у Варшаві",
  description:
    "Портфоліо Івана Доника у Варшаві (Польща): фоторепортажі та сесії, відеозйомка і монтаж, дрон-зйомка (ліцензія A2, ULC, CopterGeek), FPV, подкасти та прямі трансляції.",
  openGraph: {
    title: "Іван Доник — Фотограф, відеограф та оператор дрона (CopterGeek)",
    description:
      "Фоторепортажі, відео, дрон-зйомка нерухомості й архітектури (ULC A2), FPV, подкасти та стріми у Варшаві.",
    type: "website",
    locale: "uk_UA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uk"
      className="antialiased bg-[#030303] text-[#fafafa]"
    >
      <body className="min-h-full flex flex-col font-sans relative">
        <Preloader />
        <div className="fixed inset-0 z-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <CursorGlow />
        <SmoothScroll>
          <LanguageProvider>
            <div className="relative z-10 flex-1 flex flex-col">
              {children}
            </div>
          </LanguageProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
