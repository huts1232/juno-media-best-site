"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { GuaranteeNote } from "@/components/ui/GuaranteeNote";
import { positioning } from "@/content/positioning";
import { useConfiguratorCta } from "@/hooks/useConfiguratorCta";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/cn";

type ConfigureCtaProps = {
  /** Afwijkend label; standaard het ene CTA-label van de site. */
  label?: string;
  /** Vult de configurator voor met dit product. */
  productSlug?: string;
  className?: string;
  /** Toont de garantieregel eronder, mits die aanstaat. */
  withGuarantee?: boolean;
  children?: ReactNode;
};

/**
 * De enige knop die de site kent. Bestemming is altijd de configurator; alleen
 * het label wisselt. Wie hier een tweede href aan toevoegt, breekt de belofte
 * van één CTA.
 */
export function ConfigureCta({
  label = positioning.cta.label,
  productSlug,
  className,
  withGuarantee = false,
  children,
}: ConfigureCtaProps) {
  const ref = useMagnetic<HTMLAnchorElement>();
  const { href, onClick } = useConfiguratorCta(productSlug);

  const link = (
    <Link
      ref={ref}
      href={href}
      onClick={onClick}
      className={cn("configure-cta", className)}
      aria-label={label === positioning.cta.label ? undefined : positioning.cta.ariaLabel}
    >
      <span className="configure-cta__label">{label}</span>
      {children}
      <svg className="configure-cta__arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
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
  );

  if (!withGuarantee) return link;

  return (
    <span className="configure-cta__wrap">
      {link}
      <GuaranteeNote />
    </span>
  );
}
