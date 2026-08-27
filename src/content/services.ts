export type ServiceVisual = "strategy" | "visual" | "platforms" | "website" | "mobile" | "development";

export const services = {
  eyebrow: "Werkwijze",
  heading: "Wat er gebeurt tussen kick-off en live",
  listLabel: "Stappen",
  items: [
    {
      name: "Procesanalyse",
      heading: "Procesanalyse",
      body: "We leggen vast welke stappen het proces nu heeft, welke daarvan regels volgen en hoeveel tijd elke stap kost.",
      visual: "strategy",
    },
    {
      name: "Flowontwerp",
      heading: "Flowontwerp",
      body: "Vijf stappen van signaal tot terugkoppeling, met per stap de beslissing die de agent zelf neemt en wat hij teruglegt.",
      visual: "visual",
    },
    {
      name: "Koppelingen",
      heading: "Koppelingen",
      body: "Mailbox, telefonie, CRM en administratie gaan aan de agent vast. Hij leest en schrijft in de systemen die je al hebt.",
      visual: "platforms",
    },
    {
      name: "Bouw",
      heading: "Bouw",
      body: "De flow wordt gebouwd op onze infrastructuur en draait eerst mee naast de mens die het werk nu doet.",
      visual: "website",
    },
    {
      name: "Meelopen",
      heading: "Meelopen",
      body: "De agent handelt af, een mens kijkt na. Elke correctie gaat terug in de flow tot het teruglegpercentage stabiel is.",
      visual: "mobile",
      video: {
        ariaLabel: "Een agent die een taak afhandelt en teruglegt bij een mens",
        poster: "/assets/services-mobile-apps-poster.svg",
        src: "",
      },
    },
    {
      name: "Beheer",
      heading: "Beheer",
      body: "Hosting, modelgebruik en toezicht lopen door. We meten wat de agent afhandelt en wat hij teruglegt.",
      visual: "development",
    },
  ],
} as const;
