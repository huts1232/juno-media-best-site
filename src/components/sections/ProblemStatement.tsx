"use client";

import { useRef } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { problem, problemStats } from "@/content/positioning";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { formatNumber } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { problemMotion } from "@/lib/motion-tokens";

/**
 * Waar het mkb op vastloopt. Kop en lead links, de cijfers rechts; daaronder
 * vier observaties als losse regels en één slotregel in de accentkleur. Geen
 * illustratie: typografie en cijfers zijn de sectie.
 *
 * Een stat zonder waarde, bron of peildatum rendert niet (zie
 * lib/positioning-rules). Blijft er geen enkele over, dan valt de
 * rechterkolom weg en gaat de kop over de volle breedte.
 *
 * Bij reduced motion staan de regels al in ruststand: gsap raakt ze niet aan.
 */
export function ProblemStatement() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-problem-line]", {
        y: problemMotion.y,
        autoAlpha: 0,
        duration: problemMotion.duration,
        ease: problemMotion.ease,
        stagger: problemMotion.stagger,
        scrollTrigger: {
          trigger: "[data-problem-lines]",
          start: problemMotion.triggerStart,
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const hasStats = problemStats.length > 0;

  return (
    <section ref={rootRef} className="problem" aria-labelledby="problem-title">
      <div className="site-container">
        <div className="problem__top" data-has-stats={hasStats ? "true" : undefined}>
          <div className="problem__copy">
            <h2 id="problem-title" className="problem__heading">
              {problem.heading}
            </h2>
            <p className="lead problem__lead">{problem.lead}</p>
          </div>

          {hasStats ? (
            <dl className="problem__stats">
              {problemStats.map((stat) => (
                <div key={stat.label} className="problem__stat" data-count-anchor>
                  <dt className="problem__stat-value">
                    <CountUp
                      value={`${formatNumber(stat.value)}${stat.suffix}`}
                      start={problemMotion.countStart}
                    />
                  </dt>
                  <dd className="problem__stat-label">{stat.label}</dd>
                  <dd className="problem__stat-source">
                    <a href={stat.source} target="_blank" rel="noopener noreferrer" title={stat.note}>
                      {problem.sourcePrefix}: {stat.sourceLabel}, {stat.asOf}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <div className="problem__lines" data-problem-lines>
          {problem.observations.map((line) => (
            <p key={line} data-problem-line className="problem__line">
              {line}
            </p>
          ))}
          <p data-problem-line className="problem__close">
            {problem.close}
          </p>
        </div>
      </div>
    </section>
  );
}
