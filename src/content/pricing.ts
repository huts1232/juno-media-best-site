import { formatEuroInline } from "@/lib/format";
import { type Fillable, isFilled, TBD } from "@/lib/tbd";

/**
 * Enige bron voor prijzen op de site: het prijsanker van AI-automatisering.
 * Hero-kaart, prijsblok en FAQ op /ai-automatisering, de homepage-FAQ, de
 * meta-omschrijving en het Service-schema lezen allemaal hieruit. Nergens
 * anders staat een bedrag.
 *
 * `vanaf` is TBD tot JUNO de prijs bevestigt. Zolang dat zo is, rendert er
 * nergens een bedrag: de teksten eromheen vallen terug op een zin zonder prijs.
 * Vul een bedrag in hele euro's in, dan verschijnt het overal tegelijk.
 */
export const pricing = {
  vanaf: TBD as Fillable<number>,
  prefix: "Vanaf",
  eenheid: "per implementatie",
} as const;

export type PriceAnchor = {
  prefix: string;
  bedrag: number;
  /** Bedrag als tekst, bijvoorbeeld "€1.250". */
  bedragLabel: string;
  eenheid: string;
  /** Bijvoorbeeld "Vanaf €1.250 per implementatie". */
  zin: string;
};

/** Het prijsanker, of null zolang de prijs TBD is. */
export function priceAnchor(): PriceAnchor | null {
  if (!isFilled(pricing.vanaf)) return null;

  const bedragLabel = formatEuroInline(pricing.vanaf);

  return {
    prefix: pricing.prefix,
    bedrag: pricing.vanaf,
    bedragLabel,
    eenheid: pricing.eenheid,
    zin: `${pricing.prefix} ${bedragLabel} ${pricing.eenheid}`,
  };
}
