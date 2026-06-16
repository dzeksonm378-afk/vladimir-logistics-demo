import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  title: string;
  description: string;
  items: readonly FaqItem[];
};

export function FaqSection({ title, description, items }: FaqSectionProps) {
  return (
    <Section>
      <Container>
        <div className="max-w-3xl">
          <p className="section-kicker">FAQ</p>
          <h2 className="text-balanced mt-4 text-2xl font-black sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-[var(--color-metal-gray)]">{description}</p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10">
          {items.map((item) => (
            <article className="premium-card min-w-0 p-5 sm:p-6" key={item.question}>
              <h3 className="text-lg font-black leading-tight">{item.question}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--color-metal-gray)]">{item.answer}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
