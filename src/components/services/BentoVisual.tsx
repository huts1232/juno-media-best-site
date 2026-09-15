import type { ReactNode } from "react";
import type { DienstSlug } from "@/content/services";

/**
 * Icoon en illustratie per dienst op de homepage-bento. Getekend in de lijnstijl
 * van het arc-motief in de hero: ronde lijnen in het lichte merkblauw,
 * gestippelde hulplijnen, concentrische bogen en de gebogen pijl.
 *
 * Lijnen hebben vector-effect non-scaling-stroke, zodat ze op elke kaartbreedte
 * even dik zijn. Paden met data-bento-draw tekenen zich bij de reveal
 * (ServicesBento); `.bento-visual__flow` zijn de stippellijnen die bij hover
 * gaan lopen. Kleuren en dikte staan in globals.css (blok Bento visuals).
 *
 * Illustratief, geen data: geen getallen, assen of labels.
 */

const DRAW = { "data-bento-draw": true, pathLength: 1 } as const;
const FLOW_DASH = "2 10";

/** Boog rond (cx, cy) van linksonder (135°) naar rechtsonder (45°), met de klok mee. */
function arc(cx: number, cy: number, r: number) {
  const offset = r * Math.SQRT1_2;
  return `M${(cx - offset).toFixed(1)} ${(cy + offset).toFixed(1)}A${r} ${r} 0 1 1 ${(cx + offset).toFixed(1)} ${(cy + offset).toFixed(1)}`;
}

/** Vierpuntige ster, het "AI"-teken dat in meerdere visuals terugkomt. */
function spark(cx: number, cy: number, r: number) {
  const k = r * 0.32;
  return `M${cx} ${cy - r}L${cx + k} ${cy - k}L${cx + r} ${cy}L${cx + k} ${cy + k}L${cx} ${cy + r}L${cx - k} ${cy + k}L${cx - r} ${cy}L${cx - k} ${cy - k}Z`;
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 32 32" className="bento-icon__svg" focusable="false" aria-hidden="true">
      {children}
    </svg>
  );
}

function Illustration({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 360 160" className="bento-visual__svg" focusable="false" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons: Record<DienstSlug, ReactNode> = {
  "ai-oplossingen": (
    <Icon>
      <path d="M9 5h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-9l-5 5v-5H9a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" />
      <path className="bento-accent" d={spark(16, 13, 4.5)} />
    </Icon>
  ),
  "ai-automatisering": (
    <Icon>
      <rect x="4.5" y="4.5" width="10" height="10" rx="2.5" />
      <circle cx="22.5" cy="22.5" r="5" />
      <path d="M14.5 9.5h3a4 4 0 0 1 4 4v3.5" />
      <path className="bento-accent" d="M18.5 14.5l3 3 3-3" />
    </Icon>
  ),
  dashboards: (
    <Icon>
      <path d={arc(16, 18, 11)} />
      <path className="bento-accent" d="M16 18l5.5-6" />
      <circle cx="16" cy="18" r="1.5" />
    </Icon>
  ),
  shopify: (
    <Icon>
      <path d="M6.5 11h19l-1.6 15.2a2 2 0 0 1-2 1.8H10.1a2 2 0 0 1-2-1.8Z" />
      <path className="bento-accent" d="M12 14.5V9a4 4 0 0 1 8 0v5.5" />
    </Icon>
  ),
  apps: (
    <Icon>
      <rect x="4" y="6" width="24" height="20" rx="3" />
      <path d="M4 11.5h24" />
      <path className="bento-accent" d="M13.5 15.5l-3 3 3 3M18.5 15.5l3 3-3 3" />
    </Icon>
  ),
};

const illustrations: Record<DienstSlug, ReactNode> = {
  // Eigen data links, de agent in het midden, antwoorden rechts.
  "ai-oplossingen": (
    <Illustration>
      <path {...DRAW} d="M22 52a26 8 0 0 0 52 0a26 8 0 0 0-52 0v56a26 8 0 0 0 52 0V52" />
      <path className="bento-visual__muted" d="M22 80a26 8 0 0 0 52 0" />
      <path className="bento-visual__flow" strokeDasharray={FLOW_DASH} d="M80 80C112 80 116 80 146 80" />
      <circle {...DRAW} cx="180" cy="80" r="28" />
      <path className="bento-visual__flow" strokeDasharray={FLOW_DASH} d={arc(180, 80, 42)} />
      <path className="bento-visual__muted" d={arc(180, 80, 56)} />
      <path className="bento-accent bento-accent--fill" d={spark(180, 80, 12)} />
      <path className="bento-visual__flow" strokeDasharray={FLOW_DASH} d="M214 66C230 52 234 46 246 44" />
      <path className="bento-visual__flow" strokeDasharray={FLOW_DASH} d="M214 94C230 104 238 108 258 108" />
      <rect {...DRAW} x="246" y="26" width="96" height="36" rx="14" />
      <path className="bento-visual__muted" d="M262 40h52M262 49h32" />
      <rect className="bento-visual__soft" x="258" y="90" width="84" height="36" rx="14" />
      <path className="bento-accent" d="M274 104h44M274 113h26" />
    </Illustration>
  ),
  // Handwerk in, AI ertussen, vastgelegd in je systeem; de stippellijn is de lus.
  "ai-automatisering": (
    <Illustration>
      <rect {...DRAW} x="16" y="46" width="84" height="60" rx="14" />
      <path className="bento-visual__muted" d="M32 64h40M32 76h52M32 88h28" />
      <path {...DRAW} d="M106 76h34" />
      <path className="bento-accent" d="M133 69l7 7-7 7" />
      <circle {...DRAW} cx="180" cy="76" r="30" />
      <path className="bento-accent bento-accent--fill" d={spark(180, 76, 12)} />
      <path {...DRAW} d="M216 76h34" />
      <path className="bento-accent" d="M243 69l7 7-7 7" />
      <rect {...DRAW} x="260" y="46" width="84" height="60" rx="14" />
      <path className="bento-accent" d="M287 77l10 10 20-20" />
      <path className="bento-visual__flow" strokeDasharray={FLOW_DASH} d="M302 112C302 150 58 150 58 112" />
    </Illustration>
  ),
  // Eén scherm: meter links, staafjes en een lijn rechts. Geen assen, geen cijfers.
  dashboards: (
    <Illustration>
      <rect {...DRAW} x="12" y="12" width="336" height="136" rx="16" />
      <path className="bento-visual__muted" d="M32 36h40M136 36h28M236 36h52" />
      <path {...DRAW} d={arc(80, 96, 36)} />
      <path className="bento-visual__flow" strokeDasharray={FLOW_DASH} d={arc(80, 96, 23)} />
      <path className="bento-accent" d="M80 96l15-17" />
      <circle className="bento-accent bento-accent--fill" cx="80" cy="96" r="3.5" />
      <rect className="bento-visual__soft" x="148" y="98" width="14" height="32" rx="5" />
      <rect className="bento-visual__soft" x="172" y="80" width="14" height="50" rx="5" />
      <rect className="bento-visual__soft" x="196" y="106" width="14" height="24" rx="5" />
      <rect className="bento-visual__soft bento-visual__soft--strong" x="220" y="70" width="14" height="60" rx="5" />
      <path {...DRAW} d="M252 110C266 96 278 106 292 90S318 94 332 72" />
      <circle className="bento-accent bento-accent--fill" cx="332" cy="72" r="3.5" />
    </Illustration>
  ),
  // Winkelvenster met producten, de gebogen pijl van de hero naar de tas.
  shopify: (
    <Illustration>
      <rect {...DRAW} x="16" y="18" width="172" height="124" rx="14" />
      <path className="bento-visual__muted" d="M16 40h172" />
      <circle className="bento-visual__muted" cx="31" cy="29" r="2.5" />
      <circle className="bento-visual__muted" cx="41" cy="29" r="2.5" />
      <circle className="bento-visual__muted" cx="51" cy="29" r="2.5" />
      <rect className="bento-visual__muted" x="32" y="54" width="64" height="34" rx="7" />
      <rect className="bento-visual__soft bento-visual__soft--strong" x="108" y="54" width="64" height="34" rx="7" />
      <rect className="bento-visual__muted" x="32" y="98" width="64" height="30" rx="7" />
      <rect className="bento-visual__muted" x="108" y="98" width="64" height="30" rx="7" />
      <path {...DRAW} d="M178 70C206 36 254 34 270 84" />
      {/* Punt langs de raaklijn in het eindpunt, 35° naar weerszijden. */}
      <path className="bento-accent" d="M273.3 73.5L270 84l-8.8-6.7" />
      <path {...DRAW} d="M272 96h56l-5 44a4 4 0 0 1-4 3.5h-38a4 4 0 0 1-4-3.5Z" />
      <path d="M288 96v-6a12 12 0 0 1 24 0v6" />
      <circle className="bento-accent bento-accent--fill" cx="328" cy="94" r="10" />
      <path className="bento-visual__on-accent" d="M328 89v10M323 94h10" />
    </Illustration>
  ),
  // Site en app naast elkaar, verbonden door een stippelboog.
  apps: (
    <Illustration>
      <rect {...DRAW} x="12" y="16" width="224" height="128" rx="14" />
      <path className="bento-visual__muted" d="M12 38h224" />
      <circle className="bento-visual__muted" cx="27" cy="27" r="2.5" />
      <circle className="bento-visual__muted" cx="37" cy="27" r="2.5" />
      <circle className="bento-visual__muted" cx="47" cy="27" r="2.5" />
      <path className="bento-visual__muted" d="M32 60h96M32 74h72" />
      <rect className="bento-visual__soft bento-visual__soft--strong" x="32" y="92" width="56" height="18" rx="9" />
      <circle {...DRAW} cx="186" cy="88" r="26" />
      <path className="bento-visual__flow" strokeDasharray={FLOW_DASH} d={arc(186, 88, 38)} />
      <path className="bento-accent" d="M178 80l-8 8 8 8M194 80l8 8-8 8" />
      <path className="bento-visual__flow" strokeDasharray={FLOW_DASH} d="M236 124C248 134 256 134 264 128" />
      <rect {...DRAW} x="264" y="12" width="84" height="140" rx="16" />
      <path className="bento-visual__muted" d="M292 24h28" />
      <path className="bento-visual__muted" d="M280 48h52M280 60h36" />
      <rect className="bento-visual__soft" x="280" y="76" width="52" height="40" rx="8" />
      <rect className="bento-accent bento-accent--fill" x="280" y="126" width="52" height="14" rx="7" />
    </Illustration>
  ),
};

export function BentoIcon({ slug }: { slug: DienstSlug }) {
  return <span className="bento-icon">{icons[slug]}</span>;
}

export function BentoIllustration({ slug }: { slug: DienstSlug }) {
  return <span className="bento-visual">{illustrations[slug]}</span>;
}
