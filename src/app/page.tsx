import { IntroOverlay } from "@/components/layout/IntroOverlay";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { CaseAccordion } from "@/components/sections/CaseAccordion";
import { CertificationBar } from "@/components/sections/CertificationBar";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { DigestSignup } from "@/components/sections/DigestSignup";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { ScrollStatement } from "@/components/sections/ScrollStatement";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { Stages } from "@/components/sections/Stages";
import { StatsCards } from "@/components/sections/StatsCards";
import { Testimonials } from "@/components/sections/Testimonials";
import { cases, casesSection } from "@/content/cases";
import { faq } from "@/content/faq";
import { servicesBento } from "@/content/services";
import { site } from "@/content/site";
import { testimonials, verifiableTestimonials } from "@/content/testimonials";

export default function Home() {
  return (
    <main>
      <IntroOverlay />
      <Hero content={site.pages.home.hero} />
      <ClientLogos />
      <ScrollStatement content={site.pages.home.statement} />
      <CertificationBar />
      <StatsCards content={site.pages.home.stats} />
      <BeforeAfter />
      <Stages />
      <ServicesBento content={servicesBento} />
      <CaseAccordion content={casesSection} items={cases} />
      <Testimonials content={{ ...testimonials, items: verifiableTestimonials(testimonials.items) }} />
      <Faq content={faq} />
      <DigestSignup />
      <CtaBanner content={site.pages.home.ctaBanner} />
    </main>
  );
}
