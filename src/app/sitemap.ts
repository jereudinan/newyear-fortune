import type { MetadataRoute } from "next";
import { typeOrder } from "@/lib/types";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...typeOrder.map(slug => `/r/${slug}/`), "/privacy/", "/terms/", "/about/", "/contact/"]
    .map(path => ({ url: new URL(path, siteUrl).href }));
}
