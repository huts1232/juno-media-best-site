/** Weergavehelpers. Nederlandse notatie. */

const numberFormat = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 0 });

/** Zonder spatie na het teken, zoals in lopende tekst: 950 -> "€950". */
export function formatEuroInline(value: number): string {
  return `€${numberFormat.format(Math.round(value))}`;
}
