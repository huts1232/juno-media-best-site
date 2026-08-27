/**
 * Hero-floater: donkere kaart met weekstaafdiagram. Twee staven in accentkleur
 * met een gemarkeerde waarde erboven. Inline SVG, 320x230 viewBox.
 *
 * De kaart toont geen cijfers meer. Wat er stond ("Installs 12.480", "1.9k", "2.4k")
 * kwam uit geen enkele bron en las als bewijs. Vorm, kleur, compositie en
 * parallax zijn ongewijzigd; op de plek van de tekst staan nu neutrale
 * balkjes, zodat het kaartje een dashboard suggereert zonder iets te beweren.
 */
const DAYS = ["ma", "di", "wo", "do", "vr", "za", "zo"] as const;
const HEIGHTS = [46, 62, 38, 78, 54, 96, 70] as const;
/** Welke staven de accentkleur en een markering krijgen. */
const HIGHLIGHTS = new Set<number>([3, 5]);

const BASELINE = 198;
const BAR_W = 22;
const STEP = 41;
const ORIGIN_X = 26;

export function InstallsCard() {
  return (
    <svg viewBox="0 0 320 230" focusable="false" aria-hidden="true">
      <rect
        x="0.75"
        y="0.75"
        width="318.5"
        height="228.5"
        rx="20"
        fill="var(--color-bg-alt)"
        stroke="var(--color-line)"
        strokeWidth="1.5"
      />

      <rect x="24" y="24" width="64" height="10" rx="5" fill="#ffffff2e" />
      <rect x="24" y="46" width="112" height="24" rx="8" fill="#ffffff1a" />

      {HEIGHTS.map((height, index) => {
        const x = ORIGIN_X + index * STEP;
        const marked = HIGHLIGHTS.has(index);
        const y = BASELINE - height;

        return (
          <g key={DAYS[index]}>
            <rect
              x={x}
              y={y}
              width={BAR_W}
              height={height}
              rx="8"
              fill={marked ? "var(--color-accent)" : "#ffffff1f"}
            />
            <text x={x + BAR_W / 2} y="220" textAnchor="middle" className="hf-axis">
              {DAYS[index]}
            </text>
            {marked ? (
              <rect
                x={x + BAR_W / 2 - 21}
                y={y - 30}
                width="42"
                height="22"
                rx="11"
                fill="var(--color-ink)"
              />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
