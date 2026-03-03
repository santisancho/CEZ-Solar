import type { Metadata } from "next";
import { siteContent } from "@/config";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSansDisplay = DM_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
  display: "swap",
});

const dmSansBody = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: siteContent.metadata.title,
  description: siteContent.metadata.description,
  keywords: siteContent.metadata.keywords,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${dmSansDisplay.variable} ${dmSansBody.variable}`}>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
