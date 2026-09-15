import { aiAutomatisering } from "@/content/landings/ai-automatisering";
import { priceAnchor } from "@/content/pricing";
import { type Fillable, TBD } from "@/lib/tbd";

const { prijs } = aiAutomatisering;
/** De prijszin uit content/pricing.ts, of undefined zolang de prijs TBD is. */
const prijsZin = priceAnchor()?.zin;

export type FaqItem = {
  id: string;
  question: string;
  /** TBD tot JUNO het antwoord bevestigt; zo'n vraag rendert niet. */
  answer: Fillable;
};

/**
 * Homepage-FAQ. Prijs (content/pricing.ts), doorlooptijd en onderhoud komen uit
 * de vastgelegde gegevens van AI-automatisering, niet overtypen.
 */
export const faq = {
  eyebrow: "Vragen",
  heading: "Veelgestelde vragen",
  items: [
    {
      id: "faq-1",
      question: "Hoe snel kan een nieuw project starten?",
      answer: "De meeste projecten beginnen met een korte kennismaking, een afgebakende briefing en een vaste startdatum.",
    },
    {
      id: "faq-2",
      question: "Wat hebben jullie nodig voordat het ontwerp begint?",
      answer: "Een helder doel, informatie over je doelgroep, het merkmateriaal dat er al is en eventuele beperkingen van je product. Dat is genoeg voor een eerste versie.",
    },
    {
      id: "faq-3",
      question: "Past deze werkwijze bij een team dat net begint?",
      answer: "Ja. De werkwijze is bewust compact: we nemen beslissingen op basis van het risico bij livegang en wat we al weten.",
    },
    {
      id: "faq-4",
      question: "Doen jullie na het ontwerp ook de bouw?",
      answer: "Ja. De bouw kan de productieklare frontend, animatie, meetpunten voor analytics en overdrachtsdocumentatie voor doorontwikkeling omvatten.",
    },
    {
      id: "faq-5",
      question: "Hoe maken jullie een begroting?",
      answer: "Een begroting hangt af van het aantal pagina's, de complexiteit van het product, hoe ver de teksten klaar zijn, de hoeveelheid animatie en de koppelingen die nodig zijn.",
    },
    {
      id: "faq-6",
      question: "Wordt elke sectie op maat gebouwd?",
      answer: "Het systeem van bouwblokken is herbruikbaar, maar elke sectie stemmen we af op het verhaal van je product en het doel van de pagina.",
    },
    {
      id: "faq-7",
      question: "Kunnen we ons bestaande merkmateriaal gebruiken?",
      answer: "Bestaande typografie, kleuren en logobestanden nemen we mee, zolang ze passen bij de richting die je op wilt.",
    },
    {
      id: "faq-8",
      question: "Wat gebeurt er na de livegang?",
      answer: "Je krijgt een overdracht met meetnotities, technische opruimpunten en een lijst met verbeteringen voor de volgende ronde.",
    },
    {
      id: "faq-9",
      question: "Wat kost een project?",
      answer: [
        prijsZin
          ? `Een AI-automatisering kost ${prijsZin.charAt(0).toLowerCase()}${prijsZin.slice(1)}, vooraf afgebakend: je weet voordat we beginnen wat er gebouwd wordt en wat het kost.`
          : "Elke opdracht bakenen we vooraf af: je weet voordat we beginnen wat er gebouwd wordt en wat het kost.",
        "Voor andere diensten maken we na de kennismaking een begroting.",
      ].join(" "),
    },
    {
      id: "faq-10",
      question: "Hoe lang duurt het voordat het live staat?",
      answer: `${prijs.doorlooptijd} Voor websites en andere trajecten leggen we de planning vast voordat we gaan bouwen.`,
    },
    {
      id: "faq-11",
      question: "Hoe loopt het onderhoud na de oplevering?",
      answer:
        "Bij AI-automatisering trainen we je team op locatie, met jullie eigen werk als lesmateriaal. Daarna kijken we elke maand wat er draait en wat beter kan.",
    },
    {
      id: "faq-12",
      question: "Van wie is de code?",
      answer: TBD,
    },
    {
      id: "faq-13",
      question: "Wat als het niet werkt zoals afgesproken?",
      answer: TBD,
    },
  ] satisfies FaqItem[],
} as const;
