import type { Metadata } from "next";
import { Inter, Orbitron, Outfit, Rajdhani } from "next/font/google";
import JsonLd, { personJsonLd, websiteJsonLd } from "./components/seo/JsonLd";
import { defaultMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

// Gaming display fonts: Orbitron for headlines, Rajdhani for UI text
const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-orbitron",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-rajdhani",
});

export const metadata: Metadata = defaultMetadata;

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${outfit.variable} ${orbitron.variable} ${rajdhani.variable} font-sans antialiased`}
      >
        <JsonLd data={websiteJsonLd()} />
        <JsonLd data={personJsonLd()} />
        {children}
      </body>
    </html>
  );
}
