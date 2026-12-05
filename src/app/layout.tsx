import type { Metadata } from "next";
import "./globals.css";
import CursorGlow from "@/components/CursorGlow";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import { LanguageProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Ivan Donyk — Photographer, Videographer & Drone Operator in Warsaw",
  description:
    "Portfolio of Ivan Donyk in Warsaw, Poland: event photography and sessions, video production and editing, drone aerials (ULC A2 license, CopterGeek), FPV, podcasts and livestreams.",
  openGraph: {
    title: "Ivan Donyk — Photographer, Videographer & Drone Operator (CopterGeek)",
    description:
      "Event photography, video, drone & FPV aerials for real estate and architecture (ULC A2), podcasts and livestreams in Warsaw.",
    type: "website",
    locale: "en_US",
    url: "https://idonyknew-tech.github.io/ivan-donyk-portfolio/",
    images: [
      {
        url: "https://idonyknew-tech.github.io/ivan-donyk-portfolio/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Ivan Donyk — photographer, videographer and drone operator in Warsaw",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ivan Donyk — Photographer, Videographer & Drone Operator (CopterGeek)",
    description:
      "Event photography, video, drone & FPV aerials for real estate and architecture (ULC A2), podcasts and livestreams in Warsaw.",
    images: [
      "https://idonyknew-tech.github.io/ivan-donyk-portfolio/images/og.jpg",
    ],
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
