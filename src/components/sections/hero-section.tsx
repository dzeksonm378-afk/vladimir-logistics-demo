import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type Cta = {
  label: string;
  href: string;
};

type HeroVisualVariant = "route" | "network" | "process" | "services" | "request";

type HeroSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  highlights?: readonly string[];
  visualVariant?: HeroVisualVariant;
};

export function HeroSection({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  highlights = [],
  visualVariant = "route",
}: HeroSectionProps) {
  const hasSecondaryCta = Boolean(secondaryCta?.label.trim() && secondaryCta.href.trim());
  const isHomeHero = highlights.length > 0;

  return (
    <Section className="relative overflow-hidden" variant="dark">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(255_255_255_/_0.08),transparent_38%,rgb(245_165_36_/_0.08))]" />
      <Container>
        <div
          className={`relative grid gap-7 lg:items-center ${
            isHomeHero ? "lg:grid-cols-[1.08fr_0.92fr]" : "lg:grid-cols-[1.15fr_0.85fr]"
          }`}
        >
          <div>
            <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-bold text-[var(--color-accent)]">
              {eyebrow}
            </p>
            <h1
              className={`text-balanced mt-4 max-w-4xl font-black leading-[1.07] sm:mt-5 sm:leading-[1.05] ${
                isHomeHero ? "text-[clamp(2.25rem,10vw,5.5rem)]" : "text-[clamp(2rem,8.8vw,4.25rem)]"
              }`}
            >
              {title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">{description}</p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
              {hasSecondaryCta && secondaryCta ? (
                <ButtonLink href={secondaryCta.href} variant="secondary">
                  {secondaryCta.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>

          <HeroVisualPanel compact={!isHomeHero} variant={visualVariant} />
        </div>

        {highlights.length > 0 ? (
          <div className="relative mt-9 grid gap-3 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((highlight) => (
              <div className="rounded-md border border-white/15 bg-white/10 p-4 text-sm font-semibold text-white/80" key={highlight}>
                {highlight}
              </div>
            ))}
          </div>
        ) : null}
      </Container>
    </Section>
  );
}

function HeroVisualPanel({ compact, variant }: { compact: boolean; variant: HeroVisualVariant }) {
  return (
    <div
      aria-hidden="true"
      className={`premium-card-muted min-w-0 overflow-hidden border-white/10 bg-white/10 text-white shadow-[0_24px_80px_rgb(0_0_0_/_0.22)] backdrop-blur ${
        compact ? "p-4" : "p-4 sm:p-5"
      }`}
    >
      {variant === "route" ? <RoutePanel /> : null}
      {variant === "network" ? <NetworkPanel /> : null}
      {variant === "process" ? <ProcessPanel /> : null}
      {variant === "services" ? <ServicesPanel /> : null}
      {variant === "request" ? <RequestPanel /> : null}
    </div>
  );
}

function RoutePanel() {
  return (
    <div className="rounded-md border border-white/10 bg-[var(--color-graphite-soft)] p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase text-white/45">Маршрут в работе</p>
          <h2 className="mt-2 text-xl font-black leading-tight sm:text-2xl">Москва - Санкт-Петербург</h2>
        </div>
        <span className="w-fit rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs font-black text-[var(--color-graphite)]">
          в пути
        </span>
      </div>

      <div className="mt-6 sm:mt-8">
        <div className="flex items-center justify-between text-xs font-bold uppercase text-white/45">
          <span>Пункт А</span>
          <span>Пункт Б</span>
        </div>
        <div className="route-track mt-4 h-12">
          <div className="absolute left-5 right-5 top-1/2 h-px -translate-y-1/2 bg-white/15" />
          <div className="route-marker" />
          <span className="absolute left-5 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[var(--color-accent)] bg-[var(--color-graphite-soft)]" />
          <span className="absolute right-5 top-1/2 h-4 w-4 translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white/45 bg-[var(--color-graphite-soft)]" />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:mt-6">
        {["Заявка", "Расчёт", "Перевозка", "Документы"].map((item, index) => (
          <div className="flex items-center gap-3" key={item}>
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/10 text-sm font-black text-[var(--color-accent)]">
              {index + 1}
            </span>
            <div className="h-px flex-1 bg-white/15" />
            <span className="w-24 text-sm font-semibold text-white/80 sm:w-28">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function NetworkPanel() {
  return (
    <div className="rounded-md border border-white/10 bg-[var(--color-graphite-soft)] p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase text-white/45">Популярное направление</p>
          <h2 className="mt-2 text-xl font-black sm:text-2xl">Москва - Казань</h2>
        </div>
        <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-black text-white/70">регион</span>
      </div>

      <div className="route-track mt-7 h-16 sm:mt-8">
        <div className="absolute left-5 right-5 top-1/2 h-px -translate-y-1/2 bg-white/15" />
        <div className="network-marker" />
        <div className="absolute left-5 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3">
          <span className="h-4 w-4 rounded-full border-4 border-[var(--color-accent)] bg-[var(--color-graphite-soft)]" />
          <span className="translate-x-4 text-xs font-bold text-white/60">Москва</span>
        </div>
        <div className="absolute right-5 top-1/2 flex translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3">
          <span className="h-4 w-4 rounded-full border-4 border-white/45 bg-[var(--color-graphite-soft)]" />
          <span className="-translate-x-4 text-xs font-bold text-white/60">Казань</span>
        </div>
      </div>

      <div className="mt-3 rounded-md border border-white/10 bg-white/5 p-3">
        <p className="text-xs font-bold uppercase text-white/45">Статус маршрута</p>
        <p className="mt-1 text-sm font-bold text-white/80">Согласование сроков и транспорта</p>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 sm:mt-7 sm:gap-3">
        {["Забор", "Линия", "Доставка"].map((item) => (
          <div className="rounded-md border border-white/10 bg-white/5 px-2 py-3 text-center text-xs font-bold text-white/70" key={item}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProcessPanel() {
  return (
    <div className="rounded-md border border-white/10 bg-[var(--color-graphite-soft)] p-4 sm:p-5">
      <p className="text-xs font-bold uppercase text-white/45">Контроль процесса</p>
      <h2 className="mt-2 text-xl font-black leading-tight sm:text-2xl">Перевозка под контролем</h2>

      <div className="mt-5 grid gap-3 sm:mt-7">
        {["Заявка принята", "Маршрут согласован", "Груз в пути", "Документы закрыты"].map((item, index) => (
          <div className="status-pulse rounded-md border border-white/10 bg-white/5 p-3 sm:p-4" key={item}>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--color-accent)] text-xs font-black text-[var(--color-graphite)]">
                {index + 1}
              </span>
              <span className="text-sm font-bold text-white/80">{item}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServicesPanel() {
  return (
    <div className="rounded-md border border-white/10 bg-[var(--color-graphite-soft)] p-4 sm:p-5">
      <p className="text-xs font-bold uppercase text-white/45">Подбор услуги</p>
      <h2 className="mt-2 text-xl font-black leading-tight sm:text-2xl">Формат перевозки</h2>

      <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-2">
        {["Сборный груз", "Выделенный транспорт", "Документы", "Контроль"].map((item) => (
          <div className="status-pulse rounded-md border border-white/10 bg-white/5 p-3 sm:p-4" key={item}>
            <span className="mb-3 block h-1.5 w-10 rounded-full bg-[var(--color-accent)]" />
            <p className="text-sm font-bold text-white/80">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function RequestPanel() {
  return (
    <div className="rounded-md border border-white/10 bg-[var(--color-graphite-soft)] p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase text-white/45">Расчёт перевозки</p>
          <h2 className="mt-2 text-xl font-black leading-tight sm:text-2xl">Данные собраны</h2>
        </div>
        <span className="status-pulse w-fit rounded-full border border-white/10 bg-[var(--color-accent)] px-3 py-1 text-xs font-black text-[var(--color-graphite)]">
          готово
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:mt-7">
        {["Откуда", "Куда", "Тип груза", "Контакт"].map((item, index) => (
          <div className="rounded-md border border-white/10 bg-white/5 p-3 sm:p-4" key={item}>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-bold text-white/80">{item}</p>
              <span className="text-xs font-black text-[var(--color-accent)]">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="progress-fill h-full rounded-full bg-[var(--color-accent)]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
