"use client";

import { CountUp } from "@/components/ui/CountUp";
import { positioning } from "@/content/positioning";
import { useMetrics } from "@/hooks/useMetrics";
import { formatAge, type MetricKey } from "@/lib/metrics";
import { formatNumber } from "@/lib/format";

/**
 * Smalle band met drie cijfers onder de hero. Geen volle sectie: het is een
 * bewijsregel, geen hoofdstuk.
 *
 * Faalgedrag, in deze volgorde:
 * - `liveCounters.enabled === false` → niets, ook geen lege band.
 * - metrics-route uit de lucht of leeg → niets.
 * - één metric zonder bron → die valt weg, de andere blijven staan.
 * - waarden ouder dan een uur → de laatst bekende stand met een tijdstempel.
 *
 * Er is geen pad waarop hier een verzonnen getal verschijnt.
 */
export function LiveCounters() {
  const enabled = positioning.liveCounters.enabled;
  const state = useMetrics(enabled);

  if (!enabled || state.status === "empty") return null;

  const items = positioning.liveCounters.metrics
    .map((metric) => ({ ...metric, value: state.values[metric.key as MetricKey] }))
    .filter((metric): metric is typeof metric & { value: number } => typeof metric.value === "number");

  if (items.length === 0) return null;

  const age = state.stale ? formatAge(state.measuredAt) : null;

  return (
    <section className="live-counters" aria-label={positioning.liveCounters.ariaLabel}>
      <div className="site-container live-counters__inner">
        <dl className="live-counters__list">
          {items.map((metric) => (
            <div key={metric.key} className="live-counters__item" data-count-anchor>
              <dt className="live-counters__value tabular-nums">
                <CountUp value={`${formatNumber(metric.value)}${metric.suffix}`} start="top 80%" />
              </dt>
              <dd className="live-counters__label">{metric.label}</dd>
            </div>
          ))}
        </dl>

        {age ? <p className="live-counters__age">bijgewerkt {age}</p> : null}
      </div>
    </section>
  );
}
