/**
 * Hero-floater: rond vlak in accentkleur.
 *
 * De bel toont geen cijfer meer. Wat er stond ("98% client retention sinds
 * 2019") kwam uit geen enkele bron en las als bewijs. Vorm, kleur en parallax
 * zijn ongewijzigd; er staat nu een neutraal vlak met twee balkjes.
 */
export function MetricBubble() {
  return (
    <svg viewBox="0 0 200 200" focusable="false" aria-hidden="true">
      <circle cx="100" cy="100" r="100" fill="var(--color-accent)" />
      <circle cx="100" cy="84" r="26" fill="#08080840" />
      <rect x="58" y="122" width="84" height="10" rx="5" fill="#08080840" />
      <rect x="72" y="140" width="56" height="10" rx="5" fill="#08080829" />
    </svg>
  );
}
