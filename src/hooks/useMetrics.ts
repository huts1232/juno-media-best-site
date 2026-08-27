"use client";

import { useEffect, useState } from "react";
import { toMetricsState, type MetricsPayload, type MetricsState } from "@/lib/metrics";

/**
 * Haalt /api/metrics één keer op. Geen polling: de route cachet vijftien
 * minuten, dus vaker vragen levert hetzelfde antwoord en belast de bronnen.
 *
 * Faalt de route, dan blijft de staat "empty" en rendert de sectie niet. Een
 * verouderde maar geldige payload komt wél door; de sectie zet er dan een
 * tijdstempel onder.
 */
export function useMetrics(enabled: boolean): MetricsState {
  const [state, setState] = useState<MetricsState>({ status: "empty" });

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();

    void (async () => {
      try {
        const response = await fetch("/api/metrics", { signal: controller.signal });
        if (!response.ok) return;

        const payload = (await response.json()) as MetricsPayload;
        setState(toMetricsState(payload));
      } catch {
        // Route uit de lucht: de staat blijft "empty" en de sectie valt weg.
      }
    })();

    return () => controller.abort();
  }, [enabled]);

  return state;
}
