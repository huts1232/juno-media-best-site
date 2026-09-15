import type { Metadata } from "next";
import Link from "next/link";
import { metaTitle, site } from "@/content/site";

export const metadata: Metadata = {
  title: metaTitle(site.notFound.title),
  robots: { index: false },
};

/** Vervangt de Engelse standaard-404 van Next, ook voor notFound() in de detailroutes. */
export default function NotFound() {
  const copy = site.notFound;

  return (
    <main className="page-shell">
      <p className="eyebrow">{copy.eyebrow}</p>
      <h1>{copy.title}</h1>
      <p className="lead">{copy.intro}</p>
      <div className="page-shell__actions">
        <Link className="agent-button" href={copy.cta.href}>
          {copy.cta.label}
        </Link>
      </div>
    </main>
  );
}
