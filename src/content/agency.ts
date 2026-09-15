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
  /** Wat de agent doet, in één zin. Geen resultaatbelofte. */
  summary: string;
};

export const branches: readonly Branche[] = [
  {
    slug: "vastgoed",
    name: "Vastgoed",
    icon: "building",
    summary: "Meldingen uitlezen, context opzoeken en de werkbon klaarzetten.",
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    icon: "cart",
    summary: "Klantvragen en retouren beantwoorden met gegevens uit je webshop.",
  },
  {
    slug: "zorg",
    name: "Zorg",
    icon: "care",
    summary: "Verslagen, intakes en declaraties voorbereiden; de zorgverlener beslist.",
  },
  {
    slug: "installatie",
    name: "Installatie en techniek",
    icon: "wrench",
    summary: "Offertes en werkbonnen opstellen uit de aanvraag en de notitie van de monteur.",
  },
  {
    slug: "zakelijk",
    name: "Zakelijke dienstverlening",
    icon: "briefcase",
    summary: "Dossiers samenvatten met bron en rapportages voorbereiden.",
  },
  {
    slug: "anders",
    name: "Anders",
    icon: "spark",
    summary: "Elk proces met vaste stappen en veel herhaling is een kandidaat.",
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
