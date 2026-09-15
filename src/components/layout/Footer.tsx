"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import LogoMark from "@/components/brand/LogoMark";
import type { SocialLink, SocialNetwork } from "@/content/contact";
import { useMagnetic } from "@/hooks/useMagnetic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/gsap";
import { footerMotion } from "@/lib/motion-tokens";

type FooterColumn = {
  title: string;
  links: readonly {
    label: string;
    href: string;
  }[];
};

type FooterContent = {
  copyright: string;
  kvk: string;
  columns: readonly FooterColumn[];
};


type FooterProps = {
  content: FooterContent;
  brandName: string;
  socialLabel: string;
  socialLinks: readonly SocialLink[];
};

export function Footer({ content, brandName, socialLabel, socialLinks }: FooterProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const columnRefs = useRef<Array<HTMLElement | null>>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const columns = columnRefs.current.filter(Boolean) as HTMLElement[];

    if (reducedMotion) {
      gsap.set(columns, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        columns,
        { opacity: 0, y: footerMotion.columnY },
        {
          opacity: 1,
          y: 0,
          duration: footerMotion.columnDuration,
          ease: footerMotion.columnEase,
          stagger: footerMotion.columnStagger,
          scrollTrigger: {
            trigger: root,
            start: footerMotion.triggerStart,
            once: true,
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer ref={rootRef} className="site-footer" data-cta-zone="footer">
      <div className="site-container">
        <div className="site-footer__brand">
          {/* De wordmark eronder noemt de naam al. */}
          <span className="site-footer__brand-mark" aria-hidden="true">
            <LogoMark variant="fill" />
          </span>
          <p className="site-footer__brand-word">{brandName}</p>
        </div>

        <div className="site-footer__columns">
          {content.columns.map((column, index) => {
            const titleId = `footer-column-${index}`;

            return (
              <nav
                key={column.title}
                ref={(node) => {
                  columnRefs.current[index] = node;
                }}
                className="site-footer__column"
                aria-labelledby={titleId}
              >
                <p id={titleId} className="eyebrow site-footer__title">
                  {column.title}
                </p>
                <ul className="site-footer__links">
                  {column.links.map((link) => (
                    <li key={`${link.label}-${link.href}`}>
                      <FooterLink link={link} />
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}
        </div>

        {/* Alleen accounts die bestaan (content/contact.ts); anders geen rij. */}
        {socialLinks.length > 0 ? (
          <div className="site-footer__contact">
            <nav className="site-footer__social" aria-label={socialLabel}>
              {socialLinks.map((link) => (
                <SocialIconLink key={`${link.label}-${link.href}`} link={link} />
              ))}
            </nav>
          </div>
        ) : null}

        <div className="site-footer__bottom">
          <p>{content.copyright}</p>
          <p>{content.kvk}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ link }: { link: { label: string; href: string } }) {
  if (isExternalHref(link.href)) {
    return (
      <a href={link.href} className="site-footer__link">
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.href} className="site-footer__link">
      {link.label}
    </Link>
  );
}

function SocialIconLink({ link }: { link: SocialLink }) {
  const ref = useMagnetic<HTMLAnchorElement>(0.24);

  return (
    <a
      ref={ref}
      href={link.href}
      className="site-footer__social-link"
      aria-label={link.label}
      target={isExternalHref(link.href) ? "_blank" : undefined}
      rel={isExternalHref(link.href) ? "noreferrer" : undefined}
    >
      <SocialIcon name={link.label} />
    </a>
  );
}

function SocialIcon({ name }: { name: SocialNetwork }) {
  if (name === "Instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
        <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="16.5" cy="7.7" r=".9" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      <rect x="5" y="10" width="3" height="8" rx=".7" fill="currentColor" />
      <circle cx="6.5" cy="6.9" r="1.6" fill="currentColor" />
      <path d="M12 10v8M12 13.7c.8-2.4 5-2.7 5 1.1V18" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function isExternalHref(href: string) {
  return href.startsWith("http") || href.startsWith("mailto:");
}
