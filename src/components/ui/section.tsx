import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  variant?: "default" | "muted" | "dark";
};

const variantClassName = {
  default: "bg-white text-[var(--color-graphite)]",
  muted: "bg-[var(--color-surface)] text-[var(--color-graphite)]",
  dark: "bg-[var(--color-graphite)] text-white",
};

export function Section({ children, className = "", variant = "default" }: SectionProps) {
  return (
    <section className={`py-16 sm:py-20 lg:py-24 ${variantClassName[variant]} ${className}`}>
      {children}
    </section>
  );
}
