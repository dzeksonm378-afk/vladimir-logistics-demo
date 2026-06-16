import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type BenefitItem = {
  title: string;
  description: string;
};

type BenefitsSectionProps = {
  title: string;
  description: string;
  benefits: readonly BenefitItem[];
  variant?: "default" | "muted";
};

export function BenefitsSection({ title, description, benefits, variant = "muted" }: BenefitsSectionProps) {
  return (
    <Section variant={variant}>
      <Container>
        <div className="max-w-3xl">
          <p className="section-kicker">Преимущества</p>
          <h2 className="text-balanced mt-4 text-2xl font-black sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{description}</p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 lg:gap-5">
          {benefits.map((benefit) => (
            <article className="premium-card min-w-0 p-5 sm:p-6" key={benefit.title}>
              <span className="mb-4 block h-1 w-12 rounded-full bg-[var(--color-accent)] sm:mb-5" />
              <h3 className="text-lg font-black leading-tight sm:text-xl">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-metal-gray)]">{benefit.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
