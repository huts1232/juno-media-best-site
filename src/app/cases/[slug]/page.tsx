import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseDetail } from "@/components/sections/CaseDetail";
import { CASES_NAME, cases, casesPage } from "@/content/cases";
import { metaTitle } from "@/content/site";
import { isFilled } from "@/lib/tbd";

type CaseDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: CaseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = cases.find((caseItem) => caseItem.slug === slug);

  if (!item) return {};

  return {
    title: metaTitle(`${item.client} | ${CASES_NAME}`),
    description: isFilled(item.body) ? item.body : undefined,
    alternates: { canonical: `/cases/${item.slug}` },
  };
}

export default async function CaseDetailPage({ params }: CaseDetailPageProps) {
  const { slug } = await params;
  const item = cases.find((caseItem) => caseItem.slug === slug);

  if (!item) {
    notFound();
  }

  return <CaseDetail item={item} copy={casesPage} backLabel={casesPage.backLabel} />;
}
