import type { MetadataRoute } from "next";

// Required by `output: "export"`: the sitemap is generated at build time.
export const dynamic = "force-static";

const BASE_URL = "https://zoikogroup.com";
const LAST_MODIFIED = "2026-11-30T08:27:15+00:00";

const routes = [
  "/investor-relations",
  "/careers",
  "/global-reach",
  "/about",
  "/companies",
  "/portfolio",
  "/corporate-governance",
  "/sustainability",
  "/press",
  "/contact-us",
  "/divisions",
  "/leadership",
  "/responsible-ai",
  "/data-protection",
  "/accessibility",
  "/suppliers",
  "/privacy-policy",
  "/terms-of-use",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}/`, lastModified: LAST_MODIFIED, priority: 1 },
    ...routes.map((path) => ({
      url: `${BASE_URL}${path}`,
      lastModified: LAST_MODIFIED,
      priority: 0.8,
    })),
  ];
}
