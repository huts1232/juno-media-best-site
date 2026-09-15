import { landingHref } from "@/content/landings";

export type ServiceVisual = "strategy" | "visual" | "platforms" | "website" | "mobile" | "development";

export type DienstSlug = "ai-oplossingen" | "ai-automatisering" | "dashboards" | "shopify" | "apps";

export type Dienst = {
  slug: DienstSlug;
  /** Afgeleid: de landingspagina als die er is, anders het anker op /diensten. */
  href: `/${string}`;
  /** Klein label boven de kop op de kaart. */
  label: string;
  /** Dienstnaam: kaartkop op de homepage en paneelkop op /diensten. */
  name: string;
  /** Twee regels op de kaart en op /diensten. */
  body: string;
  /** Lijnvisual van het paneel op /diensten. */
  visual: ServiceVisual;
};

/**
 * De vijf diensten. Enige bron voor de bento op de homepage en de panelen op
 * /diensten. Volgorde = volgorde op de site: de eerste twee zijn de grote
 * kaarten in de bento.
 */
const dienstenBron: readonly Omit<Dienst, "href">[] = [
  {
    slug: "ai-oplossingen",
    label: "AI",
    name: "AI-oplossingen",
    body: "Agents en chatbots die op je eigen data draaien en werk overnemen dat nu bij je team ligt.",
    visual: "strategy",
  },
  {
    slug: "ai-automatisering",
    label: "Automatisering",
    name: "AI-automatisering",
    body: "Koppelingen en geautomatiseerde processen over je bestaande software. Offertes, facturen, klantvragen: zonder handwerk.",
    visual: "platforms",
  },
  {
    slug: "dashboards",
    label: "Inzicht",
    name: "Dashboards",
    body: "Eén scherm met de cijfers waarop je stuurt. Live uit je eigen systemen.",
    visual: "visual",
  },
  {
    slug: "shopify",
    label: "Webshops",
    name: "Shopify",
    body: "Thema's, migraties en conversie-optimalisatie voor webshops die meer uit hun verkeer moeten halen.",
    visual: "website",
  },
  {
    slug: "apps",
    label: "Bouwen",
    name: "Apps en websites",
    body: "Snelle, meetbare sites en interne tools. Vooraf afgebakend, vaste prijs.",
    visual: "development",
  },
];

/** De dienstenpagina; elk paneel daar heeft de slug als id. */
const DIENSTEN_PATH = "/diensten";

export const diensten: readonly Dienst[] = dienstenBron.map((dienst) => ({
  ...dienst,
  href: landingHref(dienst.slug) ?? `${DIENSTEN_PATH}#${dienst.slug}`,
}));

export function getDienst(slug: string) {
  return diensten.find((dienst) => dienst.slug === slug);
}

/** Label boven de diensten op /diensten. */
const DIENSTEN_LABEL = "Diensten";

/** Homepage-bento. Bewust zonder eyebrow: de kop zegt het al. */
export const servicesBento = {
  id: "diensten",
  heading: "Wat bouwen we voor je",
  listLabel: DIENSTEN_LABEL,
  items: diensten,
} as const;

/**
 * /diensten: dezelfde vijf diensten als panelen, elk met de slug als id zodat
 * de bento erheen kan ankeren. Een link alleen als er een landingspagina is.
 */
export const services = {
  hero: {
    eyebrow: DIENSTEN_LABEL,
    title: servicesBento.heading,
    intro: "AI-oplossingen, automatisering, dashboards, Shopify en apps. Elke dienst haalt werk weg bij je team of meer omzet uit je verkeer.",
  },
  eyebrow: DIENSTEN_LABEL,
  heading: "Kies een dienst",
  listLabel: servicesBento.listLabel,
  items: diensten.map((dienst) => {
    const href = landingHref(dienst.slug);

    return {
      id: dienst.slug,
      name: dienst.name,
      heading: dienst.name,
      body: dienst.body,
      visual: dienst.visual,
      link: href ? { label: `Meer over ${dienst.name}`, href } : null,
    };
  }),
};
