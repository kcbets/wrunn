import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { MetaPixel } from "@/components/campaign/MetaPixel";
import "../globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wrunn.com"),
};

export const viewport: Viewport = {
  themeColor: "#F5F7F4",
  width: "device-width",
  initialScale: 1,
};

export default function CampaignLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <head>
        <MetaPixel />
      </head>
      <body className="flex min-h-full flex-col bg-chalk text-ink">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-pine focus:px-4 focus:py-2 focus:text-chalk"
        >
          Skip to content
        </a>
        <div id="content" className="flex-1">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
