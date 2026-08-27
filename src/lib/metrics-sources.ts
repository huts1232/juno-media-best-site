import "server-only";

import { getSupabaseServiceClient } from "@/lib/supabase";

/**
 * Bronnen achter /api/metrics. Alleen server-side: de service role omzeilt RLS
 * en mag de browser nooit bereiken.
 *
 * Elke functie levert null zodra de bron ontbreekt of faalt. Dat is bewust:
 * een ontbrekende metric valt weg, hij wordt nooit een nul of een schatting.
 */

/**
 * Telt rijen in een tabel, eventueel vanaf een tijdstip. Levert null als de
 * client niet geconfigureerd is, de tabel niet bestaat of de query faalt.
 */
export async function countRows(
  table: string,
  options?: { since?: Date; column?: string },
): Promise<number | null> {
  const supabase = getSupabaseServiceClient();
  if (!supabase) return null;

  let query = supabase.from(table).select("*", { count: "exact", head: true });

  if (options?.since) {
    query = query.gte(options.column ?? "created_at", options.since.toISOString());
  }

  const { count, error } = await query;
  if (error || typeof count !== "number") return null;

  return count;
}

/** Begin van vandaag, in de tijdzone van de server. */
export function startOfToday(now: Date = new Date()): Date {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  return start;
}

/** Begin van de huidige week, maandag 00:00. */
export function startOfWeek(now: Date = new Date()): Date {
  const start = startOfToday(now);
  const weekday = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - weekday);
  return start;
}

/** Begin van de huidige maand. */
export function startOfMonth(now: Date = new Date()): Date {
  const start = startOfToday(now);
  start.setDate(1);
  return start;
}
