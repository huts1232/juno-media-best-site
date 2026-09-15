# Claims-checklist

Alles wat nog op de site staat en niet te verifiëren is, per pagina. Vink af wat
bevestigd is (met bron) of weg is. Opgesteld op 2026-09-15 op basis van de
gerenderde productiebuild van `homepage-rebuild`.

Regel van de repo: een cijfer, naam of belofte gaat pas live met een bron.
Wat nog niet vaststaat is `TBD` en rendert nergens (`src/lib/tbd.ts`).

## Open TBD's (renderen nu niet)

- [ ] **Mailadres** in `src/content/contact.ts` (`email`). Is ook de ontvanger
      van het contactformulier; tot het is ingevuld geeft het formulier een
      foutmelding met de Calendly-link.
- [ ] **Telefoonnummer** in `src/content/contact.ts` (`phone`).
- [ ] **Prijs AI-automatisering** in `src/content/pricing.ts` (`vanaf`). Verschijnt
      daarna in hero-kaart, prijsblok, beide FAQ's, meta-omschrijving en schema.
- [ ] **FAQ "Van wie is de code?"** in `src/content/faq.ts`.
- [ ] **FAQ "Wat als het niet werkt zoals afgesproken?"** in `src/content/faq.ts`.
- [ ] **Social accounts**: alleen toevoegen als ze bestaan
      (`src/content/contact.ts`, `socialLinks`, LinkedIn of Instagram).
- [ ] **`RESEND_API_KEY`** in de Vercel-omgeving (staat lokaal in `.env.local`).

## Hele site

- [ ] **Merknaam "Juno Media"** naast de juridische naam JUNO B.V.: klopt de
      handelsnaam? (`src/content/site.ts`, `brandName`)
- [ ] **Domein `junomedia.nl`** in canonicals, Open Graph, sitemap en schema. In
      Resend is `juno-media.nl` het geverifieerde domein; controleer welke van
      de twee de site is (`NEXT_PUBLIC_SITE_URL`, fallback in `site.ts`).
- [ ] **Meta-omschrijving**: "Juno Media bouwt AI-agents, automatiseringen,
      dashboards, webshops en websites die werk overnemen dat nu bij je team
      ligt." (`site.ts`, `metadata`)
- [ ] **Footer**: "© 2026 JUNO B.V." en "KvK 92813089" zijn aangeleverd; alleen
      nalopen of de KvK-registratie op JUNO B.V. staat.

## Homepage (`/`)

**Hero**
- [ ] "In 2030 draait elk bedrijf op AI-werknemers.": voorspelling, geen bron
      (`site.ts`, `hero.titleLines`).
- [ ] Klantenkaart "Gebouwd voor Batavorum, VastgoedAI": schriftelijke
      toestemming van beide klanten voor naam en logo ontbreekt nog
      (`src/content/clients.ts`, zie `docs/cards-plan.md`).
- [ ] Kaart "AI-automatisering, eerste automatisering live binnen 7 werkdagen":
      termijn bevestigen (`src/content/landings/ai-automatisering.ts`,
      `prijs.doorlooptijd`).

**Logostrip**
- [ ] "Deze bedrijven bouwen al met ons": doorlopende claim; toestemming en of
      de samenwerking loopt (`clients.ts`, `kicker`).

**Wat bouwen we voor je**
- [ ] AI-oplossingen: "Agents en chatbots die op je eigen data draaien en werk
      overnemen dat nu bij je team ligt."
- [ ] Dashboards: "Live uit je eigen systemen."
- [ ] Shopify: "Thema's, migraties en conversie-optimalisatie": levert JUNO
      alle drie?
- [ ] Apps en websites: "Snelle, meetbare sites" en "vaste prijs": er is geen
      vaste prijs vastgelegd (`src/content/services.ts`).

**Cases**
- [ ] Batavorum: "Offerteaanvragen werden met de hand verwerkt. We hebben dat
      klantproces geautomatiseerd.": bevestiging en toestemming van de klant
      (`src/content/cases.ts`).
- [ ] VastgoedAI, sector "Vastgoed": toestemming klant.

**Hetzelfde proces, twee snelheden**
- [ ] De animatie laat de agent-track veel eerder klaar zijn dan de handmatige.
      Geen cijfers meer, maar de verhouding (`speedTracksMotion.agentLead`) komt
      uit een voorbeeldproces, niet uit een meting (`src/content/agency.ts`).

**Zo loopt een project**
- [ ] Website-traject: "testomgeving", "Livegang en overdracht, zodat je zelf
      verder kunt".
- [ ] AI-agents-traject: "testen hem op jouw eigen data", "met overdracht en
      bewaking" (`src/content/phases.ts`).

**Certificering**
- [ ] "Anthropic-gecertificeerd": de claim zelf is niet bevestigd, alleen de
      partners (`agency.ts`, `certificationBar.claim`).
- [ ] "Partners en tools: Anthropic, Shopify": bevestigd door JUNO; bron of
      partnerstatus vastleggen, en voorwaarden voor naamgebruik nalopen.

**Veelgestelde vragen** (`src/content/faq.ts`)
- [ ] "De meeste projecten beginnen met … een vaste startdatum."
- [ ] "De bouw kan de productieklare frontend, animatie, meetpunten voor
      analytics en overdrachtsdocumentatie … omvatten."
- [ ] "Het systeem van bouwblokken is herbruikbaar …"
- [ ] "Je krijgt een overdracht met meetnotities, technische opruimpunten en een
      lijst met verbeteringen."
- [ ] "Elke opdracht bakenen we vooraf af" en "Voor andere diensten maken we na
      de kennismaking een begroting."
- [ ] "Eerste automatisering live binnen 7 werkdagen."
- [ ] "Bij AI-automatisering trainen we je team op locatie … Daarna kijken we
      elke maand wat er draait."

**CTA-banner**
- [ ] "Kom met een product, campagne of herpositionering": campagnes en
      herpositionering staan niet in het aanbod (`site.ts`, `ctaBanner`).

## Diensten (`/diensten`)

- [ ] Intro: "Elke dienst haalt werk weg bij je team of meer omzet uit je
      verkeer." (`services.ts`, `services.hero.intro`)
- [ ] Zelfde dienstclaims als op de homepage (zelfde bron).

## Cases (`/cases`, `/cases/[slug]`)

- [ ] Intro "Per klant de opgave, wat we bouwden en wat het opleverde": geen
      enkele case toont een resultaat (`site.ts`, `pages.cases.intro`).
- [ ] `/cases/vastgoedai` is bijna leeg: alleen naam en sector.
- [ ] Batavorum-case: zie homepage.

## Over ons (`/over-ons`)

- [ ] Kop "Een compact team voor ambitieuze lanceringen" (`site.ts`,
      `pages.about.title`).
- [ ] Missie: "Met strategie, ontwerp en bouw in één team …": doet JUNO strategie
      en ontwerp zelf?
- [ ] Waarden "Eerst duidelijkheid", "Korte rondes", "Kwaliteit bij livegang".
- [ ] Klanten "Gebouwd voor Batavorum, VastgoedAI": toestemming (zie homepage).

## Contact (`/contact`)

- [ ] Budgetopties €5.000 tot meer dan €50.000: suggereren projectgroottes
      (`site.ts`, `form.fields.budget`).
- [ ] "dan komen we bij je terug met een concrete volgende stap" en de
      succesmelding "We nemen contact op": pas waar zodra `contact.email` is
      ingevuld en `RESEND_API_KEY` in productie staat.

## AI-automatisering (`/ai-automatisering`)

Bron: `src/content/landings/ai-automatisering.ts`.

- [ ] "Eerste automatisering live binnen 7 werkdagen" (hero, aanpak, prijsblok,
      FAQ, CTA, meta).
- [ ] "Werkende automatiseringen op je eigen software, geen nieuw systeem erbij."
- [ ] "Training op locatie" en "Maandelijkse controle".
- [ ] Koppelingen: Gmail, Outlook, Google Workspace, Exact, Moneybird, Shopify,
      HubSpot, WhatsApp en "Eigen API's kunnen ook": is elke koppeling gebouwd
      of getest?
- [ ] Voorbeelden: mail classificeren en beantwoorden, concept-offertes,
      facturen boeken, rapportages versturen.
- [ ] "Een concept-offerte staat klaar ter controle voordat hij verstuurd wordt."
- [ ] Probleemstellingen: "Niemand weet hoeveel uur er per week weglekt, alleen
      dát het te veel is."

## Toepassingen (`/toepassingen` en 6 branchepagina's)

Staan op noindex en buiten de sitemap tot dit blok is afgevinkt. Bron:
`src/content/use-cases.ts` en `branches` in `src/content/agency.ts`. Geen cijfers
of ervaringsclaims meer; wat overblijft zijn capaciteitsclaims over wat de
agent kan.

- [ ] **Index**: de zes branche-omschrijvingen (wat de agent doet).
- [ ] **Vastgoed**: koppelen "op de API of op export en mail"; spoed herkennen
      aan de inhoud; "Werk uit dezelfde hoek: VastgoedAI" (valt die case echt in
      deze branche?).
- [ ] **E-commerce**: antwoorden "in jouw toon"; retour "in één doorloop";
      productteksten en vertalingen; campagnes bijsturen op marge; meertaligheid.
- [ ] **Zorg**:
  - intro "Administratie is het deel van de zorg dat niemand koos"
  - planning die "zichzelf herstelt"
  - declaraties vooraf toetsen
  - opnames verwijderen "volgens jouw bewaartermijn"
  - verslagen verwijzen naar de bron
  - privacy "leggen we vooraf vast"
- [ ] **Installatie en techniek**: van foto naar prijsopgave; werkbon uit de
      notitie; planning op route en vaardigheden; direct bestellen bij de
      leverancier.
- [ ] **Zakelijke dienstverlening**: samenvatting met bron per stelling;
      rapportage "klaar op de eerste van de maand"; huisstijl uit eigen sjablonen.
- [ ] **Anders**: "We beginnen met één flow. Blijkt die niet te werken, dan stop
      je zonder dat er een groot systeem is neergezet."
- [ ] Probleemstellingen per branche (knelpunten) zijn algemene aannames, geen
      metingen.

## 404

- Geen claims.
