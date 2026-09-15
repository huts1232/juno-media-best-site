"use client";

import Link from "next/link";
import { type CSSProperties, useCallback, useRef, useState } from "react";
import type { CaseItem } from "@/content/cases";
import { isFilled } from "@/lib/tbd";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getActiveLenis } from "@/lib/lenis";
import { caseAccordionMotion } from "@/lib/motion-tokens";

type StackStyle = CSSProperties & { "--case-count": number };

type CaseAccordionProps = {
  content: {
    eyebrow: string;
    heading: string;
    linkLabel: string;
    ariaLabel: string;
  };
  items: readonly CaseItem[];
};

/**
 * Cases als stapel dichtgeklapte rijen: titel links, verticale meta rechts.
 * Precies één rij staat open.
 *
 * Desktop: de stapel pint en de scrollvoortgang kiest de actieve rij. Omdat er
 * altijd één rij open is en openen en sluiten dezelfde transitie delen, blijft
 * de hoogte van de gepinde stapel gelijk en verspringt de pin niet. Een klik
 * scrollt (via Lenis) naar het punt waar die rij actief is, zodat scroll en
 * staat nooit uit elkaar lopen; een klik op de open rij sluit hem.
 *
 * Onder 992px, bij reduced motion en onder drie cases: gewone
 * accordion zonder pin, alleen klik. De hoogte-animatie is CSS
 * (grid-template-rows) met een clip-path op het beeld.
 *
 * Velden die nog TBD zijn renderen niet; zonder cases rendert de sectie niet.
 */
export function CaseAccordion({ content, items }: CaseAccordionProps) {
  const stackRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  /** Laatste index die de scroll koos; alleen een wissel daarvan overschrijft een klik. */
  const scrollIndexRef = useRef(0);
  /** Tijdens een scroll na een klik stuurt de scroll de staat niet. */
  const clickScrollingRef = useRef(false);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const count = items.length;

  useIsomorphicLayoutEffect(() => {
    const stack = stackRef.current;
    if (!stack || reducedMotion || count < caseAccordionMotion.pinMinCases) return;

    const matchMedia = gsap.matchMedia();

    matchMedia.add(caseAccordionMotion.pinQuery, () => {
      const trigger = ScrollTrigger.create({
        trigger: stack,
        start: () =>
          `top top+=${Math.round(window.innerHeight * caseAccordionMotion.pinOffset)}`,
        end: () =>
          `+=${Math.round(window.innerHeight * caseAccordionMotion.scrollPerCase * (count - 1))}`,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const next = Math.min(count - 1, Math.floor(self.progress * count));
          if (next === scrollIndexRef.current || clickScrollingRef.current)
            return;
          scrollIndexRef.current = next;
          setActive(next);
        },
      });
      triggerRef.current = trigger;

      return () => {
        triggerRef.current = null;
        trigger.kill();
      };
    });

    return () => matchMedia.revert();
  }, [count, reducedMotion]);

  const toggle = useCallback(
    (index: number) => {
      if (index === active) {
        setActive(-1);
        return;
      }

      setActive(index);

      const trigger = triggerRef.current;
      if (!trigger) return;

      // Midden van het scrollvenster van deze rij: daar is hij actief. Lenis is
      // er altijd als de pin er is; beide staan uit bij reduced motion.
      const lenis = getActiveLenis();
      if (!lenis) return;

      const target =
        trigger.start + ((index + 0.5) / count) * (trigger.end - trigger.start);
      scrollIndexRef.current = index;
      clickScrollingRef.current = true;
      lenis.scrollTo(target, {
        duration: caseAccordionMotion.clickScrollDuration,
        onComplete: () => {
          clickScrollingRef.current = false;
        },
      });
    },
    [active, count],
  );

  if (count === 0) return null;

  return (
    <section
      className="case-accordion"
      data-cta-zone="cases"
      aria-labelledby="home-cases-title"
    >
      <div className="site-container">
        <div className="case-accordion__header">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="home-cases-title" className="case-accordion__heading">
            {content.heading}
          </h2>
        </div>

        <div
          ref={stackRef}
          className="case-accordion__stack"
          role="group"
          aria-label={content.ariaLabel}
          style={{ "--case-count": count } as StackStyle}
        >
          {items.map((item, index) => {
            const open = index === active;
            const number = String(index + 1).padStart(2, "0");
            const triggerId = `case-row-trigger-${item.slug}`;
            const panelId = `case-row-panel-${item.slug}`;
            const meta = [
              isFilled(item.sector) ? item.sector : null,
              ...item.serviceNames,
            ].filter(Boolean);
            const metrics = item.metrics.filter(
              (metric) => isFilled(metric.value) && isFilled(metric.label),
            );
            const hasMedia = isFilled(item.media.poster);

            return (
              <article
                key={item.slug}
                className="case-row"
                data-open={open ? "true" : "false"}
              >
                <h3 className="case-row__heading">
                  <button
                    id={triggerId}
                    type="button"
                    className="case-row__trigger"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                  >
                    <span className="case-row__index tabular-nums">
                      {number}
                    </span>
                    <span className="case-row__client">{item.client}</span>
                    <span className="case-row__title">
                      {isFilled(item.title) ? item.title : null}
                    </span>
                    <span className="case-row__icon" aria-hidden="true" />
                  </button>
                </h3>

                <p className="case-row__meta" aria-hidden="true">
                  <span className="tabular-nums">
                    {number} / {String(count).padStart(2, "0")}
                  </span>
                  {meta.length > 0 ? (
                    <span className="case-row__meta-services">
                      {meta.join(" · ")}
                    </span>
                  ) : null}
                </p>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="case-row__panel"
                  inert={!open}
                >
                  <div
                    className="case-row__panel-inner"
                    data-media={hasMedia ? "true" : "false"}
                  >
                    {isFilled(item.media.poster) ? (
                      <div className="case-row__media">
                        {/* eslint-disable-next-line @next/next/no-img-element -- lokale poster, geen optimalisatie nodig */}
                        <img
                          src={item.media.poster}
                          alt={isFilled(item.media.alt) ? item.media.alt : ""}
                          className="case-row__image"
                          loading="lazy"
                        />
                      </div>
                    ) : null}
                    <div className="case-row__body">
                      {isFilled(item.result) ? (
                        <p className="case-row__result">
                          <CaseResult
                            result={item.result}
                            accent={item.resultAccent}
                          />
                        </p>
                      ) : isFilled(item.body) ? (
                        <p className="case-row__summary">{item.body}</p>
                      ) : null}
                      {metrics.length > 0 ? (
                        <dl className="case-row__metrics">
                          {metrics.slice(0, 3).map((metric) => (
                            <div
                              key={metric.label}
                              className="case-row__metric"
                            >
                              <dt>{metric.label}</dt>
                              <dd className="tabular-nums">{metric.value}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : null}
                      <Link
                        href={`/cases/${item.slug}`}
                        className="case-row__link"
                      >
                        <span>{content.linkLabel}</span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 16 16"
                          focusable="false"
                        >
                          <path
                            d="M3 8h9M8.5 3.5 13 8l-4.5 4.5"
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Zet het cijfergedeelte van de resultaatzin in de accentkleur. */
function CaseResult({ result, accent }: { result: string; accent: string }) {
  const start = isFilled(accent) ? result.indexOf(accent) : -1;
  if (start === -1) return <>{result}</>;

  return (
    <>
      {result.slice(0, start)}
      <span className="case-row__accent">{accent}</span>
      {result.slice(start + accent.length)}
    </>
  );
}
