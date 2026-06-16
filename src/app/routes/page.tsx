import { CargoTypesSection } from "@/components/sections/cargo-types-section";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { RoutesSection } from "@/components/sections/routes-section";
import { siteContent } from "@/data/siteContent";

const page = siteContent.pages.routes;

export default function RoutesPage() {
  return (
    <>
      <HeroSection
        description={page.hero.description}
        eyebrow={page.hero.eyebrow}
        primaryCta={page.hero.primaryCta}
        title={page.hero.title}
        visualVariant="network"
      />
      <RoutesSection
        description="Популярные направления помогают быстро подобрать формат перевозки и оценить маршрут."
        directions={siteContent.directionTypes}
        routes={siteContent.popularRoutes}
        title="Популярные направления и типы маршрутов"
      />
      <CargoTypesSection
        cargoTypes={siteContent.cargoTypes}
        description="Категории грузов помогают заранее обозначить требования к упаковке, маршруту и документам."
        title="Типы грузов"
      />
      <CtaSection {...siteContent.ctaBlocks.route} />
    </>
  );
}
