/** Weergavehelpers. Nederlandse notatie, tabular-nums. */

const numberFormat = new Intl.NumberFormat("nl-NL", { maximumFractionDigits: 0 });

/** Zonder spatie na het teken, zoals in lopende tekst: 950 -> "€950". */
export function formatEuroInline(value: number): string {
  return `€${numberFormat.format(Math.round(value))}`;
}

/** 15600 -> "4u 20m", 192 -> "3m 12s", 45 -> "45s". */
export function formatDuration(totalSeconds: number): string {
  const seconds = Math.max(0, Math.round(totalSeconds));

  if (seconds >= 3600) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.round((seconds % 3600) / 60);
    return minutes === 0 ? `${hours}u` : `${hours}u ${minutes}m`;
  }

  if (seconds >= 60) {
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return rest === 0 ? `${minutes}m` : `${minutes}m ${rest}s`;
  }

  return `${seconds}s`;
}

/** Cumulatieve tussenstanden: [1200, 3900, ...] -> 20m, 1u 5m, ... */
export function cumulativeSeconds(steps: readonly number[]): number[] {
  let total = 0;
  return steps.map((seconds) => {
    total += seconds;
    return total;
  });
}
