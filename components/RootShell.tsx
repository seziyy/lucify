import type { ReactNode } from "react";
import { Schibsted_Grotesk, Spline_Sans_Mono } from "next/font/google";
import type { Lang } from "@/lib/types";
import "@/app/globals.css";

// latin-ext carries İ ı ğ ş ç ö ü.
const sans = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-schibsted", display: "swap" });
const mono = Spline_Sans_Mono({ subsets: ["latin", "latin-ext"], weight: ["400"], variable: "--font-spline-mono", display: "swap" });

export default function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} data-theme="dark" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <div className="lucify">{children}</div>
      </body>
    </html>
  );
}
