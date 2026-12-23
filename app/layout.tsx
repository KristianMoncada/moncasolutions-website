import type { Metadata, Viewport } from "next";
import { Inter, Michroma } from "next/font/google";
import Script from "next/script";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-michroma",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Marketing, Automation & Web Development`,
  description:
    "Monca Solutions helps local businesses and startups grow with marketing, AI agents and automation, and custom websites and apps.",
  openGraph: {
    title: site.name,
    description: site.tagline,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b1b3a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${michroma.variable}`}>
      <body className="font-sans">
        {children}
        <Script
          id="monca-chat-widget"
          src="https://moncasolutions-website-chat-assistant-production.up.railway.app/widget.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}