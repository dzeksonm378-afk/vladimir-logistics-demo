import Link from "next/link";

import { siteContent } from "@/data/siteContent";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-white/92 backdrop-blur">
      <Container className="flex min-h-16 flex-col gap-3 py-3 lg:min-h-20 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-4">
        <div className="flex w-full items-center justify-between gap-3 lg:w-auto">
          <Link className="group inline-flex min-w-0 items-center gap-3 text-base font-bold text-[var(--color-graphite)]" href="/">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--color-graphite)] text-sm font-black text-[var(--color-accent)] transition-colors group-hover:bg-[var(--color-deep-steel)]">
              LG
            </span>
            <span className="min-w-0">
              <span className="block leading-none">{siteContent.brand.name}</span>
              <span className="mt-1 block text-xs font-semibold text-[var(--color-metal-gray)]">B2B логистика</span>
            </span>
          </Link>

          <div className="shrink-0 lg:hidden">
            <ButtonLink className="min-h-10 w-auto px-4 py-2 text-xs sm:text-sm" href="/contacts">
              <span className="sm:hidden">Расчёт</span>
              <span className="hidden sm:inline">{siteContent.cta.primary}</span>
            </ButtonLink>
          </div>
        </div>

        <nav
          aria-label="Основная навигация"
          className="grid w-full grid-cols-2 gap-1 rounded-md bg-[var(--color-surface)] p-1 sm:flex sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-2 lg:w-auto"
        >
          {siteContent.navLinks.map((link) => (
            <Link
              className="rounded-md px-3 py-2 text-center text-sm font-semibold text-[var(--color-metal-gray)] transition-colors hover:bg-white hover:text-[var(--color-graphite)] sm:text-left"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block lg:shrink-0">
          <ButtonLink href="/contacts">{siteContent.cta.primary}</ButtonLink>
        </div>
      </Container>
    </header>
  );
}
