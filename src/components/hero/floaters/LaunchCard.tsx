/**
 * Hero-floater: kleine donkere kaart die over de RevenueCard heen valt.
 * Pill, rond icoon en vier lage staven. Inline SVG, 180x180.
 *
 * De kaart toont geen cijfers meer. Wat er stond ("24 live", "launches / kw")
 * kwam uit geen enkele bron en las als bewijs. Vorm, kleur, compositie en
 * parallax zijn ongewijzigd; op de plek van de tekst staan nu neutrale
 * balkjes, zodat het kaartje een dashboard suggereert zonder iets te beweren.
 */
const BARS = [20, 34, 26, 42] as const;
const BASELINE = 150;

export function LaunchCard() {
  return (
    <svg viewBox="0 0 180 180" focusable="false" aria-hidden="true">
      <rect
        x="0.75"
        y="0.75"
        width="178.5"
        height="178.5"
        rx="18"
        fill="var(--color-bg-alt)"
        stroke="var(--color-line)"
        strokeWidth="1.5"
      />

      <rect x="16" y="18" width="94" height="28" rx="14" fill="#ffffff14" stroke="var(--color-line)" />
      <rect x="30" y="27" width="52" height="10" rx="5" fill="#ffffff3d" />

      <circle cx="146" cy="32" r="16" fill="var(--color-accent-soft)" />
      <path
        d="M146 40V24m0 0-6 6m6-6 6 6"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {BARS.map((height, index) => (
        <rect
          key={height}
          x={20 + index * 38}
          y={BASELINE - height}
          width="24"
          height={height}
          rx="7"
          fill={index === BARS.length - 1 ? "var(--color-accent)" : "#ffffff1f"}
        />
      ))}

      <rect x="20" y="166" width="76" height="8" rx="4" fill="#ffffff29" />
    </svg>
  );
}
