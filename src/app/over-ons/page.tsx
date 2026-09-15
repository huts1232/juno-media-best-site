import type { Metadata } from "next";
import { AboutSections } from "@/components/sections/AboutSections";
import { PageHero } from "@/components/sections/PageHero";
import { metaTitle, site } from "@/content/site";

export const metadata: Metadata = {
  title: metaTitle(site.pages.about.eyebrow),
  alternates: { canonical: "/over-ons" },
};

export default function AboutPage() {
  const page = site.pages.about;

  return (
    <main>
      <PageHero content={page} id="about-page-title" />
      <AboutSections content={page} />
    </main>
  );
}
