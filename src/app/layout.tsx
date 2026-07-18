import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-sans-stack",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-stack",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rdc.in"),
  title: {
    default: "RDC Concrete — Shaping India's Infrastructure with Digital Precision",
    template: "%s | RDC Concrete",
  },
  description:
    "RDC Concrete (India) Limited — India's largest independent, non-cement backed ready-mixed concrete manufacturer. 140+ plants nationwide, delivered with digital precision.",
  keywords: [
    "RDC Concrete",
    "ready mixed concrete",
    "RMC India",
    "concrete manufacturer",
    "batching plant",
    "transit mixer",
  ],
  openGraph: {
    title: "RDC Concrete — Shaping India's Infrastructure with Digital Precision",
    description:
      "India's largest independent, non-cement backed ready-mixed concrete manufacturer.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0d0c" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-contrast"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <div data-site-chrome>
          <SiteHeader />
        </div>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <div data-site-chrome>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
