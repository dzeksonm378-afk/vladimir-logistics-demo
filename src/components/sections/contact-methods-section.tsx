import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type ContactMethod = {
  title: string;
  value: string;
  description: string;
};

type ContactMethodsSectionProps = {
  title: string;
  description: string;
  methods: readonly ContactMethod[];
  note: string;
};

export function ContactMethodsSection({ title, description, methods, note }: ContactMethodsSectionProps) {
  return (
    <Section>
      <Container>
        <div className="max-w-3xl">
          <p className="section-kicker">Связь</p>
          <h2 className="text-balanced mt-4 text-2xl font-black sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{description}</p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:gap-5">
          {methods.map((method) => (
            <article className="premium-card min-w-0 p-5 sm:p-6" key={method.title}>
              <p className="text-sm font-semibold text-[var(--color-metal-gray)]">{method.title}</p>
              <h3 className="mt-3 break-words text-xl font-black leading-tight sm:text-2xl">{method.value}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-metal-gray)]">{method.description}</p>
            </article>
          ))}
        </div>

        <p className="mt-5 rounded-md border border-[var(--color-border)] bg-[var(--color-accent-soft)] p-4 text-sm font-semibold leading-6 text-[var(--color-deep-steel)] sm:mt-6">
          {note}
        </p>
      </Container>
    </Section>
  );
}
