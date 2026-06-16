# Vector Logistics Demo

Stage 3.5 mobile responsive polish for a future five-page logistics company demo website.

The current public-facing brand shown in the UI is **Logistics**. Earlier Stage 0 planning used **Vector Logistics / Вектор Логистик** as a temporary placeholder brand; all brand, contacts, routes, metrics, copy, and legal references still need approved client data before real launch.

## Current Status

The project is currently in **Stage 3.5 - Mobile Responsive Final Polish**.

At this stage, the repository contains a minimal Next.js App Router project with TypeScript, Tailwind CSS, ESLint, five visually polished routes, reusable premium section components, and centralized commercial placeholder content. It intentionally does not contain a real request form, backend, auth, API routes, database, deployment setup, or real integrations.

## Future Stack

Current stack:

- Next.js App Router;
- TypeScript;
- Tailwind CSS;
- ESLint;
- Vercel deployment target;
- no complex backend at first;
- future form integration through secure server-side environment variables.

## Planned Pages

1. Главная
2. Услуги
3. Направления / География
4. О компании / Как работаем
5. Контакты / Заявка на расчёт

## Routes

- `/` - Главная
- `/services` - Услуги
- `/routes` - Направления / География
- `/about` - О компании / Как работаем
- `/contacts` - Контакты / Заявка на расчёт

## Implemented Stage 2 Sections

- `/` - hero, services, benefits, workflow, trust stats, calculation CTA.
- `/services` - intro, service cards, fit/use cases, included items, calculation CTA.
- `/routes` - intro, popular routes, direction types, CSS route scheme, cargo types, route CTA.
- `/about` - intro, placeholder story, principles, cargo control, documents/support, workflow, FAQ, CTA.
- `/contacts` - intro, demo contact methods, static future form specification, privacy placeholder, CTA.

## Stage 3 Visual Polish

- Premium graphite/white/metallic base with amber accent.
- Sticky B2B header with visual text logo and compact navigation.
- Strong hero with CSS-only logistics control panel.
- Unified card system with restrained borders, shadows, spacing, and hover states.
- CSS-only route visualization without map API or external imagery.
- Contact page form preview styled as a premium mockup without real submit behavior.
- Improved responsive spacing, focus-visible states, and text wrapping.

## Stage 3.1 Public UI Micro-Polish

- Public UI brand changed to `Logistics`.
- Visitor-facing `demo`, `placeholder`, prototype, and technical stage wording was removed from the site interface.
- Contacts and footer now read as a neutral B2B logistics page while documentation still marks content as temporary.

## Stage 3.3 Living Logistics Panels

- Added subtle CSS-only animation to hero visual panels.
- `/` uses an animated route marker and process timeline.
- `/routes` uses a multi-point route panel with a moving cargo marker.
- `/about` uses an animated process/status panel.
- `/services` uses a calm service-selection status panel.
- `/contacts` uses a request-preparation panel with animated progress bars.
- Animations respect `prefers-reduced-motion` and require no JavaScript, client state, or new dependencies.

## Stage 3.4 Final Client-Ready Cleanup

- Fixed the homepage secondary CTA so it has visible text and cannot render as an empty button.
- Tightened inner page hero typography and spacing while keeping the homepage hero more expressive.
- Simplified hero route panels so route dots, labels, lines, and moving markers stay inside the card.
- Reworked the `/routes` routes/scheme section so columns align cleanly on desktop and stack neatly on mobile.
- Removed technical public UI wording from source-rendered pages while keeping documentation honest about temporary content.
- Added no backend, API routes, integrations, form submit, external assets, or dependencies.

## Stage 3.5 Mobile Responsive Polish

- Tightened mobile section padding, headings, cards, CTA stacks, and vertical rhythm.
- Reworked the header into a CSS-only mobile layout with logo, compact CTA, and a wrapped navigation grid.
- Reduced hero heading sizes on small screens and kept hero visual panels below text with safer sizing.
- Improved `/routes` mobile cards and scheme spacing so route visuals stay inside their cards.
- Improved `/contacts` mobile cards and request summary spacing.
- Added overflow prevention for the page and kept `prefers-reduced-motion` behavior intact.
- Added no backend, API routes, integrations, external assets, client state, or dependencies.

## Development Commands

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Run lint:

```bash
npm run lint
```

Build for production:

```bash
npm run build
```

## How To Work By Stages

- Follow `TASKS.md`.
- Complete only the current approved stage.
- Keep changes minimal and traceable.
- Update documentation when decisions change.
- Run available checks before finishing each stage.
- Do a security pass before reporting completion.

## Security Note

Do not add secrets, real tokens, API keys, webhook URLs, private credentials, or real personal data to this repository.

Future form, Telegram, email, CRM, or API integrations must be designed server-side and configured through environment variables. User input must be validated and handled safely. Personal data from forms must not be logged or stored without a reviewed need.

## Placeholder Note

The current brand, contacts, email, address, route examples, metrics, copy, service details, FAQ, form field specification, and legal references are placeholders for development. Stage 3.1 removed demo wording only from the public UI; these values must still be replaced with verified client-approved information before real launch.

## Stage 0 Files

- `AGENTS.md` - project rules for future Codex work.
- `PROJECT_BRIEF.md` - project goal, audience, business task, and success criteria.
- `CONTENT_MAP.md` - five-page content structure and CTA map.
- `DESIGN_SYSTEM.md` - premium B2B logistics visual direction.
- `TASKS.md` - staged roadmap from foundation to Vercel prep.
- `skills/` - small project-local guidance skills.

## Stage 1 Files

- `package.json` - scripts and minimal Next.js/Tailwind/ESLint dependencies.
- `next.config.ts` - minimal Next.js config.
- `tsconfig.json` - strict TypeScript config with `@/*` path alias.
- `eslint.config.mjs` - ESLint config for Next.js and TypeScript.
- `postcss.config.mjs` - Tailwind CSS PostCSS config.
- `src/app/` - App Router layout, global styles, and five base routes.
- `src/components/` - minimal shared layout and UI primitives.
- `src/data/siteContent.ts` - centralized demo-only brand, nav, contact, CTA, and page placeholders.

## Stage 2 Files

- `src/components/sections/` - reusable section components for hero, services, benefits, workflow, stats, routes, cargo types, FAQ, CTA, contacts, and static form preview.
- `src/data/siteContent.ts` - expanded structured demo content for services, routes, cargo types, principles, FAQ, contacts, CTAs, and future Stage 4 form specification.
- `.gitignore` - ignores `node_modules/`, `.next/`, env files, build output, and logs.

## Stage 3 Files

- `src/app/globals.css` - refined visual tokens, background, card utilities, focus states, and typography base.
- `src/components/layout/` - polished header and footer.
- `src/components/ui/` - refined section spacing and CTA styling.
- `src/components/sections/` - polished hero, cards, routes, stats, FAQ, CTA, contact methods, and form preview visuals.

## Stage 3.1 Files

- `src/data/siteContent.ts` - public brand and user-facing copy cleaned up.
- `src/components/layout/` - header and footer wording cleaned up.
- `src/components/sections/` - public technical/demo labels removed.
- `src/app/` - metadata and page descriptions cleaned up.

## Stage 3.3 Files

- `src/app/globals.css` - CSS-only route, cargo, process, pulse, progress, and reduced-motion rules.
- `src/components/sections/hero-section.tsx` - page-specific living visual panels.
- `src/app/` - hero panels configured per route.

## Stage 3.4 Files

- `src/components/ui/button-link.tsx` - stronger secondary CTA contrast and centered labels.
- `src/components/sections/hero-section.tsx` - compact inner heroes and safer route panel layout.
- `src/components/sections/routes-section.tsx` - aligned route cards and direction scheme layout.
- `src/components/sections/form-summary-section.tsx` - neutral request data summary naming.
- `src/app/` and `src/data/siteContent.ts` - public wording cleanup and page-specific copy updates.

## Stage 3.5 Files

- `src/app/globals.css` - horizontal overflow guard and mobile text wrapping helper.
- `src/components/layout/header.tsx` - CSS-only mobile header/nav/CTA layout.
- `src/components/ui/section.tsx` and `src/components/ui/button-link.tsx` - mobile spacing and full-width stacked buttons.
- `src/components/sections/` - mobile card, hero, route, contact, CTA, and request-summary refinements.
- `src/app/about/page.tsx` - mobile spacing and heading refinements for custom sections.

## Next Step After Stage 3.5

Commit changes, push to GitHub, and verify the automatic Vercel redeploy. Before a real client launch, replace placeholder brand details, contacts, route examples, legal text, and service claims with verified company-approved data.
