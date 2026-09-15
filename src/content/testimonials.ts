/**
 * Testimonials op de homepage.
 *
 * Regel: alleen echte quotes die iemand buiten JUNO kan nagaan. Elke quote
 * heeft een openbare bron (Google-review, LinkedIn-aanbeveling of een
 * gepubliceerde case met toestemming) en de naam, rol en het bedrijf zoals de
 * klant die zelf gebruikt. Geen voorbeeldnamen, geen verzonnen bedrijven, geen
 * sterrenscores zonder platform.
 *
 * Aanzetten: voeg een `Testimonial` toe aan `items`. De sectie rendert zodra er
 * minstens één complete quote met een https-bron staat; een item zonder geldige
 * bron wordt overgeslagen.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Openbare https-URL waar de quote te verifiëren is. */
  sourceUrl: `https://${string}`;
};

export const testimonials = {
  eyebrow: "Testimonials",
  heading: "Wat klanten zeggen",
  sourceLabel: "Bron",
  items: [] as readonly Testimonial[],
} as const;

/** Alleen quotes die compleet zijn en een geldige https-bron hebben. */
export function verifiableTestimonials(items: readonly Testimonial[]): readonly Testimonial[] {
  return items.filter((item) => {
    if (!item.quote.trim() || !item.name.trim() || !item.company.trim()) return false;
    try {
      return new URL(item.sourceUrl).protocol === "https:";
    } catch {
      return false;
    }
  });
}
