import type { Metadata, Viewport } from "next";
import { Shrikhand, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Shrikhand({ weight: "400", subsets: ["latin"], variable: "--f-display" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-body" });

export const metadata: Metadata = {
  title: "MOODIK — Apa Kabarmu?",
  description: "Program pulang gratis dari Kacamatamoo.",
  icons: { icon: [{ url: "/moodik-favicon.png", type: "image/png", sizes: "96x96" }] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
