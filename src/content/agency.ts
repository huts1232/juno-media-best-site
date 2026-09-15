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
    label: "Anthropic Certified",
    icon: "certificate" as AgencyIcon,
  },
  badgesLabel: "Partners en tooling",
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

export const beforeAfter = {
  eyebrow: "Voor en na",
  heading: "Hetzelfde proces, twee snelheden",
  intro:
    "Zes stappen van melding tot vastlegging. Sleep de lijn om het verschil te zien.",
  dragLabel: "Vergelijking verschuiven",
  dragHint: "Sleep of gebruik de pijltjestoetsen",
  manual: {
    id: "manual",
    label: "Handmatig",
    total: "4u 20m",
    totalSeconds: 15_600,
    note: "Zes keer wachten op een mens die tijd heeft.",
    steps: [
      { name: "Melding binnenlezen", seconds: 1_200 },
      { name: "Gegevens opzoeken", seconds: 2_700 },
      { name: "Beoordelen en indelen", seconds: 2_100 },
      { name: "Actie uitzetten", seconds: 3_600 },
      { name: "Terugkoppeling schrijven", seconds: 3_000 },
      { name: "Vastleggen in systeem", seconds: 3_000 },
    ],
  },
  agent: {
    id: "agent",
    label: "Met agent",
    total: "3m 12s",
    totalSeconds: 192,
    note: "Dezelfde zes stappen, zonder wachtrij ertussen.",
    steps: [
      { name: "Melding binnenlezen", seconds: 8 },
      { name: "Gegevens opzoeken", seconds: 22 },
      { name: "Beoordelen en indelen", seconds: 15 },
      { name: "Actie uitzetten", seconds: 45 },
      { name: "Terugkoppeling schrijven", seconds: 62 },
      { name: "Vastleggen in systeem", seconds: 40 },
    ],
  },
} as const;

/* ------------------------------------------------------------------ *
 * Branches — gedeeld door /use-cases en /use-cases/[branche]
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
  default: "Plan een call",
  sections: [
    { selector: "[data-cta-zone='hero']", label: "Plan een call" },
    { selector: "[data-cta-zone='before-after']", label: "Wat levert dit jou op?" },
    { selector: "[data-cta-zone='cases']", label: "Bespreek jouw case" },
  ],
  hideSelector: "[data-cta-zone='footer']",
} as const;
