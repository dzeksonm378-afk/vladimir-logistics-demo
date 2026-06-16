import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type CargoType = {
  title: string;
  description: string;
};

type CargoTypesSectionProps = {
  title: string;
  description: string;
  cargoTypes: readonly CargoType[];
  variant?: "default" | "muted";
};

export function CargoTypesSection({ title, description, cargoTypes, variant = "muted" }: CargoTypesSectionProps) {
  return (
    <Section variant={variant}>
      <Container>
        <div className="max-w-3xl">
          <p className="section-kicker">Типы грузов</p>
          <h2 className="text-balanced mt-4 text-2xl font-black sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{description}</p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {cargoTypes.map((cargo) => (
            <article className="premium-card min-w-0 p-5 sm:p-6" key={cargo.title}>
              <h3 className="text-lg font-black leading-tight">{cargo.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-metal-gray)]">{cargo.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
