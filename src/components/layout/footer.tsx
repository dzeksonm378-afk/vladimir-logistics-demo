import Link from "next/link";

import { siteContent } from "@/data/siteContent";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[var(--color-graphite)] text-white">
      <Container className="grid gap-8 py-10 md:grid-cols-[1.15fr_0.8fr_1fr] md:gap-10 md:py-12">
        <div>
          <div className="inline-flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/10 text-sm font-black text-[var(--color-accent)]">
              LG
            </span>
            <p className="text-base font-bold">{siteContent.brand.fullName}</p>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
            Логистика для бизнеса: маршруты, расчёт перевозки, контроль груза и документы.
          </p>
        </div>

        <nav aria-label="Навигация в футере" className="flex flex-col gap-2">
          <p className="mb-2 text-xs font-bold uppercase text-white/45">Разделы</p>
          {siteContent.navLinks.map((link) => (
            <Link className="text-sm font-semibold text-white/75 transition-colors hover:text-white" href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="text-sm leading-6 text-white/70">
          <p className="mb-2 text-xs font-bold uppercase text-white/45">Контакты</p>
          <div className="space-y-1 font-semibold text-white/80">
            <p>{siteContent.contacts.phone}</p>
            <p>{siteContent.contacts.messenger}</p>
            <p>{siteContent.contacts.email}</p>
            <p>{siteContent.contacts.city}</p>
          </div>
          <p className="mt-5 rounded-md border border-white/10 bg-white/5 p-3 text-xs leading-5 text-white/55">
            {siteContent.contacts.note}
          </p>
        </div>
      </Container>
    </footer>
  );
}
