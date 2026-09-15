import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { CSSProperties } from "react";
import { type Client, clientLogos } from "@/content/clients";

/** Pas vanaf zoveel logo's loopt de strip als marquee; daaronder een stilstaande rij. */
const MARQUEE_MIN_LOGOS = 4;
/** Een marquee-set moet breder zijn dan het scherm, anders valt er een gat in de loop. */
const MIN_ITEMS_PER_SET = 8;
/** Looptijd per logo; de marquee houdt zo dezelfde snelheid bij meer klanten. */
const SECONDS_PER_ITEM = 3.5;

const missing = new Set(
  clientLogos.items
    .filter((client) => !fs.existsSync(path.join(process.cwd(), "public", client.src)))
    .map((client) => client.src),
);

if (missing.size > 0) {
  console.warn(
    `[ClientLogos] Ontbrekende logo's in public/, strip toont de naam als tekst: ${[...missing].join(", ")}`,
  );
}

type TrackStyle = CSSProperties & { "--client-logos-duration": string };

/**
 * Logostrip direct onder de hero. Server component: de marquee, de hover-pauze
 * en reduced motion zitten volledig in CSS.
 *
 * Onder vier logo's een stilstaande, gecentreerde rij: twee namen die eindeloos
 * herhalen ogen als opvulling. Vanaf vier logo's een marquee van twee identieke
 * sets die -50% schuift. Alleen de eerste keer dat een klant voorkomt is voor
 * screenreaders zichtbaar; de herhalingen hebben data-clone en vallen bij
 * reduced motion weg, dan staat er ook daar één stilstaande rij.
 */
export function ClientLogos() {
  const { items } = clientLogos;
  if (items.length === 0) return null;

  const marquee = items.length >= MARQUEE_MIN_LOGOS;
  const set = marquee
    ? Array.from({ length: Math.ceil(MIN_ITEMS_PER_SET / items.length) }, () => items).flat()
    : items;
  const sequence = marquee ? [...set, ...set] : set;
  const style: TrackStyle | undefined = marquee
    ? { "--client-logos-duration": `${set.length * SECONDS_PER_ITEM}s` }
    : undefined;

  return (
    <section className="client-logos" data-surface="light" aria-labelledby="client-logos-kicker">
      <div className="site-container">
        <p id="client-logos-kicker" className="client-logos__kicker">
          {clientLogos.kicker}
        </p>
      </div>
      <div className="client-logos__viewport" data-marquee={marquee ? "true" : "false"}>
        <ul className="client-logos__track" style={style} aria-label={clientLogos.listLabel}>
          {sequence.map((client, index) => {
            const clone = index >= items.length;
            return (
              <li
                key={`${client.name}-${index}`}
                className="client-logos__item"
                data-clone={clone ? "true" : undefined}
                aria-hidden={clone ? "true" : undefined}
              >
                <ClientMark client={client} clone={clone} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function ClientMark({ client, clone }: { client: Client; clone: boolean }) {
  const mark = missing.has(client.src) ? (
    <span className="client-logos__wordmark">{client.name}</span>
  ) : (
    <Image className="client-logos__image" src={client.src} alt={client.alt} width={184} height={32} unoptimized />
  );

  if (!client.url) return <span className="client-logos__mark">{mark}</span>;

  return (
    <a
      className="client-logos__mark"
      href={client.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={clone ? -1 : undefined}
    >
      {mark}
    </a>
  );
}
