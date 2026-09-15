import { getDienst, type DienstSlug } from "@/content/services";
import { type Fillable, TBD } from "@/lib/tbd";

/**
 * Cases. Alleen klanten waarvoor we echt gebouwd hebben; geen voorbeeldklanten.
 *
 * Invullen door JUNO, na akkoord van de klant. Wat nog niet vaststaat is `TBD`
 * en rendert nergens, dus een case kan half ingevuld in de repo staan. Een
 * metric rendert alleen als waarde én label ingevuld zijn.
 *
 * - `result`: max 12 woorden en met een cijfer. `resultAccent` is het stuk
 *   daaruit dat in de accentkleur komt.
 * - `media.poster`: pad onder /public. Zonder poster toont de case geen beeld.
 * - `services`: slugs uit content/services.ts; de namen komen daarvandaan.
 *
 * Staat er geen enkele case, dan verbergen de homepagesectie en het overzicht
 * op /cases zichzelf.
 */
export type CaseMetric = {
  value: Fillable;
  label: Fillable;
};

type CaseSource = {
  slug: string;
  client: string;
  sector: Fillable;
  /** Wat we bouwden, in één regel. */
  title: Fillable;
  result: Fillable;
  resultAccent: Fillable;
  /** Twee tot drie zinnen: uitgangssituatie, wat we bouwden, wat het oplevert. */
  body: Fillable;
  challenge: Fillable;
  approach: Fillable;
  services: readonly DienstSlug[];
  media: {
    poster: Fillable;
    alt: Fillable;
  };
  metrics: readonly CaseMetric[];
};

const caseSource: readonly CaseSource[] = [
  {
    slug: "batavorum",
    client: "Batavorum",
    sector: TBD,
    title: "Geautomatiseerd klantproces",
    result: TBD,
    resultAccent: TBD,
    body: "Offerteaanvragen werden met de hand verwerkt. We hebben dat klantproces geautomatiseerd.",
    challenge: TBD,
    approach: TBD,
    services: [],
    media: { poster: TBD, alt: TBD },
    metrics: [
      { value: TBD, label: TBD },
      { value: TBD, label: TBD },
    ],
  },
  {
    slug: "vastgoedai",
    client: "VastgoedAI",
    sector: "Vastgoed",
    title: TBD,
    result: TBD,
    resultAccent: TBD,
    body: TBD,
    challenge: TBD,
    approach: TBD,
    services: [],
    media: { poster: TBD, alt: TBD },
    metrics: [
      { value: TBD, label: TBD },
      { value: TBD, label: TBD },
    ],
  },
];

export type CaseItem = CaseSource & {
  /** Dienstnamen bij `services`, voor de pills. */
  serviceNames: readonly string[];
};

export const cases: readonly CaseItem[] = caseSource.map((item) => ({
  ...item,
  serviceNames: item.services.flatMap((slug) => getDienst(slug)?.name ?? []),
}));

/** Enige bron voor de naam "Cases": kop, anker, meta-title en terugknop. */
export const CASES_NAME = "Cases";

/** Homepagesectie. `id` is ook het anker: /#cases. */
export const casesSection = {
  id: "cases",
  heading: CASES_NAME,
  linkLabel: "Bekijk case",
  ariaLabel: CASES_NAME,
} as const;

export const casesPage = {
  backLabel: `Alle ${CASES_NAME.toLowerCase()}`,
  listLabel: "Case-overzicht",
  ctaLabel: "Bekijk case",
  servicesLabel: "Diensten",
  challengeLabel: "De opgave",
  approachLabel: "De aanpak",
  resultLabel: "Het resultaat",
} as const;
