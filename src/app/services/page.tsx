import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesGrid } from "@/components/sections/services-grid";
import { siteContent } from "@/data/siteContent";

const page = siteContent.pages.services;

export default function ServicesPage() {
  return (
    <>
      <HeroSection
        description={page.hero.description}
        eyebrow={page.hero.eyebrow}
        primaryCta={page.hero.primaryCta}
        title={page.hero.title}
        visualVariant="services"
      />
      <ServicesGrid
        description="Каждая карточка показывает, кому подходит услуга и что может входить в работу."
        services={siteContent.services}
        title="Карточки услуг"
      />
      <CtaSection {...siteContent.ctaBlocks.calculation} />
    </>
  );
}
