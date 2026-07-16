import type { MetadataRoute } from "next";

const BASE_URL = "https://www.rdc.in";

/** Static routes currently built. Extend as dynamic detail pages are added. */
const routes = [
  "",
  "/about",
  "/investor-relations",
  "/ready-mixed-concrete",
  "/transport-and-pumping",
  "/technical-services",
  "/faqs",
  "/operations",
  "/quality",
  "/people",
  "/service",
  "/digitization",
  "/csr-policy",
  "/csr-activities",
  "/careers",
  "/suppliers",
  "/media",
  "/contact",
  "/privacy-policy",
  "/useful-links",
  "/sitemap",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
