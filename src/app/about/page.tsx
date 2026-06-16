import { BenefitsSection } from "@/components/sections/benefits-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { WorkflowSection } from "@/components/sections/workflow-section";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { siteContent } from "@/data/siteContent";

const page = siteContent.pages.about;

export default function AboutPage() {
  return (
    <>
      <HeroSection
        description={page.hero.description}
        eyebrow={page.hero.eyebrow}
        primaryCta={page.hero.primaryCta}
        title={page.hero.title}
        visualVariant="process"
      />

      <Section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="section-kicker">Подход компании</p>
              <h2 className="mt-4 text-3xl font-black sm:text-4xl">{page.story.title}</h2>
              <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{page.story.description}</p>
            </div>

            <div className="premium-card-muted p-6">
              <h3 className="text-2xl font-black">Контроль груза</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {siteContent.controlPoints.map((point) => (
                  <li className="rounded-md border border-[var(--color-border)] bg-white p-4 text-sm font-semibold text-[var(--color-metal-gray)]" key={point}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <BenefitsSection
        benefits={siteContent.companyPrinciples}
        description="Принципы помогают держать перевозку управляемой: от расчёта до документов."
        title="Принципы работы"
      />

      <Section>
        <Container>
          <div className="premium-card p-6 sm:p-8">
            <p className="section-kicker">Документы</p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">{siteContent.documentsSupport.title}</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--color-metal-gray)]">
              {siteContent.documentsSupport.description}
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {siteContent.documentsSupport.items.map((item) => (
                <div className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm font-semibold" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <WorkflowSection
        description="Этапы сотрудничества показывают, как заявка проходит путь от первичного расчёта до документов."
        steps={siteContent.workflowSteps}
        title="Этапы сотрудничества"
        variant="muted"
      />
      <FaqSection
        description="Ответы помогают быстро понять процесс расчёта, доставки и передачи документов."
        items={siteContent.faq}
        title="FAQ"
      />
      <CtaSection {...siteContent.ctaBlocks.about} />
    </>
  );
}
