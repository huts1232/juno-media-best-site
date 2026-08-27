import { positioning } from "@/content/positioning";

/**
 * Kleine regel onder een primaire knop. Rendert niets zolang de garantie
 * uitstaat: een belofte die nog niet hard is hoort niet gedempt op de site,
 * hij hoort er niet.
 */
export function GuaranteeNote({ className }: { className?: string }) {
  if (!positioning.guarantee.enabled) return null;

  return <p className={className ?? "guarantee-note"}>{positioning.guarantee.text}</p>;
}
