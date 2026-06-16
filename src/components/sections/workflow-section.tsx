import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type WorkflowStep = {
  step: string;
  title: string;
  description: string;
};

type WorkflowSectionProps = {
  title: string;
  description: string;
  steps: readonly WorkflowStep[];
  variant?: "default" | "muted";
};

export function WorkflowSection({ title, description, steps, variant = "default" }: WorkflowSectionProps) {
  return (
    <Section variant={variant}>
      <Container>
        <div className="max-w-3xl">
          <p className="section-kicker">Процесс</p>
          <h2 className="text-balanced mt-4 text-2xl font-black sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{description}</p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map((item) => (
            <article className="premium-card relative min-w-0 overflow-hidden p-5 sm:p-6" key={item.step}>
              <p className="text-3xl font-black text-[var(--color-accent-soft)] sm:text-4xl">{item.step}</p>
              <h3 className="mt-3 text-lg font-black sm:text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-metal-gray)]">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
