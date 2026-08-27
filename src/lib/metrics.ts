/**
 * Vorm van de cijfers die LiveCounters en FactoryStatus tonen.
 *
 * Elke metric is los optioneel. Een bron die er niet is levert null; die
 * metric valt dan weg en de andere blijven staan. Er is geen fallbackwaarde
 * en geen afronding naar een mooi getal: wat hier niet uit een bron komt,
 * komt niet op de site.
 */
export type MetricKey =
  | "agentsInProduction"
  | "hoursSavedThisMonth"
  | "daysToLive"
  | "agentTasksToday"
  | "mailsWritten"
  | "leadsEnriched"
  | "humanHoursSavedThisWeek";

export type MetricsPayload = {
  /** Alleen de sleutels waarvoor een bron een getal gaf. */
  values: Partial<Record<MetricKey, number>>;
  /** ISO-tijdstip van de meting. */
  measuredAt: string;
};

export type MetricsState =
  | { status: "ok"; values: Partial<Record<MetricKey, number>>; measuredAt: string; stale: boolean }
  | { status: "empty" };

/**
 * "3 uur geleden", "gisteren", "net". Wordt onder een verouderde waarde gezet
 * zodat de bezoeker ziet dat hij naar een laatst bekende stand kijkt.
 */
export function formatAge(measuredAt: string, now: number = Date.now()): string | null {
  const then = Date.parse(measuredAt);
  if (!Number.isFinite(then)) return null;

  const minutes = Math.floor((now - then) / 60_000);
  if (minutes < 0) return null;
  if (minutes < 2) return "net";
  if (minutes < 60) return `${minutes} minuten geleden`;

  const hours = Math.floor(minutes / 60);
  if (hours === 1) return "een uur geleden";
  if (hours < 24) return `${hours} uur geleden`;

  const days = Math.floor(hours / 24);
  if (days === 1) return "gisteren";
  return `${days} dagen geleden`;
}

/** Waarden ouder dan dit gelden als laatst bekende stand, niet als actueel. */
export const STALE_AFTER_MS = 60 * 60 * 1000;

/**
 * Zet een ruwe payload om naar wat een sectie mag tonen. Levert "empty" als er
 * geen enkele waarde is; de sectie rendert dan niet.
 */
export function toMetricsState(
  payload: MetricsPayload | null,
  now: number = Date.now(),
): MetricsState {
  if (!payload) return { status: "empty" };

  const values = Object.fromEntries(
    Object.entries(payload.values).filter(([, value]) => typeof value === "number" && Number.isFinite(value)),
  ) as Partial<Record<MetricKey, number>>;

  if (Object.keys(values).length === 0) return { status: "empty" };

  const measured = Date.parse(payload.measuredAt);
  const stale = !Number.isFinite(measured) || now - measured > STALE_AFTER_MS;

  return { status: "ok", values, measuredAt: payload.measuredAt, stale };
}
