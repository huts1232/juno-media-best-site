import { NextResponse } from "next/server";
import { getSupabaseServiceClient } from "@/lib/supabase";

/**
 * Zet `confirmed` op true. Dit loopt bewust via de service role en niet via
 * anon: anon heeft op digest_subscribers alleen een insert-policy, dus kan
 * niemand met een geraden token andermans rij aanpassen. De service key blijft
 * server-side; het token komt in de body en niet in de URL, zodat het niet in
 * proxy- en serverlogs belandt.
 */
export async function POST(request: Request) {
  let payload: { token?: unknown };

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ status: "invalid" }, { status: 400 });
  }

  const token = typeof payload.token === "string" ? payload.token.trim() : "";

  // Zelfde grenzen als de check-constraint in de insert-policy.
  if (token.length < 16 || token.length > 128) {
    return NextResponse.json({ status: "invalid" }, { status: 400 });
  }

  const supabase = getSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json({ status: "error" }, { status: 503 });
  }

  // Alleen nog onbevestigde rijen bijwerken, zodat we aan het aantal geraakte
  // rijen kunnen zien of dit een eerste bevestiging was.
  const { data, error } = await supabase
    .from("digest_subscribers")
    .update({ confirmed: true })
    .eq("token", token)
    .eq("confirmed", false)
    .select("id");

  if (error) {
    return NextResponse.json({ status: "error" }, { status: 500 });
  }

  if (data && data.length > 0) {
    return NextResponse.json({ status: "confirmed" });
  }

  // Niets bijgewerkt: of het token bestaat niet, of het was al bevestigd.
  const { data: existing, error: lookupError } = await supabase
    .from("digest_subscribers")
    .select("id")
    .eq("token", token)
    .maybeSingle();

  if (lookupError) {
    return NextResponse.json({ status: "error" }, { status: 500 });
  }

  return NextResponse.json({ status: existing ? "already" : "invalid" });
}
