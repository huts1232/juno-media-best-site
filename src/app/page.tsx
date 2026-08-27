import { IntroOverlay } from "@/components/layout/IntroOverlay";
import { AgentConfigurator } from "@/components/sections/AgentConfigurator";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { CasesGrid } from "@/components/sections/CasesGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BuildLogSignup } from "@/components/sections/BuildLogSignup";
import { ExpandingShowreel } from "@/components/sections/ExpandingShowreel";
import { FactoryStatus } from "@/components/sections/FactoryStatus";
import { LiveCounters } from "@/components/sections/LiveCounters";
import { MissionHero } from "@/components/sections/MissionHero";
import { NotDoing } from "@/components/sections/NotDoing";
import { ProblemStatement } from "@/components/sections/ProblemStatement";
import { ProductTrio } from "@/components/sections/ProductTrio";
import { Reckoning } from "@/components/sections/Reckoning";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { UseCasePreview } from "@/components/sections/UseCasePreview";
import { cases, casesSection } from "@/content/cases";
import { site } from "@/content/site";

/**
 * De homepage verkoopt een missie met bewijs, niet een dienstenlijst. De
 * volgorde is daarom vast: missie, probleem, rekensom, bewijs, product,
 * configurator met direct daarna de calculator, eigen productie.
 *
 * Van de pagina af sinds de herpositionering: ScrollStatement, StatsCards,
 * Stages, ServicesBento, LogoMarquee, Testimonials, Awards, News en Faq. De
 * componenten blijven bestaan; hun inhoud kwam uit geen enkele bron.
 * CertificationBar staat nu als regel in de footer.
 */
export default function Home() {
  return (
    <main>
      <IntroOverlay />
      <MissionHero content={site.pages.home.hero} />
      <ProblemStatement />
      <Reckoning />
      <LiveCounters />
      <ExpandingShowreel content={site.pages.home.showreel} />
      <ProductTrio />
      <BeforeAfter />
      <AgentConfigurator />
      <RoiCalculator />
      <FactoryStatus />
      <NotDoing />
      <UseCasePreview />
      <CasesGrid content={casesSection} items={cases} />
      <BuildLogSignup />
      <CtaBanner content={site.pages.home.ctaBanner} />
    </main>
  );
}
