/**
 * Positionering: één bron voor alle tekst en getallen van de herpositionering.
 *
 * De regel achter dit bestand: geen enkel cijfer op de site dat niet uit een
 * bron komt. Een waarde die `null` is, rendert niet — er komt geen placeholder
 * voor in de plaats en de omliggende sectie valt weg als er niets overblijft.
 * Componenten in src/components/sections/ bevatten daarom geen eigen getallen.
 */

import { roi } from "@/content/agency";
import { WEEKS_PER_MONTH } from "@/lib/roi-model";

/** Anker van de AgentConfigurator; de enige CTA-bestemming op de site. */
export const CONFIGURATOR_ID = "configurator";

/**
 * Maandkosten van een mens die hetzelfde werk doet, afgeleid van het
 * ROI-model: de standaarduren per week tegen het standaarduurtarief. Geen
 * meting, maar een som uit een model dat op de site zelf te controleren is —
 * daarom staat de rekenregel als bronvermelding onder de claim.
 */
const humanPerMonth = Math.round(
  roi.fields.hours.default * WEEKS_PER_MONTH * roi.fields.rate.default,
);

export const positioning = {
  /** De missie. Staat als H1 in de hero en als kop boven de CtaBanner. */
  mission: {
    eyebrow: "AI-medewerkers voor het Nederlandse mkb",
    heading: "In 2030 draait elk Nederlands bedrijf op AI-medewerkers.",
    line: "Wij bouwen ze.",
  },

  /**
   * Het mechanisme als cijfer, niet als redenering. `agentPerMonth` is de
   * productprijs en blijft null tot die vaststaat; zolang één van de twee
   * bedragen ontbreekt rendert de hele regel niet. Een halve vergelijking is
   * geen vergelijking.
   */
  mechanism: {
    agentPerMonth: null as number | null,
    humanPerMonth,
    agentTemplate: "Een AI-medewerker: {price} per maand.",
    humanTemplate: "Een mens voor hetzelfde werk: {price}.",
    source: `Gerekend met ${roi.fields.hours.default} uur per week tegen ${roi.fields.rate.default} euro per uur, de waarden uit de calculator op deze pagina.`,
  },

  /** Fysica-claim onder de knop in de hero. */
  physics:
    "Elk proces dat regels volgt, kan vandaag een agent doen. De enige vraag is hoe snel jij het bouwt.",

  /** Eén CTA op de hele site: nav, hero, sticky pill, kaarten en banner. */
  cta: {
    label: "Configureer je medewerker",
    /** Onder 1024px past het volledige label niet in de nav-shell. */
    shortLabel: "Configureer",
    href: `/#${CONFIGURATOR_ID}`,
    targetId: CONFIGURATOR_ID,
    ariaLabel: "Naar de configurator",
  },

  /**
   * Garantieregel onder elke primaire knop. Staat uit tot de belofte hard is;
   * met `enabled: false` rendert er niets, geen grijze variant.
   */
  guarantee: {
    enabled: false,
    text: "Live in 14 dagen, anders gratis.",
  },

  /**
   * Drie cijfers onder de hero. Staat uit tot /api/metrics een bron heeft; met
   * `enabled: false` rendert de sectie niet. Zie ook src/app/api/metrics.
   */
  liveCounters: {
    enabled: false,
    ariaLabel: "Cijfers uit de productie",
    metrics: [
      { key: "agentsInProduction", label: "agents in productie", suffix: "" },
      { key: "hoursSavedThisMonth", label: "uren bespaard deze maand", suffix: "u" },
      { key: "daysToLive", label: "dagen van kick-off tot live", suffix: "" },
    ],
  },

  /**
   * Drie producten met een naam. Prijzen blijven null tot ze vaststaan; de
   * kaart toont dan "Prijs op aanvraag" in dezelfde typografie, geen €0 en
   * geen "vanaf €—". De middelste kaart staat uitgelicht.
   */
  products: {
    eyebrow: "Producten",
    heading: "Drie AI-medewerkers",
    intro: "Elk neemt één deel van het werk over. Je begint met er één.",
    priceOnRequest: "Prijs op aanvraag",
    priceSuffix: "per maand",
    ctaTemplate: "Configureer {naam}",
    bulletLabels: {
      takesOver: "Neemt over",
      delivers: "Levert op",
      runsOn: "Draait op",
    },
    items: [
      {
        slug: "receptionist",
        name: "Receptionist",
        domain: "inbound",
        line: "Vangt binnenkomende vragen, mail en telefoon.",
        takesOver: "De eerste lijn op mail, formulieren en telefoon.",
        delivers: "Een beantwoord bericht, of een taak met context in je systeem.",
        runsOn: "Onze infrastructuur, gekoppeld aan je mailbox en telefonie.",
        pricePerMonth: null as number | null,
        featured: false,
      },
      {
        slug: "hunter",
        name: "Hunter",
        domain: "outbound",
        line: "Zoekt leads, verrijkt ze, schrijft de eerste mail.",
        takesOver: "Lijsten bouwen, gegevens opzoeken, het eerste contact schrijven.",
        delivers: "Een verrijkte lead met een concept-mail die klaarstaat.",
        runsOn: "Onze infrastructuur, gekoppeld aan je CRM en mailserver.",
        pricePerMonth: null as number | null,
        featured: true,
      },
      {
        slug: "operator",
        name: "Operator",
        domain: "backoffice",
        line: "Verwerkt documenten, werkt systemen bij, rapporteert.",
        takesOver: "Documenten uitlezen, velden overtypen, rapportages vullen.",
        delivers: "Een geboekte regel in je systeem en een rapport met de afwijkingen.",
        runsOn: "Onze infrastructuur, gekoppeld aan je administratie.",
        pricePerMonth: null as number | null,
        featured: false,
      },
    ],
  },

  /**
   * Het bewijs: JUNO draait zelf op agents. Cijfers komen uit dezelfde
   * metrics-route als LiveCounters en volgen dezelfde faalregels.
   */
  factoryStatus: {
    eyebrow: "Eigen productie",
    heading: "Hoe JUNO zichzelf runt",
    intro:
      "We bouwen agents met agents. Wat hieronder staat draait vandaag, in onze eigen productie.",
    metrics: [
      { key: "agentTasksToday", label: "taken door agents vandaag", suffix: "" },
      { key: "mailsWritten", label: "mails geschreven", suffix: "" },
      { key: "leadsEnriched", label: "leads verrijkt", suffix: "" },
      { key: "humanHoursSavedThisWeek", label: "uren mens bespaard deze week", suffix: "u" },
    ],
    stackLabel: "Waar het op draait",
    stack: [
      { name: "Claude", line: "Leest, schrijft en beslist in elke agent." },
      { name: "Supabase", line: "Database achter de leads en de inschrijvingen." },
      { name: "Vercel", line: "Draait deze site en de API-routes erachter." },
      { name: "Next.js", line: "Eén codebase voor de pagina's en de routes." },
    ],
    link: {
      label: "Lees wat er misging",
      href: "/hoe-juno-zichzelf-runt",
    },
    /**
     * De uitgebreide versie op /hoe-juno-zichzelf-runt.
     *
     * `agents` is leeg. Per agent hoort hier te staan wat hij doet, hoe vaak
     * hij draait, wat er misging en wat dat opleverde — inclusief de
     * mislukkingen, want dat is het punt van de pagina. Die gegevens komen uit
     * onze eigen productie en die staat nergens vastgelegd, dus er valt niets
     * te vullen zonder het te verzinnen. De pagina toont zolang een eerlijke
     * lege staat.
     */
    page: {
      title: "Hoe JUNO zichzelf runt",
      intro:
        "We bouwen agents met agents. Hieronder staat per agent wat hij doet, hoe vaak hij draait en wat er misging.",
      metaDescription:
        "Per agent wat hij doet, hoe vaak hij draait en wat er misging. Inclusief de mislukkingen.",
      sections: {
        agents: "De agents",
        stack: "Waar het op draait",
      },
      fields: {
        cadence: "Draait",
        does: "Doet",
        failed: "Ging mis",
        result: "Leverde op",
      },
      empty:
        "De log per agent staat nog niet online. Hij komt er zodra we hem uit onze eigen productie kunnen halen; tot die tijd staat hier liever niets dan iets verzonnens.",
      agents: [] as readonly {
        name: string;
        does: string;
        cadence: string;
        failed: string;
        result: string;
      }[],
    },
  },

  /** Wat we niet doen. Drie regels, groot gezet, geen visual. */
  notDoing: {
    ariaLabel: "Wat we niet doen",
    lines: [
      "Geen strategiedeck.",
      "Geen zes maanden discovery.",
      "In week 1 staat er iets dat werkt.",
    ],
    support:
      "In week 1 kiezen we één proces, bouwen we de flow en laten we hem op je eigen data draaien.",
  },

  /** De build-log. Tabel en API blijven die van de digest. */
  buildLog: {
    eyebrow: "Build-log",
    heading: "Wekelijkse build-log",
    body: "Wat live ging, wat brak en wat we eruit leerden.",
    failures: "De mislukkingen staan er ook in. Dat is het verschil met een nieuwsbrief.",
    footnote: "Elke week. Afmelden kan met een klik in elke mail.",
  },

  /** Onderaan elke pagina, onder de footerkolommen. */
  certification: {
    template: "{count} {label}",
  },
} as const;

export type Product = (typeof positioning.products.items)[number];
