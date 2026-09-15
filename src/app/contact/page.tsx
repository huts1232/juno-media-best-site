import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { metaTitle, site } from "@/content/site";

export const metadata: Metadata = {
  title: metaTitle(site.pages.contact.eyebrow),
  description: site.pages.contact.intro,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const page = site.pages.contact;

  return (
    <main>
      <PageHero content={page} id="contact-page-title" />
      <ContactForm content={page.form} />
    </main>
  );
}
