"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { digest } from "@/content/agency";
import { positioning } from "@/content/positioning";

type ConfirmState = keyof typeof digest.confirm.heading;

/**
 * Laat /api/digest/confirm de rij bevestigen. Die route gebruikt de service
 * role; de browser heeft alleen de anon key en die mag op deze tabel niets
 * anders dan inserten.
 */
export function DigestConfirm() {
  const params = useSearchParams();
  const token = params.get("token");
  const [state, setState] = useState<ConfirmState>("loading");

  useEffect(() => {
    if (!token) {
      setState("invalid");
      return;
    }

    const controller = new AbortController();

    void fetch("/api/digest/confirm", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token }),
      signal: controller.signal,
    })
      .then((response) => response.json())
      .then((result: { status?: string }) => {
        if (result.status === "confirmed" || result.status === "already") {
          setState("success");
        } else if (result.status === "invalid") {
          setState("invalid");
        } else {
          setState("error");
        }
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setState("error");
      });

    return () => {
      controller.abort();
    };
  }, [token]);

  return (
    <>
      <p className="eyebrow">{positioning.buildLog.eyebrow}</p>
      <h1>{digest.confirm.heading[state]}</h1>
      <p className="lead">{digest.confirm.body[state]}</p>
      <Link className="agent-button" href="/">
        {digest.confirm.cta}
      </Link>
    </>
  );
}
