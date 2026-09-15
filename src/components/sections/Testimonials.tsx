"use client";

import { useRef } from "react";
import type { Testimonial } from "@/content/testimonials";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import { testimonialMotion } from "@/lib/motion-tokens";

type TestimonialsProps = {
  content: {
    eyebrow: string;
    heading: string;
    sourceLabel: string;
    items: readonly Testimonial[];
  };
};

/**
 * Quote-first: de quote is het grootste element, naam en bron staan er klein
 * onder. Geen kaarten en geen schaduwen, alleen haarlijnen tussen de quotes.
 * De eerste quote staat over de volle breedte, de rest in twee kolommen.
 *
 * Zonder quotes rendert er niets: liever geen sectie dan een verzonnen quote.
 */
export function Testimonials({ content }: TestimonialsProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const hasItems = content.items.length > 0;

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-testimonial-reveal]", {
        y: testimonialMotion.y,
        autoAlpha: 0,
        duration: testimonialMotion.duration,
        ease: testimonialMotion.ease,
        stagger: testimonialMotion.stagger,
        scrollTrigger: { trigger: root, start: testimonialMotion.triggerStart, once: true },
      });
    }, root);

    return () => ctx.revert();
  }, [hasItems, reducedMotion]);

  if (!hasItems) return null;

  return (
    <section ref={rootRef} className="testimonials" aria-labelledby="home-testimonials-title">
      <div className="site-container">
        <div className="testimonials__header" data-testimonial-reveal>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="home-testimonials-title" className="testimonials__heading">
            {content.heading}
          </h2>
        </div>

        <ul className="testimonials__list">
          {content.items.map((item) => (
            <li key={`${item.name}-${item.company}`} className="testimonials__item" data-testimonial-reveal>
              <figure className="testimonial">
                <blockquote className="testimonial__quote">
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption className="testimonial__caption">
                  <span className="testimonial__name">{item.name}</span>
                  <span className="testimonial__role">
                    {item.role}, {item.company}
                  </span>
                  <a className="testimonial__source" href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {content.sourceLabel}
                  </a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
