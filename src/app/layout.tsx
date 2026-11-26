import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aurelia.pk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AURELIA — Elegance That Lives Forever",
    template: "%s | AURELIA",
  },
  description:
    "AURELIA is a Pakistan-based house of fine jewellery — gold, diamond, silver and bridal collections crafted to be treasured. Insured delivery across Pakistan.",
  keywords: [
    "luxury jewellery Pakistan",
    "gold jewellery",
    "diamond jewellery",
    "bridal jewellery",
    "silver jewellery",
    "AURELIA",
  ],
  applicationName: "AURELIA",
  openGraph: {
    title: "AURELIA — Elegance That Lives Forever",
    description:
      "Discover jewellery that celebrates every moment, every emotion, every story. Delivered across Pakistan.",
    url: siteUrl,
    siteName: "AURELIA",
    images: [
      {
        url: "/images/hero.svg",
        width: 1200,
        height: 1500,
        alt: "AURELIA fine jewellery",
      },
    ],
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AURELIA — Elegance That Lives Forever",
    description: "Fine jewellery for every story — delivered across Pakistan.",
    images: ["/images/hero.svg"],
  },
  robots: { index: true, follow: true },
  category: "shopping",
};

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-noir font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-[10px] focus:font-semibold focus:uppercase focus:tracking-widest focus:text-noir"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
