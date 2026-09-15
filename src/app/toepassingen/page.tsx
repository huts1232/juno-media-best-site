import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { AgencyIcon } from "@/components/ui/AgencyIcon";
import { getBranche, useCases, useCasesIndex } from "@/content/use-cases";
import { metaTitle } from "@/content/site";

export const metadata: Metadata = {
  title: metaTitle(useCasesIndex.title),
  description: useCasesIndex.intro,
  alternates: { canonical: "/toepassingen" },
  // Niet indexeren tot de branchepagina's gecontroleerd zijn.
  robots: { index: false },
};

export default function UseCasesPage() {
  return (
    <main>
      <PageHero
        content={{
          eyebrow: useCasesIndex.eyebrow,
          title: useCasesIndex.title,
          intro: useCasesIndex.intro,
        }}
        id="toepassingen-title"
      />

      <section className="use-case-index" aria-label={useCasesIndex.title}>
        <div className="site-container">
          <ul className="use-case-grid">
            {useCases.map((item) => {
              const branche = getBranche(item.slug);

              return (
                <li key={item.slug}>
                  <Link className="use-case-card" href={`/toepassingen/${item.slug}`}>
                    <AgencyIcon name={branche.icon} className="use-case-card__icon" />
                    <span className="use-case-card__name">{branche.name}</span>
                    <span className="use-case-card__result">{branche.summary}</span>
                    <span className="use-case-card__cta">
                      {useCasesIndex.cta}
                      <span className="use-case-card__arrow" aria-hidden="true">
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
