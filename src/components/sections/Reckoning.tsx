"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, type MouseEvent } from "react";
import { reckoning } from "@/content/positioning";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useMagnetic } from "@/hooks/useMagnetic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { formatEuro } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { reckoningMotion } from "@/lib/motion-tokens";
import { scrollToSection } from "@/lib/scroll-to-section";

type Side = {
  label: string;
  price: number | null;
  unit: string;
  notes: readonly string[];
};

/**
 * De rekensom: agent links, mens rechts, gelijke kolommen achter een lijn die
 * van boven naar beneden groeit. Geen kleur en geen opmaak die één kant als
 * "de goede" markeert — zodra de vergelijking visueel stuurt leest hij als
 * reclame. Beide kolommen dragen hetzelfde icoon en dezelfde typografie; de
 * cijfers doen het werk.
 *
 * Een prijs die null is toont `priceFallback` in de typografie van het bedrag.
 * De eenheid ("per maand") hoort bij een bedrag en valt dan mee weg.
 *
 * Onder 900px stapelen de kolommen en groeit de lijn van links naar rechts.
 */
export function Reckoning() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    // Bij reduced motion staat de lijn al in ruststand (CSS).
    if (!root || reducedMotion) return;

    let matchMedia: gsap.MatchMedia | undefined;

    const ctx = gsap.context(() => {
      matchMedia = gsap.matchMedia();

      matchMedia.add(
        { wide: reckoningMotion.wideQuery, narrow: reckoningMotion.narrowQuery },
        (context) => {
          const { wide } = context.conditions as { wide: boolean };
          const axis = wide ? "scaleY" : "scaleX";

          gsap.fromTo(
            "[data-reckoning-divider]",
            { [axis]: 0 },
            {
              [axis]: 1,
              transformOrigin: wide ? "top center" : "left center",
              duration: reckoningMotion.duration,
              ease: reckoningMotion.ease,
              scrollTrigger: {
                trigger: root,
                start: reckoningMotion.triggerStart,
                once: true,
              },
            },
          );
        },
      );
    }, root);

    return () => {
      matchMedia?.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section ref={rootRef} className="reckoning" aria-labelledby="reckoning-title">
      <div className="site-container">
        <h2 id="reckoning-title" className="reckoning__heading">
          {reckoning.heading}
        </h2>

        <div className="reckoning__columns">
          <ReckoningColumn side={reckoning.agent} />
          <div className="reckoning__divider" data-reckoning-divider aria-hidden="true" />
          <ReckoningColumn side={reckoning.human} />
        </div>

        <div className="reckoning__foot">
          <p className="reckoning__footnote">{reckoning.footnote}</p>
          <RoiCta />
        </div>
      </div>
    </section>
  );
}

function ReckoningColumn({ side }: { side: Side }) {
  return (
    <div className="reckoning__col">
      <p className="eyebrow reckoning__label">{side.label}</p>
      <p className="reckoning__price">
        {side.price === null ? (
          reckoning.priceFallback
        ) : (
          <span className="tabular-nums">{formatEuro(side.price)}</span>
        )}
      </p>
      {side.price === null ? null : <p className="reckoning__unit">{side.unit}</p>}

      <ul className="reckoning__notes">
        {side.notes.map((note) => (
          <li key={note} className="reckoning__note">
            <NoteIcon />
            <span>{note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Hetzelfde neutrale icoon aan beide kanten: geen vinkje, geen kruisje. */
function NoteIcon() {
  return (
    <svg className="reckoning__note-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="8" r="1.8" fill="currentColor" />
    </svg>
  );
}

/**
 * Naar de calculator. Op de homepage scrollt de knop met de nav-offset; op
 * een andere pagina navigeert hij naar /#roi, waar scroll-margin-top de
 * landing goed zet. Modifier-kliks blijven een gewone navigatie.
 */
function RoiCta() {
  const pathname = usePathname();
  const ref = useMagnetic<HTMLAnchorElement>();
  const targetId = reckoning.ctaTargetId;

  const onClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (pathname !== "/") return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.button !== 0) return;
      if (scrollToSection(targetId)) event.preventDefault();
    },
    [pathname, targetId],
  );

  return (
    <Link ref={ref} href={`/#${targetId}`} onClick={onClick} className="reckoning__cta">
      <span>{reckoning.cta}</span>
      <svg className="reckoning__cta-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path
          d="M8 3v9M3.5 7.5 8 12l4.5-4.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
    </Link>
  );
}
