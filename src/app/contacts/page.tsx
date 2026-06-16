import { ContactMethodsSection } from "@/components/sections/contact-methods-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FormSummarySection } from "@/components/sections/form-summary-section";
import { HeroSection } from "@/components/sections/hero-section";
import { siteContent } from "@/data/siteContent";

const page = siteContent.pages.contacts;

export default function ContactsPage() {
  return (
    <>
      <HeroSection
        description={page.hero.description}
        eyebrow={page.hero.eyebrow}
        primaryCta={page.hero.primaryCta}
        title={page.hero.title}
        visualVariant="request"
      />
      <ContactMethodsSection
        description="Выберите удобный способ связи, чтобы обсудить маршрут, параметры груза и сроки."
        methods={siteContent.contactMethods}
        note={siteContent.contacts.note}
        title="Каналы связи"
      />
      <FormSummarySection {...siteContent.requestFormSpec} />
      <CtaSection {...siteContent.ctaBlocks.calculation} />
    </>
  );
}
