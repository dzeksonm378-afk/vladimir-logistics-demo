import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  children: ReactNode;
  href: string;
  className?: string;
  variant?: "primary" | "secondary";
};

const variantClassName = {
  primary:
    "bg-[var(--color-accent)] text-[var(--color-graphite)] shadow-[0_12px_28px_rgb(245_165_36_/_0.22)] hover:bg-[var(--color-accent-dark)]",
  secondary:
    "border border-[var(--color-border)] bg-white text-[#151a1f] hover:border-[var(--color-metal-gray)] hover:bg-[var(--color-surface)]",
};

export function ButtonLink({ children, href, className = "", variant = "primary" }: ButtonLinkProps) {
  return (
    <Link
      className={`inline-flex min-h-11 w-full max-w-full items-center justify-center rounded-md px-5 py-3 text-center text-sm font-bold leading-5 transition-colors sm:w-auto ${variantClassName[variant]} ${className}`}
      href={href}
    >
      {children}
    </Link>
  );
}
