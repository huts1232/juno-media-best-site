import type { Metadata } from "next";
import { CaseStack } from "@/components/sections/CaseStack";
import { PageHero } from "@/components/sections/PageHero";
import { CASES_NAME, cases, casesPage } from "@/content/cases";
import { metaTitle, site } from "@/content/site";

export const metadata: Metadata = {
  title: metaTitle(CASES_NAME),
  description: site.pages.cases.intro,
  alternates: { canonical: "/cases" },
};

export default function CasesPage() {
  const page = site.pages.cases;

  return (
    <main>
      <PageHero content={page} id="cases-page-title" variant="full" scrollLabel={page.scrollLabel} />
      <section aria-label={casesPage.listLabel}>
        <CaseStack items={cases} copy={casesPage} />
      </section>
    </main>
  );
}
