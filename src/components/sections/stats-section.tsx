import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type StatItem = {
  value: string;
  label: string;
  description: string;
};

type StatsSectionProps = {
  title: string;
  description: string;
  stats: readonly StatItem[];
};

export function StatsSection({ title, description, stats }: StatsSectionProps) {
  return (
    <Section variant="dark">
      <Container>
        <div className="max-w-3xl">
          <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-bold text-[var(--color-accent)]">
            Показатели
          </p>
          <h2 className="text-balanced mt-4 text-2xl font-black sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-white/70">{description}</p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {stats.map((stat) => (
            <article className="min-w-0 rounded-md border border-white/15 bg-white/10 p-5 shadow-[0_18px_50px_rgb(0_0_0_/_0.16)] sm:p-6" key={stat.label}>
              <p className="text-3xl font-black text-[var(--color-accent)] sm:text-4xl">{stat.value}</p>
              <h3 className="mt-3 text-base font-black">{stat.label}</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">{stat.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
