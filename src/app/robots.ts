import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Generates /robots.txt, which tells search engines they may index the site. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
