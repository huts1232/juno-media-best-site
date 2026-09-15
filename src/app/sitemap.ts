import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { site } from "@/content/site";
import { LANDING_SLUGS } from "@/content/landings";

/** /toepassingen staat er bewust niet in: noindex tot de branchepagina's kloppen. */
const STATIC_ROUTES = ["", "/cases", "/diensten", "/blog", "/over-ons", "/contact"];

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
  ];
}
