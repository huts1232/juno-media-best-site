import { CASES_NAME } from "@/content/cases";
import { clientLogos } from "@/content/clients";
import { contact, emailHref, phoneHref } from "@/content/contact";
import { isFilled } from "@/lib/tbd";

/** Merknaam. Enige bron voor het merksuffix in meta-titles en het Service-schema. */
export const brandName = "Juno Media";

/** Meta-title met merksuffix: "AI-automatisering | Juno Media". */
export function metaTitle(title: string) {
  return `${title} | ${brandName}`;
}

/** Een link alleen als er een href is; anders niets. */
function optionalLink(label: string, href: string | null) {
  return href ? [{ label, href }] : [];
}

export const site = {
  locale: "nl",
  /** Basis voor sitemap en canonieke URL's. Zet NEXT_PUBLIC_SITE_URL in de omgeving. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://junomedia.nl",
  metadata: {
    title: "Juno Media | AI-agents, automatisering en websites",
    description:
      "Juno Media bouwt AI-agents, automatiseringen, dashboards, webshops en websites die werk overnemen dat nu bij je team ligt.",
  },
  brand: {
    name: brandName,
    href: "/",
  },
  navLabels: {
    primary: "Primaire navigatie",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    social: "Sociale media",
    home: "naar de homepage",
  },
  navigation: [
    { label: CASES_NAME, href: "/cases" },
    { label: "Diensten", href: "/diensten" },
    { label: "Blog", href: "/blog" },
    { label: "Over ons", href: "/over-ons" },
  ],
  /** "Plan een gesprek" opent de Calendly van JUNO; "Start een project" gaat naar /contact. */
  primaryCta: { label: "Plan een gesprek", href: contact.calendly },
  socialLinks: contact.socialLinks,
  pages: {
    home: {
      hero: {
        titleLines: ["In 2030 draait elk bedrijf op", "AI-werknemers."],
        accentLineIndex: 1,
        // Geen video: de hero toont de SVG-placeholder (zie Hero.tsx).
        scrollLabel: "Scrol",
      },
      ctaBanner: {
        statement: "Klaar voor een scherper digitaal systeem?",
        support: "Kom met een product, campagne of herpositionering, dan bepalen we samen de volgende gerichte stap.",
        primary: { label: "Start een project", href: "/contact" },
        secondary: { label: "Plan een gesprek", href: contact.calendly },
      },
    },
    cases: {
      eyebrow: CASES_NAME,
      title: "Wat we bouwden",
      intro: "Per klant de opgave, wat we bouwden en wat het opleverde.",
      scrollLabel: "Scrol",
    },
    blog: {
      eyebrow: "Blog",
      title: "Notities uit de studio",
      intro: "Tijdelijke intro voor de blogpagina.",
      articlesLabel: "Artikelen",
      readLabel: "Lees verder",
      articles: [
        {
          title: "Zo maken lanceerteams de waarde van hun product sneller duidelijk",
          category: "Strategie",
          date: "18 aug. 2026",
          dateTime: "2026-08-18",
          href: "/blog",
          accent: "var(--brand-light)",
        },
        {
          title: "Een praktische checklist voor animatie op conversiegerichte websites",
          category: "Animatie",
          date: "4 aug. 2026",
          dateTime: "2026-08-04",
          href: "/blog",
          accent: "#1f7fb8",
        },
        {
          title: "Wat je beslist voordat de bouw van een homepage begint",
          category: "Bouw",
          date: "21 jul. 2026",
          dateTime: "2026-07-21",
          href: "/blog",
          accent: "#ffffff",
        },
      ],
    },
    about: {
      eyebrow: "Over ons",
      title: "Een compact team voor ambitieuze lanceringen",
      intro: "Tijdelijke tekst voor de over-ons-pagina.",
      anchorsLabel: "Secties op deze pagina",
      anchors: [
        { label: "Missie", href: "#missie" },
        { label: "Waarden", href: "#waarden" },
        { label: "Klanten", href: "#klanten" },
      ],
      mission: {
        eyebrow: "Missie",
        heading: "Complexe lanceringen helder maken voordat ze snel gaan.",
        body: "Met strategie, ontwerp en bouw in één team maken we van een brede ambitie een gericht digitaal systeem, met minder gaten tussen de overdrachten.",
      },
      values: {
        eyebrow: "Waarden",
        heading: "Zo werken we",
        items: [
          {
            title: "Eerst duidelijkheid",
            body: "Elke pagina, animatie en component moet de volgende keuze van de bezoeker makkelijker maken.",
          },
          {
            title: "Korte rondes",
            body: "We houden feedbackrondes kort, zodat richting, tekst en code samen groeien.",
          },
          {
            title: "Kwaliteit bij livegang",
            body: "Snelheid, toegankelijkheid en onderhoudbaarheid horen vanaf de eerste versie bij het werk.",
          },
        ],
      },
      /** Zelfde lijst als de logostrip: alleen klanten waarvoor we echt gebouwd hebben. */
      clients: {
        eyebrow: "Klanten",
        heading: clientLogos.heroCardLabel,
        items: clientLogos.items.map((client) => client.name),
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Start een gericht gesprek over je project",
      intro: "Vertel kort wat je wilt bouwen, dan komen we bij je terug met een concrete volgende stap.",
      form: {
        ariaLabel: "Projectaanvraag",
        submitLabel: "Verstuur aanvraag",
        sendingLabel: "Bezig met versturen...",
        success: "Je aanvraag is verstuurd. We nemen contact op met een gerichte volgende stap.",
        honeypotLabel: "Laat dit veld leeg",
        /** Getoond als de server de aanvraag niet kon versturen; nooit een succes. */
        failure: {
          error: "Versturen lukte niet. Probeer het zo opnieuw, of plan direct een gesprek.",
          unavailable: "Het formulier werkt op dit moment niet. Plan direct een gesprek, dan spreken we elkaar zo.",
          rate: "Je hebt het formulier vaak achter elkaar verstuurd. Probeer het over een uur opnieuw, of plan direct een gesprek.",
          calendlyLabel: "Plan een gesprek",
          calendlyHref: contact.calendly,
        },
        fields: {
          name: {
            label: "Naam",
            placeholder: "Je naam",
          },
          email: {
            label: "E-mail",
            placeholder: "naam@bedrijf.nl",
          },
          company: {
            label: "Bedrijf",
            placeholder: "Bedrijfsnaam",
          },
          budget: {
            label: "Budget",
            placeholder: "Kies een budget",
            options: ["€5.000 tot €10.000", "€10.000 tot €25.000", "€25.000 tot €50.000", "Meer dan €50.000"],
          },
          message: {
            label: "Bericht",
            placeholder: "Vertel kort wat je wilt lanceren.",
          },
        },
        errors: {
          name: "Vul je naam in.",
          email: "Vul een geldig e-mailadres in.",
          company: "Houd de bedrijfsnaam korter.",
          budget: "Kies een budget.",
          message: "Vertel kort waar je hulp bij nodig hebt.",
        },
      },
    },
  },
  cookie: {
    message: "We gebruiken cookies om de site te verbeteren.",
    rejectLabel: "Weigeren",
    acceptLabel: "Accepteren",
    ariaLabel: "Cookievoorkeuren",
  },
  footer: {
    /** Null zolang het adres in content/contact.ts nog TBD is. */
    email: isFilled(contact.email) ? contact.email : null,
    copyright: `© 2026 ${contact.legalName}`,
    kvk: `KvK ${contact.kvk}`,
    columns: [
      {
        title: CASES_NAME,
        links: [
          { label: "Lanceringen", href: "/cases" },
          { label: "Platformen", href: "/cases" },
          { label: "Merken", href: "/cases" },
          { label: "Producten", href: "/cases" },
          { label: "Experimenten", href: "/cases" },
        ],
      },
      {
        title: "Diensten",
        links: [
          { label: "Strategie", href: "/diensten" },
          { label: "Huisstijl", href: "/diensten" },
          { label: "Websites", href: "/diensten" },
          { label: "Apps", href: "/diensten" },
          { label: "Ontwikkeling", href: "/diensten" },
        ],
      },
      {
        title: "Over ons",
        links: [
          { label: "Team", href: "/over-ons" },
          { label: "Missie", href: "/over-ons#missie" },
          { label: "Waarden", href: "/over-ons#waarden" },
          { label: "Klanten", href: "/over-ons#klanten" },
        ],
      },
      {
        title: "Contact",
        // Mail en telefoon verschijnen pas als ze in content/contact.ts zijn ingevuld.
        links: [
          ...optionalLink("E-mail", emailHref()),
          ...optionalLink("Bellen", phoneHref()),
          { label: "Plan een gesprek", href: contact.calendly },
        ],
      },
    ],
  },
  notFound: {
    eyebrow: "404",
    title: "Deze pagina bestaat niet (meer)",
    intro: "De link klopt niet of de pagina is verplaatst. Via de homepage vind je de weg terug.",
    cta: { label: "Naar de homepage", href: "/" },
  },
  error: {
    eyebrow: "Foutmelding",
    title: "Er ging iets mis",
    intro: "Aan onze kant liep iets vast. Probeer het opnieuw of ga terug naar de homepage.",
    retryLabel: "Opnieuw proberen",
    homeLabel: "Naar de homepage",
  },
} as const;
