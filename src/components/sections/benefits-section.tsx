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
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{description}</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {benefits.map((benefit) => (
            <article className="premium-card p-6" key={benefit.title}>
              <span className="mb-5 block h-1 w-12 rounded-full bg-[var(--color-accent)]" />
              <h3 className="text-xl font-black">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-metal-gray)]">{benefit.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
