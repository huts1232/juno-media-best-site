import { positioning } from "@/content/positioning";

/**
 * De lijsten die nu leeg zijn houden hun vorm, zodat de pagina's blijven
 * bouwen en er alleen inhoud bij hoeft zodra die er is. Een lege array is een
 * eerlijke lege staat; een gevulde array met verzonnen waarden is dat niet.
 */
type Article = {
  title: string;
  category: string;
  date: string;
  href: string;
  accent: string;
};

type StatItem = {
  value: string;
  label: string;
  badge:
    | { kind: "pill"; label: string }
    | { kind: "trend"; label: string }
    | { kind: "avatars"; label: string; initials: readonly string[] };
};

type NumberItem = { value: string; label: string };

export const site = {
  locale: "nl",
  /** Basis voor sitemap en canonieke URL's. Zet NEXT_PUBLIC_SITE_URL in de omgeving. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://junomedia.nl",
  metadata: {
    title: "JUNO Media — AI-medewerkers voor het Nederlandse mkb",
    description:
      "We bouwen AI-medewerkers die inbound, outbound en backoffice overnemen. Stel er zelf een samen en zie wat het kost.",
  },
  brand: {
    name: "Juno Media",
    href: "/",
  },
  navLabels: {
    primary: "Primaire navigatie",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    social: "Social links",
  },
  navigation: [
    { label: "Cases", href: "/cases" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Over ons", href: "/over-ons" },
  ],
  primaryCta: { label: positioning.cta.label, href: positioning.cta.href },
  socialLinks: [
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "X", href: "https://x.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
  pages: {
    home: {
      eyebrow: positioning.mission.eyebrow,
      title: positioning.mission.heading,
      intro: positioning.mission.line,
      hero: {
        eyebrow: positioning.mission.eyebrow,
        /** De missiezin, per regel gesplitst voor de woordreveal. */
        titleLines: ["In 2030 draait elk Nederlands", "bedrijf op AI-medewerkers."],
        line: positioning.mission.line,
        video: {
          ariaLabel: "Beeld van een agent die een melding afhandelt",
          poster: "/assets/hero-showreel-poster.svg",
          src: "",
        },
        scrollLabel: "Scroll",
      },
      showreel: {
        ariaLabel: "JUNO Media showreel",
        poster: "/assets/showreel-poster.svg",
        src: "",
        lockup: {
          eyebrow: "Showreel",
          title: "Agents die vandaag draaien",
        },
      },
      statement: {
        text: "We nemen één proces per keer over, bouwen het in veertien dagen en laten het op je eigen data draaien.",
      },
      /**
       * NIET RENDEREN — de waarden hieronder komen uit geen enkele bron.
       * StatsCards staat sinds de herpositionering niet meer op de homepage.
       * Zet deze sectie pas terug als elk cijfer een meting heeft.
       */
      stats: {
        heading: "Studio stats",
        items: [] as readonly StatItem[],
      },
      stages: {
        heading: "Zo loopt een traject",
        items: [
          {
            title: "Kiezen",
            body: "We kiezen één proces met vaste stappen en veel herhaling, en leggen vast wat de agent moet kunnen.",
            result: "Uitkomst: één afgebakend proces",
            link: { label: "Bekijk details", href: "/services" },
          },
          {
            title: "Bouwen",
            body: "We bouwen de flow, koppelen de systemen en laten hem meelopen naast de mens die het werk nu doet.",
            result: "Uitkomst: werkende flow op eigen data",
            link: { label: "Bekijk details", href: "/services" },
          },
          {
            title: "Live",
            body: "De agent draait zelf, wij meten wat hij afhandelt en wat hij teruglegt, en sturen daarop bij.",
            result: "Uitkomst: live agent en een meetpunt",
            link: { label: "Bekijk details", href: "/services" },
          },
        ],
      },
      /**
       * NIET RENDEREN — dit zijn verzonnen bedrijfsnamen. LogoMarquee staat
       * sinds de herpositionering niet meer op de homepage.
       */
      logoMarquee: {
        ariaLabel: "Klanten",
        items: [] as readonly { name: string }[],
      },
      /**
       * NIET RENDEREN — verzonnen artikelen met verzonnen datums. News staat
       * sinds de herpositionering niet meer op de homepage; de build-log is
       * de plek waar dit echt gaat komen.
       */
      news: {
        eyebrow: "Build-log",
        heading: "Wat we deze week bouwden",
        viewMore: { label: "Bekijk meer", href: "/blog" },
        ariaLabel: "Laatste berichten",
        items: [] as readonly Article[],
      },
      ctaBanner: {
        statement: positioning.mission.heading,
        support: positioning.mission.line,
        primary: { label: positioning.cta.label, href: positioning.cta.href },
      },
    },
    cases: {
      eyebrow: "Cases",
      title: "Werk dat draait",
      intro: "Elke case opent met het cijfer dat hij verzette.",
      scrollLabel: "Scroll",
    },
    services: {
      eyebrow: "Services",
      title: "Wat we bouwen",
      intro: "Drie AI-medewerkers en het werk eromheen om ze te laten draaien.",
    },
    blog: {
      eyebrow: "Build-log",
      title: "Wat live ging, wat brak",
      intro: "Elke week wat we bouwden, wat er misging en wat dat opleverde.",
      articlesLabel: "Berichten",
      readLabel: "Lees verder",
      /** NIET RENDEREN — verzonnen artikelen. Vul dit met echte build-logs. */
      articles: [] as readonly Article[],
    },
    about: {
      eyebrow: "Over ons",
      title: "Wie dit bouwt",
      intro: "Een klein team dat agents bouwt met agents.",
      anchorsLabel: "Over ons secties",
      anchors: [
        { label: "Missie", href: "#mission" },
        { label: "Werkwijze", href: "#values" },
      ],
      /** NIET RENDEREN — de waarden hieronder komen uit geen enkele bron. */
      numbers: {
        eyebrow: "Cijfers",
        heading: "Cijfers",
        items: [] as readonly NumberItem[],
      },
      mission: {
        eyebrow: "Missie",
        heading: positioning.mission.heading,
        body: "Elk proces dat regels volgt, kan vandaag een agent doen. Wij bouwen die agents voor het Nederlandse mkb, in veertien dagen, op onze eigen infrastructuur.",
      },
      values: {
        eyebrow: "Werkwijze",
        heading: "Hoe we werken",
        items: [
          {
            title: "Eén proces tegelijk",
            body: "We beginnen bij het proces dat de meeste uren kost, niet bij een plan voor alles.",
          },
          {
            title: "Bouwen voor praten",
            body: "In week 1 staat er iets dat draait op je eigen data. Daarna beslis je verder.",
          },
          {
            title: "Meten wat hij doet",
            body: "We leggen vast wat de agent afhandelt en wat hij teruglegt bij een mens.",
          },
        ],
      },
      /** NIET RENDEREN — verzonnen klantnamen. */
      clients: {
        eyebrow: "Klanten",
        heading: "Klanten",
        items: [] as readonly string[],
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Stel je vraag",
      intro: "Vertel welk proces de meeste tijd kost. Je hoort binnen een werkdag wat een agent ervoor kost.",
      form: {
        ariaLabel: "Aanvraag",
        submitLabel: "Verstuur aanvraag",
        success: "Dank je. Je hoort binnen een werkdag van ons.",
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
            placeholder: "Kies een budgetrange",
            options: ["€5k-€10k", "€10k-€25k", "€25k-€50k", "€50k+"],
          },
          message: {
            label: "Bericht",
            placeholder: "Welk proces kost de meeste tijd?",
          },
        },
        errors: {
          name: "Vul je naam in.",
          email: "Vul een geldig e-mailadres in.",
          budget: "Kies een budgetrange.",
          message: "Vertel kort welk proces het betreft.",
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
        title: "Producten",
        links: [
          { label: "Receptionist", href: positioning.cta.href },
          { label: "Hunter", href: positioning.cta.href },
          { label: "Operator", href: positioning.cta.href },
        ],
      },
      {
        title: "Use cases",
        links: [
          { label: "Vastgoed", href: "/use-cases/vastgoed" },
          { label: "E-commerce", href: "/use-cases/ecommerce" },
          { label: "Zorg", href: "/use-cases/zorg" },
          { label: "Installatie en techniek", href: "/use-cases/installatie" },
          { label: "Zakelijke dienstverlening", href: "/use-cases/zakelijk" },
        ],
      },
      {
        title: "JUNO",
        links: [
          { label: "Cases", href: "/cases" },
          { label: "Hoe JUNO zichzelf runt", href: "/hoe-juno-zichzelf-runt" },
          { label: "Build-log", href: "/blog" },
          { label: "Over ons", href: "/over-ons" },
        ],
      },
      {
        title: "Contact",
        links: [
          { label: "Email", href: "mailto:hello@junomedia.example" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
} as const;
