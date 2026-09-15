import { NextResponse } from "next/server";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import {
  type ContactResponse,
  HONEYPOT_FIELD,
  invalidContactFields,
  toContactFormValues,
} from "@/lib/contact-form";
import { isFilled } from "@/lib/tbd";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Maximaal vijf aanvragen per IP per uur. */
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;

/**
 * In het geheugen van de draaiende instantie: genoeg om het formulier niet als
 * spamkanon te laten gebruiken, bewust geen verdediging tegen een verdeelde
 * aanval. Bij meerdere instanties telt elke instantie zijn eigen vensters.
 */
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  const limited = recent.length >= RATE_LIMIT;

  if (!limited) recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) hits.delete(key);
    }
  }

  return limited;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "onbekend";
  return request.headers.get("x-real-ip") ?? "onbekend";
}

function respond(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status });
}

/** Geen regeleinden in een mailheader: voorkomt header-injectie via de naam. */
function singleLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

/**
 * Contactformulier: valideert, weert bots en mailt via Resend naar het adres
 * uit content/contact.ts. Succes alleen als Resend de mail heeft aangenomen;
 * elke andere uitkomst is een fout die het formulier ook als fout toont.
 */
export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return respond({ status: "invalid", fields: [] }, 400);
  }

  // Honeypot gevuld: een bot. Die krijgt een gewoon succes terug, zodat hij niet
  // leert dat het veld de verklikker is. Er gaat niets de deur uit.
  const trap = (payload as Record<string, unknown> | null)?.[HONEYPOT_FIELD];
  if (typeof trap === "string" && trap.trim() !== "") {
    return respond({ status: "success" }, 200);
  }

  const values = toContactFormValues(payload);
  const invalid = invalidContactFields(values, site.pages.contact.form.fields.budget.options);
  if (invalid.length > 0) {
    return respond({ status: "invalid", fields: invalid }, 400);
  }

  if (isRateLimited(clientIp(request))) {
    return respond({ status: "rate" }, 429);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !isFilled(contact.email)) {
    console.error("[contact] niet verstuurd: RESEND_API_KEY of contact.email ontbreekt");
    return respond({ status: "unavailable" }, 503);
  }

  const name = singleLine(values.name);
  const lines = [
    `Naam: ${name}`,
    `E-mail: ${values.email.trim()}`,
    `Bedrijf: ${values.company.trim() || "-"}`,
    `Budget: ${values.budget}`,
    "",
    values.message.trim(),
  ];

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: contact.formSender,
        to: [contact.email],
        reply_to: values.email.trim(),
        subject: `Projectaanvraag van ${name}`,
        text: lines.join("\n"),
      }),
    });

    if (!response.ok) {
      console.error(`[contact] Resend weigerde de mail: ${response.status} ${await response.text()}`);
      return respond({ status: "error" }, 502);
    }
  } catch (error) {
    console.error("[contact] Resend niet bereikbaar", error);
    return respond({ status: "error" }, 502);
  }

  return respond({ status: "success" }, 200);
}
