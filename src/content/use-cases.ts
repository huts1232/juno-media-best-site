import { branches, type AgencyIcon, type BrancheSlug } from "./agency";

/**
 * Inhoud van /toepassingen en /toepassingen/[branche]. Naam, icoon en de zin over
 * wat de agent doet komen uit agency.ts, zodat de indexkaart en de detailpagina
 * niet uit elkaar kunnen lopen.
 *
 * Regel: beschrijf wat de agent doet, niet wat het oplevert. Geen cijfers,
 * doorlooptijden, percentages of ervaringsclaims zonder bron. Tot de pagina's
 * kloppen staan ze op noindex en buiten de sitemap.
 */
export type UseCase = {
  slug: BrancheSlug;
  title: string;
  intro: string;
  metaDescription: string;
  problems: readonly { title: string; body: string }[];
  solutions: readonly { title: string; body: string }[];
  flows: readonly { title: string; steps: readonly string[] }[];
  faq: readonly { question: string; answer: string }[];
  /**
   * Case-slugs uit content/cases.ts, alleen als de case echt in deze branche
   * valt. Leeg betekent: geen blok met cases op de pagina.
   */
  relatedCases: readonly string[];
};

export const useCasesIndex = {
  eyebrow: "Toepassingen",
  title: "AI-agents per branche",
  intro:
    "Per branche: waar het werk vastloopt, welke stappen een AI-agent kan overnemen en hoe zo'n flow eruitziet.",
  cta: "Bekijk de toepassing",
  sections: {
    problems: "Waar het vastloopt",
    solutions: "Wat de agent overneemt",
    flows: "Zo ziet dat eruit",
    faq: "Veelgestelde vragen",
    cases: "Werk uit dezelfde hoek",
    next: "Bespreek het voor jouw situatie",
  },
} as const;

export const useCases: readonly UseCase[] = [
  {
    slug: "vastgoed",
    title: "AI-agents voor vastgoedbeheer",
    intro:
      "Beheerders zijn veel tijd kwijt aan meldingen doorzetten, dossiers zoeken en huurders bijpraten. Een agent leest meldingen uit, zoekt de context erbij en zet de volgende stap klaar.",
    metaDescription:
      "Onderhoudsmeldingen, huurderscommunicatie en documentverwerking automatiseren met AI-agents. Zo ziet het proces eruit.",
    problems: [
      {
        title: "Meldingen komen overal binnen",
        body: "Mail, telefoon, WhatsApp en het portaal. Niemand weet welke melding het langst ligt.",
      },
      {
        title: "Elke melding begint met zoeken",
        body: "Welk contract, welke aannemer, wat is er vorig jaar gebeurd. Dat zoeken gebeurt bij elke melding opnieuw.",
      },
      {
        title: "Huurders bellen omdat ze niets horen",
        body: "Veel telefoontjes gaan over de status van iets dat al loopt.",
      },
      {
        title: "Dossiers lopen achter",
        body: "Vastleggen gebeurt aan het eind van de dag, of niet. Bij een geschil ontbreekt het spoor.",
      },
    ],
    solutions: [
      {
        title: "Melding uitlezen en indelen",
        body: "De agent haalt object, huurder en urgentie uit de tekst en zet de melding in de juiste categorie.",
      },
      {
        title: "Context erbij zoeken",
        body: "Contract, garantie en onderhoudshistorie worden opgehaald voordat er iemand naar kijkt.",
      },
      {
        title: "Zelf uitzetten en terugkoppelen",
        body: "Werkbon naar de vaste partij, bevestiging naar de huurder, afspraak in de agenda.",
      },
      {
        title: "Vastleggen zonder nawerk",
        body: "Elke stap komt met bron en tijdstip in het dossier te staan.",
      },
    ],
    flows: [
      {
        title: "Onderhoudsmelding",
        steps: [
          "Melding binnen",
          "Contract en historie ophalen",
          "Urgentie en categorie bepalen",
          "Werkbon naar monteur",
          "Huurder geïnformeerd",
        ],
      },
      {
        title: "Huurdersvraag",
        steps: [
          "Vraag binnen",
          "Dossier en afspraken ophalen",
          "Antwoord opstellen",
          "Verzenden of doorzetten",
          "Vastleggen in dossier",
        ],
      },
    ],
    faq: [
      {
        question: "Werkt dit met ons beheersysteem?",
        answer:
          "Ja. We koppelen op de API of, als die er niet is, op export en mail. De agent schrijft terug in het systeem dat je al gebruikt.",
      },
      {
        question: "Wat gebeurt er bij een spoedmelding?",
        answer:
          "Spoed herkent de agent aan de inhoud, niet aan een vinkje. Die meldingen gaan direct naar de dienstdoende partij en naar een mens.",
      },
      {
        question: "Blijft de huurder een mens spreken?",
        answer:
          "Altijd als hij dat wil. De agent handelt het standaardwerk af en zet alles wat afwijkt door met de context erbij.",
      },
      {
        question: "Hoe beginnen we?",
        answer:
          "Met één flow, bijvoorbeeld onderhoudsmeldingen. In een kennismakingsgesprek bekijken we welke stappen de agent kan overnemen en welke systemen hij daarvoor nodig heeft.",
      },
    ],
    relatedCases: ["vastgoedai"],
  },
  {
    slug: "ecommerce",
    title: "AI-agents voor e-commerce",
    intro:
      "Klantvragen, retouren en productdata zijn vaak hetzelfde werk in een andere jas. Een agent zoekt de gegevens op, stelt het antwoord of de actie op en legt het vast.",
    metaDescription:
      "Klantvragen, retouren, productteksten en campagnes automatiseren met AI-agents voor webshops. Zo ziet het proces eruit.",
    problems: [
      {
        title: "Veel tickets stellen dezelfde vraag",
        body: "Waar is mijn pakket, welke maat, wanneer weer op voorraad. Elke keer opnieuw opzoeken.",
      },
      {
        title: "Retouren raken veel systemen",
        body: "Beoordelen, label sturen, crediteren en voorraad bijwerken gebeurt op verschillende plekken.",
      },
      {
        title: "Nieuwe producten blijven liggen",
        body: "Teksten, specificaties en vertalingen zijn het knelpunt tussen inkoop en verkoop.",
      },
      {
        title: "Campagnes draaien op oude cijfers",
        body: "Marge en voorraad veranderen dagelijks, de biedingen niet.",
      },
    ],
    solutions: [
      {
        title: "Tickets beantwoorden met echte data",
        body: "De agent haalt order, verzending en voorraad op en antwoordt in jouw toon.",
      },
      {
        title: "Retour van aanmelding tot creditnota",
        body: "Beoordeling op basis van je eigen beleid, label en boeking in één doorloop.",
      },
      {
        title: "Productteksten die af zijn",
        body: "Specificaties erin, tekst en vertaling eruit, klaar voor controle in plaats van klaar om te schrijven.",
      },
      {
        title: "Campagnes bijsturen op marge",
        body: "Biedingen en teksten volgen voorraad en marge, met een rapport naar de marketeer.",
      },
    ],
    flows: [
      {
        title: "Klantvraag",
        steps: [
          "Ticket binnen",
          "Order en track en trace ophalen",
          "Antwoord opstellen",
          "Verzenden",
          "Vastgelegd bij de klant",
        ],
      },
      {
        title: "Retour",
        steps: [
          "Retour aangemeld",
          "Order en beleid ophalen",
          "Beoordeling",
          "Label en creditnota",
          "Voorraad bijgewerkt",
        ],
      },
    ],
    faq: [
      {
        question: "Werkt dit op Shopify?",
        answer:
          "De agent werkt via de API van je platform. Of dat Shopify of een ander systeem is, bekijken we in het kennismakingsgesprek.",
      },
      {
        question: "Antwoordt de agent in onze stijl?",
        answer:
          "We leggen je toon vast in richtlijnen en voorbeelden. Zolang je dat wilt, zie je elk antwoord voordat het verstuurd wordt.",
      },
      {
        question: "Wat als de agent het niet weet?",
        answer:
          "Dan gokt hij niet. Het ticket gaat naar een mens, met de opgezochte context erbij.",
      },
      {
        question: "Kan dit meerdere talen aan?",
        answer:
          "Ja. Taal wordt herkend uit het bericht; antwoord en productteksten volgen dezelfde taal.",
      },
    ],
    relatedCases: [],
  },
  {
    slug: "zorg",
    title: "AI-agents voor de zorg",
    intro:
      "Administratie is het deel van de zorg dat niemand koos. Een agent maakt verslagen, urgentiebepaling en declaraties klaar, de zorgverlener houdt het oordeel.",
    metaDescription:
      "Verslaglegging, intake, planning en declaraties ondersteunen met AI-agents in de zorg. Zo ziet het proces eruit en welke randvoorwaarden er gelden.",
    problems: [
      {
        title: "Verslagen schuiven door naar de avond",
        body: "Wat na het consult niet af is, schuift door naar na de dienst.",
      },
      {
        title: "Intakes zijn zelden compleet",
        body: "Een ontbrekende verwijzing of gegevens leveren extra rondes op voordat er iets kan.",
      },
      {
        title: "Planning valt elke dag om",
        body: "Uitval en spoed moeten handmatig worden opgevangen, meestal door dezelfde persoon.",
      },
      {
        title: "Declaraties komen terug",
        body: "Een verkeerde code wordt pas zichtbaar als de afkeur binnenkomt.",
      },
    ],
    solutions: [
      {
        title: "Verslag klaarzetten, niet vaststellen",
        body: "De agent structureert notities tot een concept in het juiste format. De zorgverlener tekent af.",
      },
      {
        title: "Intake compleet maken",
        body: "Ontbrekende stukken worden opgevraagd voordat de aanmelding op een wachtlijst belandt.",
      },
      {
        title: "Planning die zichzelf herstelt",
        body: "Bij uitval rekent de agent alternatieven door binnen jouw regels en bevestigt hij de verschuiving.",
      },
      {
        title: "Declaraties vooraf controleren",
        body: "Codes en tarieven worden getoetst voor het indienen; afwijkingen komen direct terug.",
      },
    ],
    flows: [
      {
        title: "Verslaglegging",
        steps: [
          "Notitie of opname",
          "Dossiercontext ophalen",
          "Verslag structureren",
          "Klaarzetten in dossier",
          "Zorgverlener akkoord",
        ],
      },
      {
        title: "Intake en urgentiebepaling",
        steps: [
          "Aanmelding binnen",
          "Gegevens en verwijzing ophalen",
          "Voorstel voor urgentie",
          "Afspraak ingepland",
          "Behandelaar geïnformeerd",
        ],
      },
    ],
    faq: [
      {
        question: "Hoe zit het met privacy en de AVG?",
        answer:
          "Dat leggen we vast voordat er iets gebouwd wordt: welke gegevens de agent ziet, waar ze verwerkt worden en hoe lang ze bewaard blijven.",
      },
      {
        question: "Neemt de agent beslissingen over zorg?",
        answer:
          "Nee. De agent bereidt voor en stelt voor; vaststellen doet altijd een bevoegde zorgverlener.",
      },
      {
        question: "Werkt dit met ons EPD?",
        answer:
          "De agent koppelt op de API of de export die je EPD biedt. Welke mogelijkheden jouw EPD heeft, bekijken we per situatie.",
      },
      {
        question: "Wat gebeurt er met opnames?",
        answer:
          "Alleen als je ze gebruikt. Ze worden verwerkt en daarna verwijderd volgens jouw bewaartermijn.",
      },
      {
        question: "Hoe voorkomen we fouten in verslagen?",
        answer:
          "Elk verslag verwijst naar de bron in de notitie. Wat de agent niet uit de bron kan halen, laat hij leeg in plaats van invullen.",
      },
    ],
    relatedCases: [],
  },
  {
    slug: "installatie",
    title: "AI-agents voor installatie en techniek",
    intro:
      "Offertes en werkbonnen zijn de flessenhals tussen buiten werken en factureren. Een agent zet ze klaar op basis van de aanvraag, de notitie van de monteur en je eigen prijslijst.",
    metaDescription:
      "Offertes, werkbonnen, serviceplanning en bestellingen automatiseren met AI-agents voor installatie- en technische bedrijven.",
    problems: [
      {
        title: "Offertes wachten op de avond",
        body: "Calculeren gebeurt na werktijd, dus de klant wacht op een reactie.",
      },
      {
        title: "Werkbonnen komen half binnen",
        body: "Uren en materiaal ontbreken, dus facturatie moet er achteraan.",
      },
      {
        title: "Planning houdt geen rekening met de route",
        body: "Monteurs rijden langs elkaar heen omdat vaardigheden en route niet samen bekeken worden.",
      },
      {
        title: "Onderdelen worden te laat besteld",
        body: "Wat niet in de bus ligt, betekent een tweede bezoek.",
      },
    ],
    solutions: [
      {
        title: "Van foto naar prijsopgave",
        body: "De agent leest de aanvraag en de foto's, haalt prijzen en eerdere klussen op en zet de offerte klaar.",
      },
      {
        title: "Werkbon uit de notitie van de monteur",
        body: "Uren, materiaal en toelichting komen gestructureerd bij facturatie binnen.",
      },
      {
        title: "Planning op route, vaardigheid en voorraad",
        body: "De agent stelt een planning voor op basis van route, vaardigheden van de monteurs en voorraad.",
      },
      {
        title: "Bestellen zonder tussenstap",
        body: "Wat op de bon staat en niet in de bus ligt, gaat direct naar de leverancier.",
      },
    ],
    flows: [
      {
        title: "Offerte",
        steps: [
          "Aanvraag met foto",
          "Prijslijst en historie ophalen",
          "Calculatie opgesteld",
          "Offerte verstuurd",
          "Opvolging ingepland",
        ],
      },
      {
        title: "Werkbon",
        steps: [
          "Klus afgerond",
          "Uren en materiaal ophalen",
          "Bon opgesteld",
          "Naar facturatie",
          "Klant geïnformeerd",
        ],
      },
    ],
    faq: [
      {
        question: "Rekent de agent met onze eigen prijzen?",
        answer:
          "Ja. Je prijslijst, staffels en afspraken per klant zijn de bron; de agent verzint geen tarieven.",
      },
      {
        question: "Wat als de foto onduidelijk is?",
        answer:
          "Dan vraagt de agent gericht na bij de klant in plaats van te gokken, of hij zet de aanvraag door voor een opname.",
      },
      {
        question: "Werkt dit met ons planningspakket?",
        answer:
          "De agent koppelt via de API van je planningspakket. Heeft dat geen API, dan werkt hij via mail en export.",
      },
      {
        question: "Moeten monteurs een app leren?",
        answer:
          "Nee. Ze sturen hun notitie zoals ze dat nu doen; de agent maakt er een bon van.",
      },
    ],
    relatedCases: [],
  },
  {
    slug: "zakelijk",
    title: "AI-agents voor zakelijke dienstverlening",
    intro:
      "Dossiers lezen, rapportages vullen en voorstellen schrijven is werk dat voorbereid kan worden. Het oordeel blijft van jou.",
    metaDescription:
      "Dossiervoorbereiding, rapportages, offertetrajecten en het sorteren van de inbox automatiseren met AI-agents voor advies- en dienstverlening.",
    problems: [
      {
        title: "Adviseurs besteden tijd aan doornemen",
        body: "Stukken lezen en samenvatten gaat voor op het eigenlijke beoordelen.",
      },
      {
        title: "Rapportages zijn elke maand hetzelfde kunstje",
        body: "Cijfers ophalen, plakken, toelichting schrijven. Elke maand opnieuw.",
      },
      {
        title: "Voorstellen beginnen bij nul",
        body: "Eerdere teksten staan verspreid over mappen en mailboxen.",
      },
      {
        title: "De inbox is het echte werkproces",
        body: "Wat er niet in staat bestaat niet, en wat erin staat wordt gemist.",
      },
    ],
    solutions: [
      {
        title: "Samenvatting met bron",
        body: "Elke stelling verwijst naar de pagina waar hij vandaan komt, zodat je hem kunt nalopen.",
      },
      {
        title: "Rapportage die zichzelf vult",
        body: "Cijfers, grafieken en een eerste duiding staan klaar op de eerste van de maand.",
      },
      {
        title: "Voorstellen uit je eigen archief",
        body: "De agent zoekt vergelijkbare trajecten op en stelt een concept samen met jouw teksten en tarieven.",
      },
      {
        title: "Inbox met voorsortering",
        body: "Intentie, urgentie en voorgesteld antwoord staan er al bij als je hem opent.",
      },
    ],
    flows: [
      {
        title: "Dossiervoorbereiding",
        steps: [
          "Stukken ontvangen",
          "Dossier en normen ophalen",
          "Samenvatting met bron",
          "Klaargezet voor adviseur",
          "Aanvulling gevraagd",
        ],
      },
      {
        title: "Maandrapportage",
        steps: [
          "Periode afgesloten",
          "Cijfers ophalen",
          "Analyse en toelichting",
          "Rapport verstuurd",
          "Vragen opgevangen",
        ],
      },
    ],
    faq: [
      {
        question: "Blijven onze stukken vertrouwelijk?",
        answer:
          "Dat leggen we vast voordat er iets gebouwd wordt: welke stukken de agent ziet, waar ze verwerkt worden en wie erbij kan.",
      },
      {
        question: "Hoe weten we dat een samenvatting klopt?",
        answer:
          "Elke passage verwijst naar de bron. Wat niet in de stukken staat, vult de agent niet aan.",
      },
      {
        question: "Kan de agent onze huisstijl aanhouden?",
        answer:
          "Ja, op basis van eerdere documenten. Vorm en opbouw komen uit jouw eigen sjablonen.",
      },
      {
        question: "Wat als de regelgeving verandert?",
        answer:
          "De bronnen die de agent raadpleegt zijn van jou. Actualiseer je die, dan verandert de uitkomst mee.",
      },
      {
        question: "Vervangt dit mensen?",
        answer:
          "Nee. De agent doet voorbereidend werk; het oordeel en het advies blijven bij de adviseur.",
      },
    ],
    relatedCases: [],
  },
  {
    slug: "anders",
    title: "AI-agents voor elk repeterend proces",
    intro:
      "Staat jouw branche er niet bij? De vraag is niet wat je doet, maar of het proces vaste stappen heeft en vaak terugkomt.",
    metaDescription:
      "Elk proces met vaste stappen en veel herhaling is een kandidaat voor een AI-agent. Zo bepaal je of het bij jou de moeite waard is.",
    problems: [
      {
        title: "Het werk zit tussen de systemen",
        body: "Overtypen van het ene scherm naar het andere is nergens iemands functie, maar het gebeurt de hele dag.",
      },
      {
        title: "Kennis zit in hoofden",
        body: "Eén persoon weet hoe het moet en is precies dan op vakantie.",
      },
      {
        title: "Fouten komen te laat aan het licht",
        body: "Controle gebeurt achteraf, als corrigeren duurder is.",
      },
      {
        title: "Opvolging blijft liggen",
        body: "Niemand houdt bij wat er niet is teruggekomen.",
      },
    ],
    solutions: [
      {
        title: "Signaal, context, actie",
        body: "Een agent volgt vaste stappen: een signaal komt binnen, hij haalt de context op en zet de actie uit.",
      },
      {
        title: "Regels expliciet maken",
        body: "Wat in hoofden zit komt in de flow te staan, met een voorbeeld erbij.",
      },
      {
        title: "Controleren voor het misgaat",
        body: "Afwijkingen worden gemeld op het moment dat ze ontstaan.",
      },
      {
        title: "Zelf achter dingen aan",
        body: "Termijnen bewaken en herinneren is precies wat een agent zonder klagen doet.",
      },
    ],
    flows: [
      {
        title: "Inbox en aanvragen",
        steps: [
          "Bericht binnen",
          "Context ophalen",
          "Intentie bepaald",
          "Antwoord of taak",
          "Vastgelegd",
        ],
      },
      {
        title: "Documenten uitlezen",
        steps: [
          "Document binnen",
          "Type herkend",
          "Velden uitgelezen",
          "Weggeschreven",
          "Afwijking gemeld",
        ],
      },
    ],
    faq: [
      {
        question: "Hoe weet ik of mijn proces geschikt is?",
        answer:
          "Als je het in stappen kunt uitleggen en het vaak terugkomt, is het een kandidaat.",
      },
      {
        question: "Moeten we eerst onze data op orde hebben?",
        answer:
          "Nee. Vaak is de agent juist het moment waarop blijkt waar de data rammelt; we beginnen met wat er is.",
      },
      {
        question: "Wat als het niet werkt?",
        answer:
          "We beginnen met één flow. Blijkt die niet te werken, dan stop je zonder dat er een groot systeem is neergezet.",
      },
      {
        question: "Bouwen jullie ook door op wat er al staat?",
        answer:
          "Ja. Bestaande automatiseringen en koppelingen blijven staan; de agent vult aan waar het handwerk zit.",
      },
      {
        question: "Wat is de eerste stap?",
        answer:
          "Een gesprek van een half uur over het proces dat de meeste tijd kost.",
      },
    ],
    relatedCases: [],
  },
] as const;

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((item) => item.slug === slug);
}

export function getBranche(slug: BrancheSlug): {
  name: string;
  icon: AgencyIcon;
  summary: string;
} {
  const branche = branches.find((item) => item.slug === slug);
  if (!branche) throw new Error(`Onbekende branche: ${slug}`);
  return { name: branche.name, icon: branche.icon, summary: branche.summary };
}
