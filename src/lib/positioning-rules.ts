/**
 * Regels achter src/content/positioning.ts die het waard zijn om te testen:
 * welke missieregels renderen, en welke stats een bron hebben. Puur en zonder
 * imports, zodat `node --test` ze direct draait.
 */

/** Plaatshouder in een missieregel voor de maandprijs van een agent. */
export const PRICE_TOKEN = "{prijs}";

/**
 * Regels met {prijs} vallen weg zolang de prijs null is; is hij er wel, dan
 * wordt hij ingevuld. Regels zonder plaatshouder blijven altijd staan. Geen
 * "€—" en geen "€0": een regel zonder bedrag is geen regel.
 */
export function resolveSubLines(
  lines: readonly string[],
  price: number | null,
  format: (value: number) => string,
): string[] {
  return lines.flatMap((line) => {
    if (!line.includes(PRICE_TOKEN)) return [line];
    if (price === null) return [];
    return [line.split(PRICE_TOKEN).join(format(price))];
  });
}

type StatLike = {
  value: number | null;
  source: string | null;
  asOf: string | null;
};

export type SourcedStat<T extends StatLike> = T & {
  value: number;
  source: string;
  asOf: string;
};

/**
 * Een stat rendert alleen met een eindige waarde, een bron-URL én een
 * peildatum. Ontbreekt er één, dan valt de regel weg — er komt geen
 * placeholder voor in de plaats.
 */
export function withSource<T extends StatLike>(stats: readonly T[]): SourcedStat<T>[] {
  return stats.filter(
    (stat): stat is SourcedStat<T> =>
      typeof stat.value === "number" &&
      Number.isFinite(stat.value) &&
      typeof stat.source === "string" &&
      stat.source.length > 0 &&
      typeof stat.asOf === "string" &&
      stat.asOf.length > 0,
  );
}
