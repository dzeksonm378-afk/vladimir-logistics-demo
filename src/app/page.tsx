import { BenefitsSection } from "@/components/sections/benefits-section";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesGrid } from "@/components/sections/services-grid";
import { StatsSection } from "@/components/sections/stats-section";
import { WorkflowSection } from "@/components/sections/workflow-section";
import { siteContent } from "@/data/siteContent";

const page = siteContent.pages.home;

export default function HomePage() {
  return (
    <>
      <HeroSection
        description={page.hero.description}
        eyebrow={page.hero.eyebrow}
        highlights={page.hero.highlights}
        primaryCta={page.hero.primaryCta}
        secondaryCta={page.hero.secondaryCta}
        title={page.hero.title}
        visualVariant="route"
      />
      <ServicesGrid
        description="Ключевые направления помогают быстро выбрать формат перевозки под маршрут, груз и регулярность поставок."
        services={siteContent.services}
        title="Основные услуги"
      />
      <BenefitsSection
        benefits={siteContent.benefits}
        description="Преимущества помогают держать перевозку понятной: от первичного расчёта до передачи документов."
        title="Почему бизнесу удобно работать через понятный процесс"
      />
      <WorkflowSection
        description="Сценарий строится вокруг простой последовательности: заявка, расчёт, перевозка и документы."
        steps={siteContent.workflowSteps}
        title="Схема работы"
      />
      <StatsSection
        description="Ключевые показатели помогают быстро оценить масштаб, скорость реакции и структуру процесса."
        stats={siteContent.trustStats}
        title="Доверие в цифрах"
      />
      <CtaSection {...siteContent.ctaBlocks.calculation} />
    </>
  );
}
