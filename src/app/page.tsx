import { IntroOverlay } from "@/components/layout/IntroOverlay";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { CertificationBar } from "@/components/sections/CertificationBar";
import { Hero } from "@/components/sections/Hero";
import { ScrollStatement } from "@/components/sections/ScrollStatement";
import { StatsCards } from "@/components/sections/StatsCards";
import { Stages } from "@/components/sections/Stages";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { CasesGrid } from "@/components/sections/CasesGrid";
import { cases, casesSection } from "@/content/cases";
import { servicesBento } from "@/content/services";
import { site } from "@/content/site";
import { testimonials } from "@/content/testimonials";
import { Testimonials } from "@/components/sections/Testimonials";
import { faq } from "@/content/faq";
import { Faq } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { DigestSignup } from "@/components/sections/DigestSignup";

export default function Home() {
  return (
    <main>
      <IntroOverlay />
      <Hero content={site.pages.home.hero} />
      <ScrollStatement content={site.pages.home.statement} />
      <CertificationBar />
      <StatsCards content={site.pages.home.stats} />
      <BeforeAfter />
      <Stages content={site.pages.home.stages} />
      <ServicesBento content={servicesBento} />
      <LogoMarquee content={site.pages.home.logoMarquee} />
      <CasesGrid content={casesSection} items={cases} />
      <Testimonials content={testimonials} />
      <Faq content={faq} />
      <DigestSignup />
      <CtaBanner content={site.pages.home.ctaBanner} />
    </main>
  );
}
