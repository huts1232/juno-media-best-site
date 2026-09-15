"use client";

import { LazyMotion } from "framer-motion";
import * as m from "framer-motion/m";
import { type CSSProperties, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { type PhaseVariant, phases, phasesSection } from "@/content/phases";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getActiveLenis } from "@/lib/lenis";
import { phasesMotion } from "@/lib/motion-tokens";

const loadFramerFeatures = () => import("@/lib/framer-features").then((mod) => mod.default);

type FlowStyle = CSSProperties & { "--phase-count": number };

/**
 * Projectfases als visuele flow: genummerde nodes op één lijn, met een toggle
 * tussen het websitetraject en het agenttraject.
 *
 * Vanaf 1024px loopt de flow horizontaal en pint de sectie. De scroll vult de
 * lijn van de eerste naar de laatste node; elke node die de lijn bereikt is
 * klaar, de laatst bereikte is actief en zijn uitleg staat in het detailvlak
 * eronder. Daaronder loopt de flow verticaal zonder pin: de lijn vult mee met
 * de scroll en elke fase toont zijn eigen uitleg.
 *
 * De actieve fase volgt de getekende lijn en niet de ruwe scrollpositie, zodat
 * highlight en lijn tijdens de scrub-vertraging niet uit elkaar lopen. Een klik
 * op een node scrollt naar het punt waar die fase actief is, zodat scroll en
 * staat één bron houden. Bij reduced motion: geen pin en geen scrub, de lijn
 * staat vol en een klik kiest de fase.
 *
 * Screenreaders lezen de lijst (titel plus uitleg per fase). Het detailvlak
 * herhaalt de actieve fase alleen visueel en is aria-hidden.
 */
export function Stages() {
  const rootRef = useRef<HTMLElement | null>(null);
  const flowRef = useRef<HTMLOListElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  /** Afstand van elke node tot de eerste, langs de as van de flow. */
  const offsetsRef = useRef<number[]>([]);
  const activeRef = useRef(0);
  const [variant, setVariant] = useState<PhaseVariant>(phasesSection.variants[0].id);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const items = phases[variant];
  const count = items.length;

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    const flow = flowRef.current;
    const fill = fillRef.current;
    if (!root || !flow || !fill || reducedMotion) return;

    const matchMedia = gsap.matchMedia();

    const markActive = (filled: number) => {
      const offsets = offsetsRef.current;
      let next = 0;
      for (let index = 0; index < offsets.length; index += 1) {
        if (offsets[index] <= filled + 1) next = index;
      }
      if (next === activeRef.current) return;
      activeRef.current = next;
      setActive(next);
    };

    /**
     * Meet de nodes en zet de lijn van het midden van de eerste naar het midden
     * van de laatste. Via offsetLeft/offsetTop, zodat de reveal (y op de <li>)
     * de meting niet verschuift.
     */
    const measure = (horizontal: boolean) => {
      const centers = gsap.utils
        .toArray<HTMLElement>("[data-phase-node]", flow)
        .map((node) => offsetWithin(node, flow, horizontal) + (horizontal ? node.offsetWidth : node.offsetHeight) / 2);
      const first = centers[0] ?? 0;
      const length = (centers[centers.length - 1] ?? 0) - first;

      offsetsRef.current = centers.map((center) => center - first);
      gsap.set(
        fill,
        horizontal
          ? { left: first, width: length, top: "", height: "" }
          : { top: first, height: length, left: "", width: "" },
      );

      return { first, length };
    };

    const setup = (horizontal: boolean) => {
      let { first, length } = measure(horizontal);
      const remeasure = () => {
        ({ first, length } = measure(horizontal));
      };

      // Horizontaal: de sectie pint en de hele scrollafstand vult de lijn.
      // Verticaal: de lijn vult 1:1 met de scroll, gemeten vanaf het moment dat
      // de eerste node de leeslijn passeert.
      const scrollTrigger: ScrollTrigger.Vars = horizontal
        ? {
            trigger: root,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * phasesMotion.scrollPerPhase * (count - 1))}`,
            pin: true,
          }
        : {
            trigger: flow,
            start: () => `top+=${first} ${phasesMotion.readingLine}`,
            end: () => `+=${length}`,
          };

      let tween: gsap.core.Tween | undefined;
      tween = gsap.fromTo(
        fill,
        { [horizontal ? "scaleX" : "scaleY"]: 0 },
        {
          [horizontal ? "scaleX" : "scaleY"]: 1,
          ease: "none",
          // De voortgang van de tween, niet die van de scroll: zo volgt de
          // highlight de getekende lijn, ook tijdens de scrub-vertraging.
          onUpdate: () => markActive((tween?.progress() ?? 0) * length),
          scrollTrigger: {
            ...scrollTrigger,
            scrub: phasesMotion.scrub,
            invalidateOnRefresh: true,
            onRefreshInit: remeasure,
          },
        },
      );

      triggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        triggerRef.current = null;
        tween?.scrollTrigger?.kill();
        tween?.kill();
        tween = undefined;
        gsap.set(fill, { clearProps: "all" });
      };
    };

    matchMedia.add(phasesMotion.horizontalQuery, () => setup(true));
    matchMedia.add(phasesMotion.verticalQuery, () => setup(false));

    const ctx = gsap.context(() => {
      // clearProps: een transform of opacity op de <li> maakt er een eigen
      // stacking context van, en dan tekent de lijn over de nodes heen.
      gsap.from("[data-phase]", {
        y: phasesMotion.step.y,
        autoAlpha: 0,
        duration: phasesMotion.step.duration,
        ease: phasesMotion.step.ease,
        stagger: phasesMotion.step.stagger,
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: flow, start: phasesMotion.triggerStart, once: true },
      });
    }, root);

    return () => {
      ctx.revert();
      matchMedia.revert();
    };
  }, [count, reducedMotion]);

  // Andere teksten geven op mobiel andere hoogtes: nodes en lijn opnieuw meten.
  useEffect(() => {
    if (!reducedMotion) ScrollTrigger.refresh();
  }, [variant, reducedMotion]);

  const selectPhase = (index: number) => {
    const trigger = triggerRef.current;
    const lenis = getActiveLenis();
    const offsets = offsetsRef.current;
    const length = offsets[offsets.length - 1] ?? 0;

    if (!trigger || !lenis || length <= 0) {
      activeRef.current = index;
      setActive(index);
      return;
    }

    // Net voorbij het punt waar de lijn deze node bereikt, zodat hij actief is.
    const progress = Math.min(1, (offsets[index] + 2) / length);
    lenis.scrollTo(trigger.start + progress * (trigger.end - trigger.start), {
      duration: phasesMotion.clickScrollDuration,
    });
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = phasesSection.variants.length;
    const next =
      event.key === "ArrowRight" ? (index + 1) % total : event.key === "ArrowLeft" ? (index - 1 + total) % total : -1;
    if (next === -1) return;

    event.preventDefault();
    setVariant(phasesSection.variants[next].id);
    tabRefs.current[next]?.focus();
  };

  const current = items[Math.min(active, count - 1)];
  // Altijd een animate: de server rendert zonder reduced-motion-kennis de
  // beginstand, en zonder animate bleef het vlak daarna op opacity 0 staan.
  const enter = {
    initial: { opacity: 0, y: phasesMotion.swap.y },
    animate: {
      opacity: 1,
      y: 0,
      transition: reducedMotion
        ? { duration: 0 }
        : { duration: phasesMotion.swap.duration, ease: phasesMotion.swap.ease },
    },
  };

  return (
    <section ref={rootRef} className="phases" aria-labelledby="phases-title">
      <div className="site-container phases__inner">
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
            <ol ref={flowRef} className="phases__flow" style={{ "--phase-count": count } as FlowStyle}>
              <span ref={fillRef} className="phases__fill" aria-hidden="true" />
              {items.map((phase, index) => {
                const state = index < active ? "done" : index === active ? "active" : "upcoming";
                return (
                  <li
                    key={index}
                    className="phase"
                    data-phase
                    data-state={state}
                    aria-current={index === active ? "step" : undefined}
                  >
                    <button type="button" className="phase__node" onClick={() => selectPhase(index)}>
                      <span className="phase__dot" data-phase-node aria-hidden="true">
                        <span className="phase__index tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                      </span>
                      <span className="phase__title">{phase.title}</span>
                    </button>
                    <p className="phase__body">{phase.body}</p>
                  </li>
                );
              })}
            </ol>

            <div className="phases__detail" aria-hidden="true">
              <m.p key={`${variant}-${active}-index`} className="phases__detail-index tabular-nums" {...enter}>
                {String(active + 1).padStart(2, "0")}
                <span> / {String(count).padStart(2, "0")}</span>
              </m.p>
              <m.div key={`${variant}-${active}-copy`} className="phases__detail-copy" {...enter}>
                <p className="phases__detail-title">{current.title}</p>
                <p className="phases__detail-body">{current.body}</p>
              </m.div>
            </div>
          </div>
        </LazyMotion>
      </div>
    </section>
  );
}

/** Positie van `element` binnen `container` langs één as, zonder transforms. */
function offsetWithin(element: HTMLElement, container: HTMLElement, horizontal: boolean) {
  let offset = 0;
  let node: HTMLElement | null = element;

  while (node && node !== container) {
    offset += horizontal ? node.offsetLeft : node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }

  return offset;
}
