import { aiAutomatisering } from "@/content/landings/ai-automatisering";
import { formatEuroInline } from "@/lib/format";

/**
 * Hero-floater: prijsanker en doorlooptijd van AI-automatisering. Alle tekst
 * komt uit de landingspagina, waar deze waarden als vast gegeven staan; vervalt
 * de belofte daar, dan verandert deze kaart mee (zie docs/cards-plan.md,
 * kaart 3).
 */
export function PricingCard() {
  const { hero, prijs } = aiAutomatisering;

  return (
    <div className="hf-card">
      <p className="hf-card__label">{hero.eyebrow}</p>
      <p className="hf-price">
        <span className="hf-price__prefix">{prijs.anker.prefix}</span>
        <span className="hf-price__amount tabular-nums">{formatEuroInline(prijs.anker.bedrag)}</span>
        <span className="hf-price__unit">{prijs.anker.eenheid}</span>
      </p>
      <p className="hf-card__foot">
        <span className="hf-dot" aria-hidden="true" />
        {prijs.doorlooptijd}
      </p>
    </div>
  );
}
