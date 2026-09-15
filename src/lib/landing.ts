import type { Metadata } from "next";
import type { Landing } from "@/content/landings/types";
import { priceAnchor } from "@/content/pricing";
import { getDienst } from "@/content/services";
import { brandName, metaTitle, site } from "@/content/site";

export function landingMetadata(landing: Landing): Metadata {
  const path = `/${landing.slug}`;
  const title = metaTitle(landing.metaTitle);

  return {
    title,
    description: landing.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: landing.metaDescription,
      url: path,
      locale: "nl_NL",
      type: "website",
    },
  };
}

/**
 * schema.org Service als string voor een <script type="application/ld+json">.
 * `<` wordt ge-escaped, zodat tekst uit de content het script niet kan sluiten.
 */
export function serviceJsonLd(landing: Landing): string {
  const base = site.url.replace(/\/$/, "");
  const name = getDienst(landing.slug)?.name ?? landing.hero.eyebrow;
  const anchor = priceAnchor();

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description: landing.metaDescription,
    url: `${base}/${landing.slug}`,
    areaServed: { "@type": "Country", name: "Nederland" },
    provider: {
      "@type": "Organization",
      name: brandName,
      url: base,
    },
    // Geen offer zolang de prijs TBD is: een schema zonder bedrag zegt niets.
    ...(anchor
      ? {
          offers: {
            "@type": "Offer",
            url: `${base}/${landing.slug}`,
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: anchor.bedrag,
              priceCurrency: "EUR",
              unitText: anchor.eenheid,
            },
          },
        }
      : {}),
  };

  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
