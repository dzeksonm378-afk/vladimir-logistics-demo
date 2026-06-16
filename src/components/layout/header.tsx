import Link from "next/link";

import { siteContent } from "@/data/siteContent";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-white/92 backdrop-blur">
      <Container className="flex min-h-20 flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Link className="group inline-flex items-center gap-3 text-base font-bold text-[var(--color-graphite)]" href="/">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[var(--color-graphite)] text-sm font-black text-[var(--color-accent)] transition-colors group-hover:bg-[var(--color-deep-steel)]">
            LG
          </span>
          <span>
            <span className="block leading-none">{siteContent.brand.name}</span>
            <span className="mt-1 block text-xs font-semibold text-[var(--color-metal-gray)]">B2B логистика</span>
          </span>
        </Link>

        <nav
          aria-label="Основная навигация"
          className="flex flex-wrap items-center gap-x-2 gap-y-2 rounded-md bg-[var(--color-surface)] p-1"
        >
          {siteContent.navLinks.map((link) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-semibold text-[var(--color-metal-gray)] transition-colors hover:bg-white hover:text-[var(--color-graphite)]"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="lg:shrink-0">
          <ButtonLink href="/contacts">{siteContent.cta.primary}</ButtonLink>
        </div>
      </Container>
    </header>
  );
}
