"use client";

import Link from "next/link";
import { useEffect } from "react";
import { site } from "@/content/site";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

/** Vervangt de Engelse standaardfoutmelding van Next binnen de root-layout. */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const copy = site.error;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="page-shell">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h1>{copy.title}</h1>
      <p className="lead">{copy.intro}</p>
      <div className="page-shell__actions">
        <button type="button" className="agent-button" onClick={reset}>
          {copy.retryLabel}
        </button>
        <Link className="agent-button" href="/">
          {copy.homeLabel}
        </Link>
      </div>
    </main>
  );
}
