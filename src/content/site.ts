import { CASES_NAME } from "@/content/cases";

/** Merknaam. Enige bron voor het merksuffix in meta-titles en het Service-schema. */
export const brandName = "Juno Media";

/** Meta-title met merksuffix: "AI-automatisering | Juno Media". */
export function metaTitle(title: string) {
  return `${title} | ${brandName}`;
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
  primaryCta: { label: "Plan een gesprek", href: "/contact" },
  socialLinks: [
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "X", href: "https://x.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
  pages: {
    home: {
      eyebrow: "Juno Media",
      title: "Digitale lanceringen in startuptempo",
      intro: "Tijdelijke homepage voor de gefaseerde bouw.",
      hero: {
        titleLines: ["In 2030 draait elk bedrijf op", "AI-werknemers."],
        accentLineIndex: 1,
        video: {
          ariaLabel: "Juno Media in actie",
          poster: "/media/hero-poster.jpg",
          src: "/media/hero.mp4",
        },
        scrollLabel: "Scrol",
      },
      showreel: {
        ariaLabel: "Showreel van Juno Media",
        poster: "/assets/showreel-poster.svg",
        src: "",
        lockup: {
          eyebrow: "Showreel 2026",
          title: "Lanceringen die blijven groeien",
        },
      },
      stats: {
        heading: "Cijfers",
        items: [
          {
            value: "48+",
            label: "Opgeleverde lanceringen",
            badge: { kind: "pill", label: "Sinds 2019" },
          },
          {
            value: "96%",
            label: "Klantbehoud bij actieve partners",
            badge: { kind: "avatars", label: "4 partnerteams", initials: ["AB", "MK", "JD", "RS"] },
          },
          {
            value: "$12 mln",
            label: "Pijplijn beïnvloed door lanceringen",
            badge: { kind: "trend", label: "+34% op jaarbasis" },
          },
          {
            value: "7+",
            label: "Vaste lanceerteams",
            badge: { kind: "pill", label: "3 tijdzones" },
          },
        ],
      },
      ctaBanner: {
        statement: "Klaar voor een scherper digitaal systeem?",
        support: "Kom met een product, campagne of herpositionering, dan bepalen we samen de volgende gerichte stap.",
        primary: { label: "Start een project", href: "/contact" },
        secondary: { label: "Plan een gesprek", href: "/contact" },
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
        { label: "Cijfers", href: "#cijfers" },
        { label: "Missie", href: "#missie" },
        { label: "Waarden", href: "#waarden" },
        { label: "Klanten", href: "#klanten" },
      ],
      numbers: {
        eyebrow: "Cijfers",
        heading: "Compact team, meetbaar resultaat",
        items: [
          { value: "12+", label: "Gerichte sprints per kwartaal" },
          { value: "4", label: "Kerndisciplines in elk project" },
          { value: "96%", label: "Klantbehoud over lopende projecten" },
        ],
      },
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
      clients: {
        eyebrow: "Klanten",
        heading: "Klanten",
        items: ["Northline", "Forma Lab", "Atlas Grid", "Signal One", "Nova Works", "Brightpath"],
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Start een gericht gesprek over je project",
      intro: "Vertel kort wat je wilt bouwen, dan komen we bij je terug met een concrete volgende stap.",
      form: {
        ariaLabel: "Projectaanvraag",
        submitLabel: "Verstuur aanvraag",
        success: "Dank je. We nemen contact op met een gerichte volgende stap.",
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
    email: "hello@junomedia.example",
    location: "Amsterdam",
    copyright: "© 2026 Juno Media",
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
        links: [
          { label: "E-mail", href: "mailto:hello@junomedia.example" },
          { label: "Plan een gesprek", href: "/contact" },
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
