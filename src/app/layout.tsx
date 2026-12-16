import type { Metadata } from "next";
import localFont from "next/font/local";
import "../styles/globals.css";
import { siteContent } from "@/content/siteContent";

const geist = localFont({
  src: "../fonts/geist-latin.woff2",
  weight: "100 900",
  variable: "--sans",
  display: "swap"
});

export const metadata: Metadata = {
  authors: [{ name: siteContent.personal.name }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.className} ${geist.variable}`}>
      <body id="top">{children}</body>
    </html>
  );
}
