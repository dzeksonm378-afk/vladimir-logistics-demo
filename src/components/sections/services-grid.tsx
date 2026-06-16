import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type ServiceItem = {
  title: string;
  description: string;
  fit: string;
  includes: readonly string[];
};

type ServicesGridProps = {
  title: string;
  description: string;
  services: readonly ServiceItem[];
  variant?: "default" | "muted";
};

export function ServicesGrid({ title, description, services, variant = "default" }: ServicesGridProps) {
  return (
    <Section variant={variant}>
      <Container>
        <div className="max-w-3xl">
          <p className="section-kicker">Услуги</p>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{description}</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article className="premium-card group p-6 transition-transform hover:-translate-y-1" key={service.title}>
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-black">{service.title}</h3>
                <span className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-black text-[var(--color-deep-steel)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-[var(--color-metal-gray)]">{service.description}</p>
              <p className="mt-5 rounded-md bg-[var(--color-surface)] p-3 text-sm font-semibold leading-6 text-[var(--color-deep-steel)]">
                {service.fit}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[var(--color-metal-gray)]">
                {service.includes.map((item) => (
                  <li className="flex gap-2" key={item}>
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
