"use client";

import { type CSSProperties, useMemo, useRef } from "react";
import { beforeAfter } from "@/content/agency";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import { speedTracksMotion } from "@/lib/motion-tokens";

type Track = {
  id: string;
  label: string;
  /** Hoeveel sneller deze track over de scroll loopt dan de handmatige. */
  lead: number;
};

type StopStyle = CSSProperties & { "--stop": number };

/**
 * Twee parallelle tracks door dezelfde zes stappen. Elk segment is een stap en
 * elke stip het moment dat die stap klaar is. Eén scroll-scrub stuurt beide
 * tracks; de agenttrack loopt zichtbaar voor en staat al stil als de
 * handmatige nog onderweg is. Geen tijden of klokken: er is geen gemeten
 * proces om ze op te baseren.
 *
 * De server rendert de eindstand, zodat zonder JavaScript en bij reduced motion
 * alles direct klopt. De scrub schrijft rechtstreeks naar de DOM in plaats van
 * via state: dat zijn tientallen updates per seconde.
 */
export function BeforeAfter() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const tracks = useMemo<Track[]>(
    () =>
      beforeAfter.tracks.map((track) => ({
        id: track.id,
        label: track.label,
        lead: track.id === "agent" ? speedTracksMotion.agentLead : 1,
      })),
    [],
  );
  const stepCount = beforeAfter.steps.length;

  useIsomorphicLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const rows = tracks.map((track) => {
      const row = stage.querySelector<HTMLElement>(`[data-track="${track.id}"]`);
      return {
        track,
        row,
        fill: row?.querySelector<HTMLElement>("[data-track-fill]"),
        stops: row ? Array.from(row.querySelectorAll<HTMLElement>("[data-track-stop]")) : [],
      };
    });

    const render = (progress: number) => {
      for (const { track, row, fill, stops } of rows) {
        const local = Math.min(1, progress * track.lead);
        const steps = local * stepCount;

        fill?.style.setProperty("transform", `scaleX(${local})`);
        stops.forEach((stop, index) => {
          stop.dataset.reached = steps >= index + 1 - 1e-6 ? "true" : "false";
        });
        row?.setAttribute("data-done", local >= 1 ? "true" : "false");
      }
    };

    const ctx = gsap.context(() => {
      const proxy = { progress: 0 };
      render(0);

      gsap.to(proxy, {
        progress: 1,
        ease: "none",
        onUpdate: () => render(proxy.progress),
        scrollTrigger: {
          trigger: stage,
          start: speedTracksMotion.trigger.start,
          end: speedTracksMotion.trigger.end,
          scrub: speedTracksMotion.trigger.scrub,
          invalidateOnRefresh: true,
        },
      });
    }, stage);

    return () => {
      ctx.revert();
      render(1);
    };
  }, [reducedMotion, stepCount, tracks]);

  return (
    <section
      className="speed-compare"
      data-cta-zone="before-after"
      aria-labelledby="speed-compare-title"
    >
      <div className="site-container">
        <h2 id="speed-compare-title" className="speed-compare__heading">
          {beforeAfter.heading}
        </h2>

        <div ref={stageRef} className="speed-compare__stage">
          {tracks.map((track) => (
            <div key={track.id} className={`speed-track speed-track--${track.id}`} data-track={track.id} data-done="true">
              <div className="speed-track__head">
                <p className="speed-track__label">{track.label}</p>
              </div>

              <div className="speed-track__rail" aria-hidden="true">
                <span className="speed-track__fill" data-track-fill />
                {beforeAfter.steps.map((step, index) => (
                  <span
                    key={step}
                    className="speed-track__stop"
                    data-track-stop
                    data-reached="true"
                    style={{ "--stop": (index + 1) / stepCount } as StopStyle}
                  />
                ))}
              </div>
            </div>
          ))}

          <ol className="speed-compare__steps" aria-label={beforeAfter.stepsLabel}>
            {beforeAfter.steps.map((step, index) => (
              <li key={step} className="speed-compare__step">
                <span className="speed-compare__step-index tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
