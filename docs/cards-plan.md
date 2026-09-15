# Floating cards in de hero: inhoudsvoorstel

Status: kaart 1 (zonder aantal) en kaart 3 staan in de hero. Kaart 2 en 4 wachten op een bron.

## Uitgangspunten

- **Eén claim per kaart.** Een label (wat meten we), één metric (het getal of feit) en één regel microcopy (waarom het ertoe doet).
- **Alleen wat we kunnen onderbouwen.** Een getal staat er pas als er een bron is: een dashboard, een factuur of een klant die het bevestigt. Anders staat er `TBD`, en dan gaat de kaart niet live.
- **Geen voorbeelddata die op meetdata lijkt.** Een grafiek met een oplopende lijn suggereert een meting. Die tekenen we alleen met echte datapunten.
- **Sluit aan op de H1.** De kop belooft "AI-werknemers". De kaarten bewijzen wie ze inzet, wat ze doen en wat het oplevert.
- **Balans.** Diagonaal: kaart 1 linksboven, kaart 3 rechtsonder, het arc-motief linksonder als tegengewicht (zie `globals.css`, blok Hero floaters). Tussen 1024 en 1279px zakken beide kaarten naar de onderhoeken; onder 1024px geen kaarten. Elke kaart moet dus ook op zichzelf overtuigen.

## Huidige stand

| Kaart | Getoond | Bron |
| --- | --- | --- |
| Clients (linksboven) | "Gebouwd voor" met Batavorum en VastgoedAI | `src/content/clients.ts`, dezelfde lijst als de logostrip |
| Pricing (rechtsonder) | "AI-automatisering" en "Eerste automatisering live binnen 7 werkdagen."; het prijsanker verschijnt pas als de prijs is ingevuld | prijs: `src/content/pricing.ts` (nu TBD), doorlooptijd: `src/content/landings/ai-automatisering.ts` |

Verwijderd omdat er geen bron voor was: "5 AI-werknemers", "84% autonomie, +12% deze maand" en "12 uur per week terug".

## Voorstel per kaart

### Kaart 1: linksboven, "Wie er al mee werkt"

| Veld | Inhoud |
| --- | --- |
| Label | Gebouwd voor (gebouwd als `ClientsCard`) |
| Metric | `TBD` aantal klanten met een agent of automatisering in productie. Rendert niet zolang het niet geteld is. |
| Microcopy | Batavorum, VastgoedAI |
| Visual | Initiaal plus naam per klant; logo's kunnen erin zodra het gebruik is toegestaan |

**Waarom dit overtuigt:** echte klantnamen zijn het sterkste bewijs dat "AI-werknemers" geen toekomstmuziek is. Het sluit aan op de logostrip onder de hero.
**Onderbouwing:** de namen staan in `clients.ts` als klanten waarvoor we gebouwd hebben. Het label is bewust "Gebouwd voor" en niet "In productie bij": dat laatste is pas waar als het per klant bevestigd is. Nog nodig: schriftelijke toestemming van beide klanten om naam en logo te tonen, en een telling voordat er een aantal bij komt.

### Kaart 2: rechts, "Wat een agent doet"

| Veld | Inhoud |
| --- | --- |
| Label | Doorlooptijd per melding |
| Metric | `TBD` met agent, tegenover `TBD` handmatig |
| Microcopy | Zes stappen, van melding tot vastlegging |
| Visual | Twee korte balken (handmatig en agent), dezelfde kleuren als de tracks in "Hetzelfde proces, twee snelheden" |

**Waarom dit overtuigt:** een voor-en-na op één proces is concreet en controleerbaar. Een autonomiepercentage is dat niet. De kaart loopt vooruit op de sectie verderop, dus de bezoeker herkent het beeld.
**Onderbouwing nodig:** een gemeten proces bij een klant. Let op: de tijden in `src/content/agency.ts` (4u 20m tegenover 3m 12s) zijn een voorbeeldproces en geen meting. Worden ze gemeten, gebruik dan dezelfde bron voor kaart en sectie.

### Kaart 3: rechtsonder, "Wat het kost en hoe snel"

| Veld | Inhoud |
| --- | --- |
| Label | AI-automatisering |
| Metric | prijsanker uit `src/content/pricing.ts` (nu TBD, rendert dan niet) |
| Microcopy | Eerste automatisering live binnen 7 werkdagen |
| Visual | Geen grafiek, alleen het bedrag groot in `--brand-dark` (gebouwd als `PricingCard`) |

**Waarom dit overtuigt:** een prijsanker haalt de drempel weg ("dit is niet alleen voor grote bedrijven"), en een harde termijn maakt het concreet. Het is de enige kaart die nu al te onderbouwen is.
**Onderbouwing:** staat als vast gegeven in `src/content/landings/ai-automatisering.ts`. Beide waarden komen uit die ene bron, niet overtypen. Vervalt die belofte, dan vervalt de kaart ook.
**Let op:** in de oude MetricBubble stond "in één week live", op de landingspagina "binnen 7 werkdagen". Dat is niet hetzelfde. Gebruik de formulering van de landingspagina.

### Kaart 4 (optioneel, alleen vanaf 1280px): "Waar het op draait"

| Veld | Inhoud |
| --- | --- |
| Label | Gebouwd op |
| Metric | Anthropic Partner Network |
| Microcopy | Claude, op je eigen software |
| Visual | Klein partnerlogo |

**Waarom dit overtuigt:** het beantwoordt de onuitgesproken vraag "is dit serieus?" zonder cijfer.
**Onderbouwing nodig:** bevestiging van de partnerstatus en de voorwaarden voor het gebruik van het logo. Het aantal "6×" is overal weggehaald; de CertificationBar toont alleen de door JUNO bevestigde partners en tools (Anthropic, Shopify).

## Volgorde van invoeren

1. Kaart 3: staat live, de bron bestond al.
2. Kaart 1: staat live zonder aantal. Het aantal komt erbij na de telling; de toestemming van de klant is nog open.
3. Kaart 2 pas na een echte meting.
4. Kaart 4 alleen als de partnerstatus en het logogebruik bevestigd zijn.

## Technische noot

De kaarten staan in `src/components/hero/floaters/` en worden gekozen in `src/components/hero/heroFloaters.ts`. Ze bevatten geen eigen copy of cijfers: kaart 1 leest `clients.ts`, kaart 3 leest `landings/ai-automatisering.ts`. Een nieuwe kaart volgt dezelfde regel. Posities staan in `globals.css` (blok Hero floaters): nu diagonaal, clients linksboven en pricing rechtsonder; met een derde kaart moet dat opnieuw uitgebalanceerd worden.
