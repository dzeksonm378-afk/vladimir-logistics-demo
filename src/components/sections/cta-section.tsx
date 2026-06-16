import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type CtaSectionProps = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaSection({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CtaSectionProps) {
  const hasSecondaryCta = Boolean(secondaryLabel?.trim() && secondaryHref?.trim());

  return (
    <Section variant="muted">
      <Container>
        <div className="premium-card-muted relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="absolute right-0 top-0 h-full w-2 bg-[var(--color-accent)]" />
          <div className="max-w-3xl">
            <p className="section-kicker">Следующий шаг</p>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{description}</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
            {hasSecondaryCta && secondaryLabel && secondaryHref ? (
              <ButtonLink href={secondaryHref} variant="secondary">
                {secondaryLabel}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}
