import { contact } from "@/content/contact";

/**
 * Configuratiedata voor de AI-agency features. Componenten bevatten geen
 * hardcoded copy: alles wat een bezoeker leest staat hier.
 */

export type AgencyIcon =
  | "building"
  | "cart"
  | "care"
  | "wrench"
  | "briefcase"
  | "spark"
  | "certificate";

export type BrancheSlug =
  | "vastgoed"
  | "ecommerce"
  | "zorg"
  | "installatie"
  | "zakelijk"
  | "anders";

/* ------------------------------------------------------------------ *
 * STAP 1 — IntroOverlay
 * ------------------------------------------------------------------ */

export const intro = {
  storageKey: "juno-intro",
  /** Totale looptijd in seconden; ook de deadline voor de LCP-noodrem. */
  duration: 2.4,
  label: "JUNO Media",
} as const;

/* ------------------------------------------------------------------ *
 * STAP 2 — CertificationBar
 * ------------------------------------------------------------------ */

export const certificationBar = {
  claim: {
    label: "Anthropic-gecertificeerd",
    icon: "certificate" as AgencyIcon,
  },
  badgesLabel: "Partners en tools",
  badges: [
    { id: "anthropic", name: "Anthropic" },
    { id: "supabase", name: "Supabase" },
    { id: "vercel", name: "Vercel" },
    { id: "shopify", name: "Shopify" },
    { id: "google-ads", name: "Google Ads" },
  ],
} as const;

/* ------------------------------------------------------------------ *
 * STAP 3 — BeforeAfter
 * ------------------------------------------------------------------ */

/**
 * Twee tracks door dezelfde zes stappen. Bewust zonder tijden: er is geen
 * gemeten proces, dus de sectie toont alleen de stappen en welke track
 * eerder klaar is. Komt er een meting met bron, dan kunnen de tijden terug.
 */
export const beforeAfter = {
  heading: "Hetzelfde proces, twee snelheden",
  stepsLabel: "Stappen",
  steps: [
    "Melding binnenlezen",
    "Gegevens opzoeken",
    "Beoordelen en indelen",
    "Actie uitzetten",
    "Terugkoppeling schrijven",
    "Vastleggen in systeem",
  ],
  tracks: [
    {
      id: "manual",
      label: "Handmatig",
    },
    {
      id: "agent",
      label: "Met agent",
    },
  ],
} as const;

/* ------------------------------------------------------------------ *
 * Branches — gedeeld door /toepassingen en /toepassingen/[branche]
 * ------------------------------------------------------------------ */

export type Branche = {
  slug: BrancheSlug;
  name: string;
  icon: AgencyIcon;
  result: string;
};

export const branches: readonly Branche[] = [
  {
    slug: "vastgoed",
    name: "Vastgoed",
    icon: "building",
    result: "Onderhoudsmeldingen binnen een minuut ingepland in plaats van een dag.",
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    icon: "cart",
    result: "Klantvragen en retouren afgehandeld voordat het ticket koud wordt.",
  },
  {
    slug: "zorg",
    name: "Zorg",
    icon: "care",
    result: "Administratie na het consult klaar in plaats van na de dienst.",
  },
  {
    slug: "installatie",
    name: "Installatie en techniek",
    icon: "wrench",
    result: "Offerte en werkbon dezelfde dag de deur uit, niet volgende week.",
  },
  {
    slug: "zakelijk",
    name: "Zakelijke dienstverlening",
    icon: "briefcase",
    result: "Dossierwerk voorbereid opgeleverd, jij doet alleen het oordeel.",
  },
  {
    slug: "anders",
    name: "Anders",
    icon: "spark",
    result: "Elk proces met vaste stappen en veel herhaling is een kandidaat.",
  },
] as const;

/* ------------------------------------------------------------------ *
 * STAP 8 — StickyCta
 * ------------------------------------------------------------------ */

export const stickyCta = {
  /** Alle labels zijn een gesprek voorstellen, dus de Calendly van JUNO. */
  href: contact.calendly,
  ariaLabel: "Contact opnemen",
  /** Wordt zichtbaar zodra de bezoeker voorbij deze hoogte is. */
  showAfterVh: 0.9,
  default: "Plan een gesprek",
  sections: [
    { selector: "[data-cta-zone='hero']", label: "Plan een gesprek" },
    { selector: "[data-cta-zone='before-after']", label: "Bespreek jouw proces" },
    { selector: "[data-cta-zone='cases']", label: "Bespreek jouw case" },
  ],
  hideSelector: "[data-cta-zone='footer']",
} as const;
