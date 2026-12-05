import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await siteOrigin();
  return ["/", "/menu"].map(path => ({ url: new URL(path, origin).href }));
}
