"use client";

import { AnimatePresence, LazyMotion } from "framer-motion";
import * as m from "framer-motion/m";
import { type KeyboardEvent, useRef, useState } from "react";
import { type PhaseVariant, phases, phasesSection } from "@/content/phases";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import { phasesMotion } from "@/lib/motion-tokens";

const loadFramerFeatures = () => import("@/lib/framer-features").then((mod) => mod.default);

/**
 * Projectfases als lineaire flow van acht stappen, met een toggle tussen het
 * websitetraject en het agenttraject. De stappen zelf blijven staan; bij het
 * wisselen fadet alleen tekst die echt anders is, zodat gelijke titels niet
 * knipperen.
 *
 * GSAP doet de eenmalige scroll-reveal (lijn tekent, stappen komen op), Framer
 * Motion de tekstwissel. Ze raken verschillende elementen.
 */
export function Stages() {
  const rootRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [variant, setVariant] = useState<PhaseVariant>(phasesSection.variants[0].id);
  const reducedMotion = useReducedMotion();
  const items = phases[variant];

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      const scrollTrigger = { trigger: root, start: phasesMotion.triggerStart, once: true };

      gsap.from("[data-phase-line]", {
        scale: 0,
        duration: phasesMotion.line.duration,
        ease: phasesMotion.line.ease,
        scrollTrigger,
      });

      gsap.from("[data-phase]", {
        y: phasesMotion.step.y,
        autoAlpha: 0,
        duration: phasesMotion.step.duration,
        ease: phasesMotion.step.ease,
        stagger: phasesMotion.step.stagger,
        scrollTrigger,
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = phasesSection.variants.length;
    const next =
      event.key === "ArrowRight" ? (index + 1) % count : event.key === "ArrowLeft" ? (index - 1 + count) % count : -1;
    if (next === -1) return;

    event.preventDefault();
    setVariant(phasesSection.variants[next].id);
    tabRefs.current[next]?.focus();
  };

  const swap = reducedMotion
    ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: phasesMotion.swap.y },
        animate: { opacity: 1, y: 0, transition: { duration: phasesMotion.swap.duration, ease: phasesMotion.swap.ease } },
        exit: { opacity: 0, y: -phasesMotion.swap.y, transition: { duration: phasesMotion.swap.exitDuration } },
      };

  return (
    <section ref={rootRef} className="phases" aria-labelledby="phases-title">
      <div className="site-container">
        <div className="phases__header">
          <div>
            <p className="eyebrow">{phasesSection.eyebrow}</p>
            <h2 id="phases-title" className="phases__heading">
              {phasesSection.heading}
            </h2>
          </div>

          <div className="phases__toggle" role="tablist" aria-label={phasesSection.toggleLabel}>
            {phasesSection.variants.map((option, index) => {
              const selected = option.id === variant;
              return (
                <button
                  key={option.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`phases-tab-${option.id}`}
                  type="button"
                  role="tab"
                  className="phases__toggle-option"
                  aria-selected={selected}
                  aria-controls="phases-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setVariant(option.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <LazyMotion features={loadFramerFeatures} strict>
          <div id="phases-panel" role="tabpanel" aria-labelledby={`phases-tab-${variant}`} className="phases__panel">
            <span className="phases__line" data-phase-line aria-hidden="true" />
            <ol className="phases__list">
              {items.map((phase, index) => (
                <li key={index} className="phase" data-phase>
                  <span className="phase__marker" aria-hidden="true">
                    <span className="phase__index tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <div className="phase__copy">
                    <AnimatePresence mode="wait" initial={false}>
                      <m.h3 key={phase.title} className="phase__title" {...swap}>
                        {phase.title}
                      </m.h3>
                    </AnimatePresence>
                    <AnimatePresence mode="wait" initial={false}>
                      <m.p key={phase.body} className="phase__body" {...swap}>
                        {phase.body}
                      </m.p>
                    </AnimatePresence>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </LazyMotion>
      </div>
    </section>
  );
}
