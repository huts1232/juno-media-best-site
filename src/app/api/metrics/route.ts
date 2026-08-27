import { NextResponse } from "next/server";
import type { MetricKey, MetricsPayload } from "@/lib/metrics";

/**
 * Cijfers voor LiveCounters en FactoryStatus.
 *
 * Eén adapter per metric. Een adapter die geen bron heeft levert null; die
 * metric valt dan weg en de rest blijft staan. Nergens een fallbackgetal:
 * liever een sectie die niet rendert dan een cijfer dat nergens vandaan komt.
 *
 * STAND VAN ZAKEN: er is nog geen bron. Supabase heeft alleen `agent_leads`
 * en `digest_subscribers`; daar staat geen agent-productie in. Alle adapters
 * leveren daarom null en beide secties renderen niets. Aansluiten betekent:
 * één adapter hieronder vullen, met de helpers uit lib/metrics-sources.ts.
 *
 * Bijvoorbeeld, zodra er een tabel `agent_runs` is:
 *
 *   agentTasksToday: () => countRows("agent_runs", { since: startOfToday() }),
 */

/** Vijftien minuten. Zonder cache slaat elke bezoeker de bronnen aan. */
export const revalidate = 900;

type Adapter = () => Promise<number | null>;

const adapters: Record<MetricKey, Adapter> = {
  // LiveCounters
  agentsInProduction: async () => null,
  hoursSavedThisMonth: async () => null,
  daysToLive: async () => null,

  // FactoryStatus
  agentTasksToday: async () => null,
  mailsWritten: async () => null,
  leadsEnriched: async () => null,
  humanHoursSavedThisWeek: async () => null,
};

/**
 * Laatst bekende stand. Als op een run geen enkele adapter een waarde geeft,
 * serveren we deze terug in plaats van een lege payload; de component ziet aan
 * `measuredAt` dat het een oude meting is en zet er een tijdstempel onder.
 */
let lastKnown: MetricsPayload | null = null;

export async function GET() {
  const entries = await Promise.all(
    (Object.keys(adapters) as MetricKey[]).map(async (key) => {
      try {
        return [key, await adapters[key]()] as const;
      } catch {
        // Eén kapotte bron mag de andere metrics niet meenemen.
        return [key, null] as const;
      }
    }),
  );

  const values = Object.fromEntries(
    entries.filter(([, value]) => value !== null),
  ) as MetricsPayload["values"];

  const fresh: MetricsPayload = { values, measuredAt: new Date().toISOString() };

  if (Object.keys(values).length > 0) lastKnown = fresh;

  const payload = Object.keys(values).length > 0 ? fresh : (lastKnown ?? fresh);

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": `public, s-maxage=${revalidate}, stale-while-revalidate=${revalidate * 4}`,
    },
  });
}
