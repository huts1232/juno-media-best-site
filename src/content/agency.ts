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
    count: "6×",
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
 * Twee tracks door dezelfde zes stappen. `seconds[i]` hoort bij `steps[i]`;
 * totalen en tussenstanden rekent de component uit, zodat er geen tweede
 * bron voor hetzelfde getal is.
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
      seconds: [1_200, 2_700, 2_100, 3_600, 3_000, 3_000],
    },
    {
      id: "agent",
      label: "Met agent",
      seconds: [8, 22, 15, 45, 62, 40],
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
 * STAP 7 — DigestSignup
 * ------------------------------------------------------------------ */

export const digest = {
  eyebrow: "Digest",
  heading: "Elke twee weken een agent uit de praktijk",
  body: "Een gebouwde flow, de cijfers erachter en wat we anders zouden doen. Geen nieuwsbrief met tips.",
  label: "E-mailadres",
  placeholder: "naam@bedrijf.nl",
  cta: "Schrijf me in",
  honeypotLabel: "Laat dit veld leeg",
  states: {
    idle: "",
    loading: "Bezig met inschrijven...",
    success: "Bijna klaar. Bevestig via de mail die je nu krijgt.",
    duplicate: "Dit adres staat al op de lijst.",
    rate: "Te veel pogingen vanaf dit adres. Probeer het over een uur nog eens.",
    error: "Inschrijven lukte niet. Probeer het zo nog eens.",
  },
  errors: {
    required: "Vul je e-mailadres in.",
    invalid: "Dit lijkt geen geldig e-mailadres.",
  },
  footnote: "Eens per twee weken. Afmelden kan met een klik in elke mail.",
  confirm: {
    heading: {
      loading: "Bezig met bevestigen...",
      success: "Je staat op de lijst",
      invalid: "Deze link werkt niet meer",
      error: "Bevestigen lukte niet",
    },
    body: {
      loading: "Een moment, we controleren je link.",
      success: "De eerstvolgende digest komt vanzelf binnen.",
      invalid: "De link is verlopen of al gebruikt. Schrijf je opnieuw in.",
      error: "Er ging iets mis aan onze kant. Probeer de link zo nog eens.",
    },
    cta: "Terug naar de site",
  },
} as const;

/* ------------------------------------------------------------------ *
 * STAP 8 — StickyCta
 * ------------------------------------------------------------------ */

export const stickyCta = {
  href: "/contact",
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
