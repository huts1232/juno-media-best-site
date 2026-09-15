import { type Fillable, isFilled, TBD } from "@/lib/tbd";

/**
 * Contactgegevens van JUNO. Enige bron voor nav, footer, CTA's en de sticky
 * knop.
 *
 * Mail en telefoon zijn TBD tot JUNO ze aanlevert: een TBD-waarde rendert
 * nergens, dus er staat geen link naar een adres dat niet bestaat. Vul ze hier
 * in, dan verschijnen ze vanzelf in de footer en het mobiele menu. `email` is
 * ook de ontvanger van het contactformulier; zolang die TBD is, geeft het
 * formulier een foutmelding in plaats van een succes.
 *
 * Social: alleen accounts die echt bestaan. Staat er geen, dan rendert er ook
 * geen social-rij. Ondersteund zijn LinkedIn en Instagram.
 */
export type SocialNetwork = "LinkedIn" | "Instagram";

export type SocialLink = {
  label: SocialNetwork;
  href: `https://${string}`;
};

export const contact = {
  email: TBD as Fillable,
  /** Zoals hij op de site staat, bijvoorbeeld "06 12 34 56 78". */
  phone: TBD as Fillable,
  calendly: "https://calendly.com/juleskorstanje/30min",
  /** Afzender van formuliermails. Het domein is geverifieerd in Resend. */
  formSender: "Juno Media contactformulier <formulier@juno-media.nl>",
  legalName: "JUNO B.V.",
  kvk: "92813089",
  socialLinks: [] as readonly SocialLink[],
} as const;

/** mailto:-link, of null zolang het adres TBD is. */
export function emailHref(): string | null {
  return isFilled(contact.email) ? `mailto:${contact.email}` : null;
}

/** tel:-link zonder spaties, of null zolang het nummer TBD is. */
export function phoneHref(): string | null {
  return isFilled(contact.phone) ? `tel:${contact.phone.replace(/[^\d+]/g, "")}` : null;
}
