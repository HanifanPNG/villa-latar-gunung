import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { SITE_CONFIG } from "./site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Sewa Villa Satu Rumah di ${SITE_CONFIG.locationShort}`,
  description:
    "Villa Latar Gunung di Baturraden, Banyumas. Sewa satu rumah penuh untuk keluarga atau rombongan dengan pemandangan gunung. Cek foto, fasilitas, harga, dan ketersediaan.",
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.locationShort}`,
    description: SITE_CONFIG.tagline,
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        id="top"
        className="flex min-h-full flex-col overflow-x-clip bg-[#FAF8F5] text-stone-900"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-emerald-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Lewati ke konten utama
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
