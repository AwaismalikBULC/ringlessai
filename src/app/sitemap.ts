import type { MetadataRoute } from "next";

const site = "https://xovra.ai";

const routes = [
  "",
  "/how-it-works",
  "/features",
  "/pricing",
  "/about",
  "/contact",
  "/demo",
  "/solutions/autonomous-ai-sales",
  "/solutions/ai-assisted-sales",
  "/solutions/ai-receptionist",
  "/solutions/warm-lead-engagement",
  "/platform/capabilities",
  "/platform/sales-intelligence",
  "/platform/mobile-sales-assistant",
  "/platform/ai-optimization",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((path) => ({
    url: `${site}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/solutions") || path.startsWith("/platform") ? 0.8 : 0.7,
  }));
}
