import { headers } from "next/headers";
import type { Metadata } from "next";

export async function siteOrigin() {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL).origin;
  const request = await headers();
  const host = request.get("host");
  if (!host || !/^[a-z0-9.[\]:-]+$/i.test(host)) throw new Error("A valid site host is required");
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:|$)/i.test(host);
  return new URL(`${local ? "http" : "https"}://${host}`).origin;
}

export async function pageMetadata(path: string, title: string, description: string): Promise<Metadata> {
  const origin = await siteOrigin();
  const url = new URL(path, origin).href;
  return {
    title, description, alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "en_IN", siteName: "Rasoi Food Park", title, description, url,
      images: [{ url: new URL("/media/venue.jpg", origin).href, width: 960, height: 540, alt: "Rasoi Food Park in Kaliachak, Malda" }],
    },
  };
}
