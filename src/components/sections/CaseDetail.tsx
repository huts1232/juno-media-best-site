import Link from "next/link";
import type { CaseItem, casesPage } from "@/content/cases";
import { isFilled } from "@/lib/tbd";

type CaseDetailProps = {
  item: CaseItem;
  copy: typeof casesPage;
  backLabel: string;
};

/**
 * Detailpagina van een case. Rendert alleen wat is ingevuld: een veld dat nog
 * TBD is laat geen lege kop of streepje achter.
 */
export function CaseDetail({ item, copy, backLabel }: CaseDetailProps) {
  const metrics = item.metrics.filter((metric) => isFilled(metric.value) && isFilled(metric.label));
  const eyebrow = [item.client, isFilled(item.sector) ? item.sector : null].filter(Boolean).join(" · ");
  const sections = [
    { label: copy.challengeLabel, text: item.challenge },
    { label: copy.approachLabel, text: item.approach },
  ].filter((section) => isFilled(section.text));

  return (
    <main>
      <section className="case-detail-section">
        <div className="site-container case-detail-shell">
          <Link href="/cases" className="case-detail-back">
            {backLabel}
          </Link>
          <div className="case-detail-copy">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{isFilled(item.title) ? item.title : item.client}</h1>
            {isFilled(item.result) ? <p className="lead">{item.result}</p> : null}
            {isFilled(item.body) ? <p className="case-detail-description">{item.body}</p> : null}

            {sections.map((section) => (
              <div key={section.label} className="case-detail-block">
                <h2 className="eyebrow">{section.label}</h2>
                <p className="case-detail-description">{section.text}</p>
              </div>
            ))}

            {metrics.length > 0 ? (
              <div className="case-detail-block">
                <h2 className="eyebrow">{copy.resultLabel}</h2>
                <dl className="case-detail-metrics">
                  {metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd className="tabular-nums">{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>

          {isFilled(item.media.poster) ? (
            <div className="case-detail-thumb">
              {/* eslint-disable-next-line @next/next/no-img-element -- lokale poster, geen optimalisatie nodig */}
              <img src={item.media.poster} alt={isFilled(item.media.alt) ? item.media.alt : ""} />
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
