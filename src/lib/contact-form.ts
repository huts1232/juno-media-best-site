/**
 * Validatie van het contactformulier. Eén implementatie voor de browser en de
 * API-route, zodat de server niets accepteert wat het formulier zou weigeren
 * en andersom.
 */
export type ContactFormValues = {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
};

export type ContactFormField = keyof ContactFormValues;

/** Naam van het honeypotveld: onzichtbaar voor mensen, bots vullen het in. */
export const HONEYPOT_FIELD = "website";

/** Maximale lengtes; houdt de mail leesbaar en misbruik klein. */
export const CONTACT_LIMITS = {
  name: 120,
  email: 254,
  company: 160,
  message: 5000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Velden die niet kloppen. Leeg betekent: geldig. */
export function invalidContactFields(values: ContactFormValues, budgetOptions: readonly string[]): ContactFormField[] {
  const invalid: ContactFormField[] = [];
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name || name.length > CONTACT_LIMITS.name) invalid.push("name");
  if (email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(email)) invalid.push("email");
  if (values.company.trim().length > CONTACT_LIMITS.company) invalid.push("company");
  if (!budgetOptions.includes(values.budget)) invalid.push("budget");
  if (!message || message.length > CONTACT_LIMITS.message) invalid.push("message");

  return invalid;
}

/** Leest onbekende JSON veilig uit tot formulierwaarden; alles wat geen string is wordt leeg. */
export function toContactFormValues(input: unknown): ContactFormValues {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const text = (key: ContactFormField) => (typeof source[key] === "string" ? (source[key] as string) : "");

  return {
    name: text("name"),
    email: text("email"),
    company: text("company"),
    budget: text("budget"),
    message: text("message"),
  };
}

/** Antwoord van /api/contact. */
export type ContactResponse =
  | { status: "success" }
  | { status: "invalid"; fields: ContactFormField[] }
  | { status: "rate" | "unavailable" | "error" };
