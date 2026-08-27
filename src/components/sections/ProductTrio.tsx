"use client";

import { useRef } from "react";
import { ConfigureCta } from "@/components/ui/ConfigureCta";
import { positioning, type Product } from "@/content/positioning";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { formatEuro } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { productTrioMotion } from "@/lib/motion-tokens";

/**
 * Drie producten met een naam, in plaats van een dienstenlijst. Elke kaart
 * heeft één regel over wat hij doet en drie bullets: wat hij overneemt, wat
 * hij oplevert en waar hij op draait.
 *
 * De prijs komt uit positioning.ts. Zolang die null is staat er "Prijs op
 * aanvraag" in dezelfde typografie — geen €0 en geen "vanaf €—".
 *
 * De reveal is dezelfde als die van StatsCards: schuin invliegen op desktop,
 * alleen y op mobiel, want schuin kost daar te veel horizontale ruimte.
 */
export function ProductTrio() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    // Bij reduced motion staan de kaarten al in ruststand (CSS).
    if (!root || reducedMotion) return;

    let matchMedia: gsap.MatchMedia | undefined;

    const ctx = gsap.context(() => {
      matchMedia = gsap.matchMedia();

      matchMedia.add(
        { desktop: productTrioMotion.desktopQuery, mobile: productTrioMotion.mobileQuery },
        (context) => {
          const { desktop } = context.conditions as { desktop: boolean };
          const { desktop: d, mobile: m } = productTrioMotion;

          gsap.fromTo(
            "[data-product-card]",
            desktop ? { y: d.y, autoAlpha: 0 } : { y: m.y, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: desktop ? d.duration : m.duration,
              ease: desktop ? d.ease : m.ease,
              stagger: productTrioMotion.stagger,
              scrollTrigger: {
                trigger: root,
                start: productTrioMotion.triggerStart,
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

  const { products } = positioning;

  return (
    <section ref={rootRef} className="product-trio" aria-labelledby="product-trio-title">
      <div className="site-container">
        <p className="eyebrow">{products.eyebrow}</p>
        <h2 id="product-trio-title" className="product-trio__heading">
          {products.heading}
        </h2>
        <p className="lead">{products.intro}</p>

        <ul className="product-trio__grid">
          {products.items.map((product) => (
            <li key={product.slug} className="product-trio__cell">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { products } = positioning;
  const { bulletLabels } = products;

  const bullets = [
    { label: bulletLabels.takesOver, body: product.takesOver },
    { label: bulletLabels.delivers, body: product.delivers },
    { label: bulletLabels.runsOn, body: product.runsOn },
  ];

  return (
    <article
      className="product-card"
      data-product-card
      data-featured={product.featured ? "true" : undefined}
    >
      <p className="eyebrow product-card__domain">{product.domain}</p>
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__line">{product.line}</p>

      <dl className="product-card__bullets">
        {bullets.map((bullet) => (
          <div key={bullet.label} className="product-card__bullet">
            <dt>{bullet.label}</dt>
            <dd>{bullet.body}</dd>
          </div>
        ))}
      </dl>

      <p className="product-card__price">
        {product.pricePerMonth === null ? (
          products.priceOnRequest
        ) : (
          <>
            <span className="tabular-nums">{formatEuro(product.pricePerMonth)}</span>
            <span className="product-card__price-suffix">{products.priceSuffix}</span>
          </>
        )}
      </p>

      <ConfigureCta
        label={products.ctaTemplate.replace("{naam}", product.name)}
        productSlug={product.slug}
        className="product-card__cta"
        withGuarantee
      />
    </article>
  );
}
