import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Services } from "@/components/sections/Services";
import { services } from "@/content/services";
import { metaTitle } from "@/content/site";

export const metadata: Metadata = {
  title: metaTitle(services.hero.eyebrow),
  description: services.hero.intro,
  alternates: { canonical: "/diensten" },
};

export default function DienstenPage() {
  return (
    <main>
      <PageHero content={services.hero} id="diensten-page-title" />
      <Services content={services} />
    </main>
  );
}
