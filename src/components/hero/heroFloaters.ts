import type { ComponentType } from "react";
import { ClientsCard, PricingCard } from "./floaters";

export type HeroFloater = {
  /** Sluit aan op de .hero-floater--* regels in globals.css. */
  key: string;
  Component: ComponentType;
  /** Parallax-factor, 0.15 - 0.7. Wordt als data-speed op de laag gezet. */
  speed: number;
};

/**
 * Alleen kaarten met een bron (zie docs/cards-plan.md): voor wie we bouwden en
 * wat AI-automatisering kost en hoe snel (prijs uit content/pricing.ts). Diagonaal in balans: clients linksboven, pricing
 * rechtsonder, het arc-motief linksonder als tegengewicht. Tussen 1024 en
 * 1279px zakken beide kaarten naar de onderhoeken, onder 1024px verdwijnen ze.
 *
 * Het arc-motief staat los in Hero.tsx: het is decor, geen kaart.
 */
export const heroFloaters: readonly HeroFloater[] = [
  { key: "clients", Component: ClientsCard, speed: 0.3 },
  { key: "pricing", Component: PricingCard, speed: 0.42 },
] as const;
