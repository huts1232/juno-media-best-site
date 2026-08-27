"use client";

import { usePathname } from "next/navigation";
import { useCallback, type MouseEvent } from "react";
import { positioning } from "@/content/positioning";
import { scrollToSection } from "@/lib/scroll-to-section";

/** Querysleutel voor het voorgevulde product. `p` is al bezet door de calculator. */
export const PRODUCT_PARAM = "prod";

/**
 * De configurator zit al gemount op de homepage, dus een parameterwissel via
 * history.replaceState bereikt hem niet: useSearchParams merkt dat niet op.
 * Dit event doet dat wel, zonder navigatie en zonder scrollsprong.
 */
export const PRODUCT_EVENT = "juno:configure-product";

/**
 * Eén CTA-bestemming voor de hele site. Op de homepage scrollt de knop naar de
 * configurator; op elke andere pagina laat hij Next navigeren naar
 * /#configurator, waar de configurator zich uit de URL seedt.
 *
 * Modifier-kliks (nieuw tabblad, middenklik) blijven een gewone navigatie: die
 * onderscheppen zou de bezoeker een tabblad afpakken.
 */
export function useConfiguratorCta(productSlug?: string) {
  const pathname = usePathname();

  const href = productSlug
    ? `/?${PRODUCT_PARAM}=${encodeURIComponent(productSlug)}#${positioning.cta.targetId}`
    : positioning.cta.href;

  const onClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (pathname !== "/") return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.button !== 0) return;

      if (productSlug) {
        const url = new URL(window.location.href);
        url.searchParams.set(PRODUCT_PARAM, productSlug);
        url.hash = "";
        window.history.replaceState(null, "", url);
        window.dispatchEvent(new CustomEvent(PRODUCT_EVENT, { detail: productSlug }));
      }

      if (scrollToSection(positioning.cta.targetId)) event.preventDefault();
    },
    [pathname, productSlug],
  );

  return { href, onClick };
}
