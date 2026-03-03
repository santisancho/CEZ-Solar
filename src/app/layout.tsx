import type { Metadata } from "next";
import { siteContent } from "@/config";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import localFont from "next/font/local";
import "./globals.css";

// Object Sans — used for body text and the logotype per brand manual
const objectSans = localFont({
  src: [
    {
      path: "../../public/fonts/ObjectSans-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/ObjectSans-Heavy.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-body",
  display: "swap",
});

// Clash Display is not on Google Fonts — using Space Grotesk as closest available
// substitute for display/heading usage. Replace with self-hosted Clash Display
// fonts in /public/fonts/ if available.
import { Space_Grotesk } from "next/font/google";

const clashDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: siteContent.metadata.title,
  description: siteContent.metadata.description,
  keywords: siteContent.metadata.keywords,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${objectSans.variable} ${clashDisplay.variable}`}>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
