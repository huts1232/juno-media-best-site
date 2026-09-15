import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { useCases } from "@/content/use-cases";
import { site } from "@/content/site";
import { LANDING_SLUGS } from "@/content/landings";

const STATIC_ROUTES = ["", "/cases", "/diensten", "/blog", "/over-ons", "/contact", "/toepassingen"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");

  return [
    ...STATIC_ROUTES.map((route) => ({
      url: `${base}${route || "/"}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...LANDING_SLUGS.map((slug) => ({
      url: `${base}/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...cases.map((item) => ({
      url: `${base}/cases/${item.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...useCases.map((item) => ({
      url: `${base}/toepassingen/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
