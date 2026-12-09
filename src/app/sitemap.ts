import type { MetadataRoute } from "next";
import { navigation, site } from "@/content/site";
import { projects } from "@/content/projects";

/** Generates /sitemap.xml so search engines can find every page. Updates automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...navigation.map((item) => item.href),
    ...projects.map((project) => `/projects/${project.slug}`),
  ];

  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
