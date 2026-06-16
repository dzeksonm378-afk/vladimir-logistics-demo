import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type FormFieldSpec = {
  label: string;
  helper: string;
};

type FormSummarySectionProps = {
  title: string;
  description: string;
  supportNote: string;
  privacyNote: string;
  fields: readonly FormFieldSpec[];
};

export function FormSummarySection({
  title,
  description,
  supportNote,
  privacyNote,
  fields,
}: FormSummarySectionProps) {
  return (
    <Section variant="muted">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="section-kicker">Заявка на расчёт</p>
            <h2 className="text-balanced mt-4 text-2xl font-black sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{description}</p>
            <p className="mt-5 rounded-md border border-[var(--color-border)] bg-white p-4 text-sm font-semibold leading-6 text-[var(--color-deep-steel)] shadow-[0_8px_24px_rgb(21_26_31_/_0.05)]">
              {supportNote}
            </p>
          </div>

          <div className="premium-card min-w-0 bg-white p-5 sm:p-6">
            <div className="mb-5 flex flex-col items-start gap-3 border-b border-[var(--color-border)] pb-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div>
                <p className="text-sm font-bold text-[var(--color-metal-gray)]">Данные для расчёта</p>
                <p className="mt-1 text-lg font-black sm:text-xl">Заявка на расчёт</p>
              </div>
              <span className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-black text-[var(--color-deep-steel)]">
                подготовка
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {fields.map((field) => (
                <div className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-4" key={field.label}>
                  <p className="text-sm font-bold">{field.label}</p>
                  <p className="mt-2 text-xs leading-5 text-[var(--color-metal-gray)]">{field.helper}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 rounded-md bg-[var(--color-accent-soft)] p-3 text-xs font-semibold leading-5 text-[var(--color-deep-steel)]">
              {privacyNote}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
