"use client";

import { useRef } from "react";
import { positioning } from "@/content/positioning";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import { notDoingMotion } from "@/lib/motion-tokens";

/**
 * Drie regels, groot gezet, op een afwijkende achtergrond. Geen visual en geen
 * icoon: de typografie is de sectie. Eronder één gedempte regel over wat we in
 * week 1 wél doen.
 *
 * Bij reduced motion staan de regels al in ruststand (CSS).
 */
export function NotDoing() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-not-doing]", {
        y: notDoingMotion.y,
        autoAlpha: 0,
        duration: notDoingMotion.duration,
        ease: notDoingMotion.ease,
        stagger: notDoingMotion.stagger,
        scrollTrigger: {
          trigger: root,
          start: notDoingMotion.triggerStart,
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { notDoing } = positioning;

  return (
    <section ref={rootRef} className="not-doing" aria-label={notDoing.ariaLabel}>
      <div className="site-container">
        <p className="not-doing__lines">
          {notDoing.lines.map((line) => (
            <span key={line} data-not-doing className="not-doing__line">
              {line}
            </span>
          ))}
        </p>
        <p data-not-doing className="not-doing__support">
          {notDoing.support}
        </p>
      </div>
    </section>
  );
}
