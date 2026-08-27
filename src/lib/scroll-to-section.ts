import { getActiveLenis } from "@/lib/lenis";

/**
 * Hoogte van de vaste nav-wrapper in pixels. Zelfde getal als --nav-height in
 * src/styles/tokens.css; een sectie die daar niet voor corrigeert komt onder
 * de nav uit.
 */
export const NAV_OFFSET = 80;

/**
 * Scrollt naar een sectie en zet hem onder de nav. Levert false als het anker
 * niet op deze pagina staat, zodat de aanroeper de link gewoon kan laten
 * navigeren.
 *
 * Heeft de sectie een scroll-margin-top (#configurator, #roi), dan is dát de
 * afstand tot de bovenrand, net als bij een hash-link; anders NAV_OFFSET.
 * Het doel wordt absoluut gerekend met window.scrollY en als getal aan Lenis
 * gegeven. Een element-doel rekent Lenis namelijk tegen zijn eigen
 * geanimeerde stand, en die loopt achter als er net een native scroll is
 * geweest (scrollIntoView, toetsenbord) — dan landde de knop honderden pixels
 * te vroeg. Bovendien telt Lenis de scroll-margin dan zelf al mee, waardoor
 * de offset dubbel meetelde en de sectie 80px te laag stond.
 *
 * Bij reduced motion draait er geen Lenis; dan doet de native scroll het werk,
 * zonder smooth-gedrag.
 */
export function scrollToSection(id: string): boolean {
  if (typeof document === "undefined") return false;

  const target = document.getElementById(id);
  if (!target) return false;

  const margin = Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
  const top = target.getBoundingClientRect().top + window.scrollY - (margin > 0 ? margin : NAV_OFFSET);

  const lenis = getActiveLenis();

  if (lenis) {
    lenis.scrollTo(top);
    return true;
  }

  window.scrollTo({ top, behavior: "auto" });

  return true;
}
