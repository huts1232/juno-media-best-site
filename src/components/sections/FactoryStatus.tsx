"use client";

import Link from "next/link";
import { CountUp } from "@/components/ui/CountUp";
import { positioning } from "@/content/positioning";
import { useMetrics } from "@/hooks/useMetrics";
import { formatNumber } from "@/lib/format";
import { formatAge, type MetricKey } from "@/lib/metrics";

/**
 * Het bewijs: JUNO draait zelf op agents. Vier statusblokken uit dezelfde
 * metrics-route als LiveCounters, met dezelfde faalregels — een metric zonder
 * bron valt weg, geen enkele metric betekent geen statusblokken.
 *
 * De kop, de intro, de stack en de link blijven wél staan als de cijfers
 * ontbreken: dat is tekst met een bron, geen meting. Alleen het cijferblok
 * hangt aan de route.
 */
export function FactoryStatus() {
  const { factoryStatus, liveCounters } = positioning;
  const state = useMetrics(liveCounters.enabled);

  const items =
    state.status === "ok"
      ? factoryStatus.metrics
          .map((metric) => ({ ...metric, value: state.values[metric.key as MetricKey] }))
          .filter((metric): metric is typeof metric & { value: number } => typeof metric.value === "number")
      : [];

  const age = state.status === "ok" && state.stale ? formatAge(state.measuredAt) : null;

  return (
    <section className="factory-status" aria-labelledby="factory-status-title">
      <div className="site-container">
        <p className="eyebrow">{factoryStatus.eyebrow}</p>
        <h2 id="factory-status-title" className="factory-status__heading">
          {factoryStatus.heading}
        </h2>
        <p className="lead factory-status__intro">{factoryStatus.intro}</p>

        {items.length > 0 ? (
          <>
            <dl className="factory-status__metrics">
              {items.map((metric) => (
                <div key={metric.key} className="factory-status__metric" data-count-anchor>
                  <dt className="factory-status__value tabular-nums">
                    <CountUp value={`${formatNumber(metric.value)}${metric.suffix}`} start="top 80%" />
                  </dt>
                  <dd className="factory-status__label">{metric.label}</dd>
                </div>
              ))}
            </dl>
            {age ? <p className="factory-status__age">bijgewerkt {age}</p> : null}
          </>
        ) : null}

        <div className="factory-status__stack">
          <p className="eyebrow factory-status__stack-title">{factoryStatus.stackLabel}</p>
          <ul className="factory-status__stack-list">
            {factoryStatus.stack.map((item) => (
              <li key={item.name} className="factory-status__stack-item">
                <span className="factory-status__stack-name">{item.name}</span>
                <span className="factory-status__stack-line">{item.line}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link className="agent-share factory-status__link" href={factoryStatus.link.href}>
          {factoryStatus.link.label}
        </Link>
      </div>
    </section>
  );
}
