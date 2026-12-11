import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";

import { business, siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = `${business.name} | Roofing Services in ${business.locality}, ${business.region}`;
const description = `${business.name} is a roofing company based in ${business.locality}, ${business.region}. Get in touch to discuss your roofing requirements and request a free quote.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${business.name}` },
  description,
  applicationName: business.name,
  keywords: [
    "roofer Bradford",
    "roofing Bradford",
    "roofing contractor West Yorkshire",
    "roof repairs Bradford",
    business.name,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: business.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a1016",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${archivo.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
