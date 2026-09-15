import { clientLogos } from "@/content/clients";

/** Kleuren voor de initialen, op volgorde; herhaalt bij meer klanten. */
const AVATAR_COLORS = [
  { background: "#015C92", color: "#ffffff" },
  { background: "#43B1D6", color: "#0a1b2a" },
  { background: "#0a1b2a", color: "#ffffff" },
] as const;

/**
 * Hero-floater: voor wie we gebouwd hebben. Namen uit content/clients.ts, dus
 * dezelfde bron als de logostrip onder de hero. Bewust zonder aantal of
 * cijfer: dat staat pas op de kaart als het geteld en bevestigd is (zie
 * docs/cards-plan.md, kaart 1).
 */
export function ClientsCard() {
  return (
    <div className="hf-card">
      <p className="hf-card__label">{clientLogos.heroCardLabel}</p>
      <ul className="hf-clients">
        {clientLogos.items.map((client, index) => {
          const colors = AVATAR_COLORS[index % AVATAR_COLORS.length];
          return (
            <li key={client.name} className="hf-clients__item">
              <span className="hf-avatar" style={colors}>
                {client.name.charAt(0)}
              </span>
              <span className="hf-clients__name">{client.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
