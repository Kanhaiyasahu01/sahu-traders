import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Sans_Devanagari, Syne } from "next/font/google";
import { business } from "@/lib/business";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const notoHindi = Noto_Sans_Devanagari({
  variable: "--font-hindi",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#002c75",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.fullName} | Kitchenware & Household Goods in Kota Bilaspur`,
    template: `%s | ${business.name}`,
  },
  description:
    business.tagline + " जोगीपुर चौक, कोटा, बिलासपुर · 96915 16927",
  keywords: [
    "Sahu Traders",
    "साहू ट्रेडर्स",
    "Jogipur kitchenware", "Kota Bilaspur general store", "बर्तन", "घरेलू सामान",
  ],
  authors: [{ name: business.fullName }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: siteUrl,
    siteName: business.fullName,
    title: `${business.fullName} — जोगीपुर, कोटा बिलासपुर`,
    description:
      business.taglineEn, images: ["/traders.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: business.fullName,
    description:
      business.taglineEn, images: ["/traders.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="hi"
      className={`${manrope.variable} ${syne.variable} ${notoHindi.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
