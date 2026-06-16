import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type RouteItem = {
  from: string;
  to: string;
  description: string;
};

type DirectionItem = {
  title: string;
  description: string;
};

type RoutesSectionProps = {
  title: string;
  description: string;
  routes: readonly RouteItem[];
  directions: readonly DirectionItem[];
};

export function RoutesSection({ title, description, routes, directions }: RoutesSectionProps) {
  return (
    <Section>
      <Container>
        <div className="max-w-3xl">
          <p className="section-kicker">Маршруты</p>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{description}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div className="grid items-stretch gap-5 sm:grid-cols-2">
            {routes.map((route) => (
              <article className="premium-card flex h-full flex-col p-6" key={`${route.from}-${route.to}`}>
                <p className="text-sm font-bold text-[var(--color-metal-gray)]">Маршрут</p>
                <div className="mt-4 rounded-md bg-[var(--color-surface)] px-4 py-3">
                  <div className="relative h-8">
                    <span className="absolute left-3 right-3 top-1/2 h-px -translate-y-1/2 bg-[var(--color-border-strong)]" />
                    <span className="absolute left-3 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)]" />
                    <span className="absolute right-3 top-1/2 h-3 w-3 translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-deep-steel)]" />
                  </div>
                </div>
                <h3 className="mt-4 text-xl font-black">
                  {route.from} - {route.to}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--color-metal-gray)]">{route.description}</p>
              </article>
            ))}
          </div>

          <div className="premium-card-muted h-full p-6">
            <h3 className="text-2xl font-black">Схема направлений</h3>
            <div className="mt-8 space-y-4">
              {directions.map((direction, index) => (
                <div className="relative rounded-md bg-white p-5 shadow-[0_8px_24px_rgb(21_26_31_/_0.05)]" key={direction.title}>
                  {index < directions.length - 1 ? (
                    <span className="absolute -bottom-4 left-9 h-4 w-px bg-[var(--color-border-strong)]" />
                  ) : null}
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[var(--color-accent)] text-sm font-black text-[var(--color-graphite)]">
                      {index + 1}
                    </span>
                    <h4 className="font-black">{direction.title}</h4>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[var(--color-metal-gray)]">{direction.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
