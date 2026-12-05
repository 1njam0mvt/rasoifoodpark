import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", await siteOrigin()).href };
}
