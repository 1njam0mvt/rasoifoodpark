import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rasoi Food Park",
  icons: {
    icon: [
      { url: "/favicon.ico" }, { url: "/icons/rasoi.svg", type: "image/svg+xml", sizes: "any" },
      ...(["light", "dark"] as const).flatMap(theme => [16, 32, 96].map(size => ({
        url: `/icons/rasoi-${theme}-${size}.png`, sizes: `${size}x${size}`, type: "image/png",
        media: `(prefers-color-scheme: ${theme})`,
      }))),
    ],
    apple: [{ url: "/icons/rasoi-dark-180.png", sizes: "180x180" }],
  },
  description: "Explore the menu, see the tables, and find Rasoi Food Park in Baliadanga, Kaliachak, Malda.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#FAF6F0" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="preload" href="/fonts/anton.ttf" as="font" type="font/ttf" crossOrigin="anonymous" /></head>
      <body>{children}</body>
    </html>
  );
}


