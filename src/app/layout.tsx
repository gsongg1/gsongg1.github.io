import type { Metadata } from "next";
import localFont from "next/font/local";
import "../styles/globals.css";
import { siteContent } from "@/content/siteContent";

const charter = localFont({
  src: [
    { path: "../fonts/charter-regular.woff2", weight: "400" },
    { path: "../fonts/charter-bold.woff2", weight: "700" }
  ],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Georgia", "serif"]
});

export const metadata: Metadata = {
  authors: [{ name: siteContent.personal.name }]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={charter.className}>
      <body id="top">{children}</body>
    </html>
  );
}
