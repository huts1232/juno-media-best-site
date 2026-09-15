import { aiAutomatisering } from "@/content/landings/ai-automatisering";
import { priceAnchor } from "@/content/pricing";

/**
 * Hero-floater: prijsanker en doorlooptijd van AI-automatisering. De prijs komt
 * uit content/pricing.ts, de doorlooptijd uit de landingspagina (zie
 * docs/cards-plan.md, kaart 3). Zolang de prijs TBD is, toont de kaart alleen
 * de doorlooptijd.
 */
export function PricingCard() {
  const { hero, prijs } = aiAutomatisering;
  const anker = priceAnchor();

  return (
    <div className="hf-card">
      <p className="hf-card__label">{hero.eyebrow}</p>
      {anker ? (
        <p className="hf-price">
          <span className="hf-price__prefix">{anker.prefix}</span>
          <span className="hf-price__amount tabular-nums">{anker.bedragLabel}</span>
          <span className="hf-price__unit">{anker.eenheid}</span>
        </p>
      ) : null}
      <p className="hf-card__foot">
        <span className="hf-dot" aria-hidden="true" />
        {prijs.doorlooptijd}
      </p>
    </div>
  );
}
