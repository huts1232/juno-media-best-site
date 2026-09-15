/**
 * Projectfases op de homepage. Eén lineaire flow met twee varianten: een
 * websitetraject en een AI-agenttraject. Beide varianten hebben dezelfde acht
 * stappen in dezelfde volgorde, zodat de toggle alleen de invulling wisselt en
 * de flow zelf niet verspringt. Geen doorlooptijden: die verschillen per
 * project en we noemen geen getal dat we niet waarmaken.
 */
export type PhaseVariant = "site" | "agents";

export type Phase = {
  title: string;
  body: string;
};

export const phases = {
  site: [
    {
      title: "Kennismaking",
      body: "We bespreken je doel, je doelgroep en wat de site moet opleveren.",
    },
    {
      title: "Plan",
      body: "Afbakening, planning en paginastructuur op papier, zodat helder is wat we bouwen.",
    },
    {
      title: "Ontwerp",
      body: "Uitstraling en de belangrijkste pagina's uitgewerkt, klaar voor jouw akkoord.",
    },
    {
      title: "In kaart brengen",
      body: "Content, koppelingen en technische eisen per pagina op een rij.",
    },
    {
      title: "Bouwen",
      body: "We bouwen de site snel en geschikt voor elk scherm, met animatie waar het iets toevoegt.",
    },
    {
      title: "Reviewgesprek",
      body: "We lopen de site samen door op een testomgeving.",
    },
    {
      title: "Feedback",
      body: "We verwerken jouw punten en controleren alles opnieuw.",
    },
    {
      title: "Oplevering",
      body: "Livegang en overdracht, zodat je zelf verder kunt.",
    },
  ],
  agents: [
    {
      title: "Kennismaking",
      body: "We bespreken welk proces de meeste tijd kost en wat een agent daarvan kan overnemen.",
    },
    {
      title: "Plan",
      body: "Afbakening, randvoorwaarden en wanneer het werkt, vastgelegd voordat er iets gebouwd wordt.",
    },
    {
      title: "Uitwerking",
      body: "De flow van de agent uitgeschreven: stappen, beslismomenten en uitzonderingen.",
    },
    {
      title: "In kaart brengen",
      body: "Systemen, data en koppelingen die de agent nodig heeft op een rij.",
    },
    {
      title: "Bouwen",
      body: "We bouwen de agent en testen hem op jouw eigen data.",
    },
    {
      title: "Reviewgesprek",
      body: "We laten de agent samen draaien op echte voorbeelden uit je proces.",
    },
    {
      title: "Feedback",
      body: "We verwerken je bevindingen en scherpen de regels van de agent aan.",
    },
    {
      title: "Oplevering",
      body: "De agent draait in je eigen processen, met overdracht en bewaking.",
    },
  ],
} as const satisfies Record<PhaseVariant, readonly Phase[]>;

export const phasesSection = {
  eyebrow: "Projectfases",
  heading: "Zo loopt een project",
  toggleLabel: "Type project",
  variants: [
    { id: "site", label: "Website" },
    { id: "agents", label: "AI-agents" },
  ] satisfies { id: PhaseVariant; label: string }[],
} as const;
