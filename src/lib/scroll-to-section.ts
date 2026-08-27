import { getActiveLenis } from "@/lib/lenis";

/**
 * Hoogte van de vaste nav-wrapper in pixels. Zelfde getal als --nav-height in
 * src/styles/tokens.css; een sectie die daar niet voor corrigeert komt onder
 * de nav uit.
 */
export const NAV_OFFSET = 80;

/**
 * Scrollt naar een sectie met dezelfde offset als de nav hoog is. Levert false
 * als het anker niet op deze pagina staat, zodat de aanroeper de link gewoon
 * kan laten navigeren.
 *
 * Bij reduced motion draait er geen Lenis; dan doet de native scroll het werk,
 * zonder smooth-gedrag.
 */
export function scrollToSection(id: string): boolean {
  if (typeof document === "undefined") return false;

  const target = document.getElementById(id);
  if (!target) return false;

  const lenis = getActiveLenis();

  if (lenis) {
    lenis.scrollTo(target, { offset: -NAV_OFFSET });
    return true;
  }

  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET,
    behavior: "auto",
  });

  return true;
}
