/**
 * Klantlogo's onder de hero.
 *
 * Regels: alleen klanten waarvoor we echt gebouwd hebben, geen voorbeeldmerken.
 * `src` is het pad onder /public. Ontbreekt het bestand, dan toont de strip de
 * naam als tekst en logt ClientLogos bij het renderen welk bestand ontbreekt.
 * `url` blijft null tot het adres door de klant is bevestigd. Dezelfde lijst
 * voedt de klantenkaart in de hero.
 */
export type Client = {
  name: string;
  src: string;
  alt: string;
  url: string | null;
};

export const clientLogos = {
  kicker: "Deze bedrijven bouwen al met ons",
  /** Label van de klantenkaart in de hero. */
  heroCardLabel: "Gebouwd voor",
  listLabel: "Klanten",
  items: [
    {
      name: "Batavorum",
      src: "/logos/batavorum.svg",
      alt: "Logo Batavorum",
      url: null,
    },
    {
      name: "VastgoedAI",
      src: "/logos/vastgoedai.svg",
      alt: "Logo VastgoedAI",
      url: null,
    },
  ] satisfies Client[],
} as const;
