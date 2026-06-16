# Staged Roadmap

## Stage 0 - Project Foundation

### Goal

Define the documentation, project rules, content structure, design direction, security expectations, and roadmap.

### Expected Result

The repository contains Stage 0 planning files only. There is no app scaffold, no dependencies, and no production UI.

### Do

- Create `AGENTS.md`.
- Create `PROJECT_BRIEF.md`.
- Create `CONTENT_MAP.md`.
- Create `DESIGN_SYSTEM.md`.
- Create `TASKS.md`.
- Create `README.md`.
- Create minimal local skills if useful.
- Mark all demo brand, contacts, metrics, routes, and copy as placeholders.
- Document security expectations for future forms and integrations.

### Do Not

- Do not create `package.json`.
- Do not create a Next.js app.
- Do not install dependencies.
- Do not create `src/`.
- Do not create UI components.
- Do not add backend code.
- Do not add real contacts, tokens, API keys, webhook URLs, passwords, or private data.
- Do not deploy.

### Checks

- Confirm all requested Markdown files exist.
- Confirm no `package.json` exists.
- Confirm no `src/` directory exists.
- Confirm no Next.js scaffold exists.
- Confirm no dependencies were installed.
- Confirm no secrets or real credentials were added.
- Confirm `AGENTS.md` includes security rules.
- Confirm `README.md` states the project is in Stage 0.

## Stage 1 - Next.js Skeleton And Routes

Status: Completed in Stage 1.

Completed summary:

- Initialized a minimal Next.js App Router structure with TypeScript, Tailwind CSS, and ESLint.
- Added the five required routes: `/`, `/services`, `/routes`, `/about`, and `/contacts`.
- Added shared layout components: header, footer, site shell, container, section, and button link.
- Added centralized demo-only content in `src/data/siteContent.ts`.
- Kept Stage 1 free of final design, backend, API routes, auth, database, request form, real contacts, and production copy.

### Goal

Create the minimal Next.js App Router foundation and the base five-page route structure.

### Expected Result

A working Next.js TypeScript project exists with routes for the five planned pages, basic metadata, global styles, and no complex UI.

### Do

- Initialize the project with Next.js App Router, TypeScript, and Tailwind CSS.
- Create routes for home, services, routes/geography, about/how-we-work, and contacts/request.
- Add basic layout, navigation, and footer placeholders.
- Add environment example files without secrets.
- Add minimal quality tooling provided by the framework.

### Do Not

- Do not build final visual design yet.
- Do not connect forms to Telegram, email, CRM, or API.
- Do not add authentication.
- Do not add unnecessary dependencies.
- Do not add real client contacts unless approved.

### Checks

- Run install and framework checks as applicable.
- Run lint/type-check if available.
- Run build if available.
- Confirm no secrets in code or env examples.
- Confirm routes match the five-page structure.

## Stage 2 - Content And Sections

Status: Completed in Stage 2.

Completed summary:

- Expanded `src/data/siteContent.ts` with structured demo-only content for services, benefits, workflow, stats, routes, cargo types, principles, FAQ, contact methods, CTA blocks, and future Stage 4 form field specification.
- Added reusable section components for hero, services, benefits, workflow, stats, routes, cargo types, FAQ, CTA, contact methods, and static form preview.
- Built meaningful section structure for all five routes: `/`, `/services`, `/routes`, `/about`, and `/contacts`.
- Added `.gitignore` so `node_modules/`, `.next/`, env files, build output, and logs stay out of version control.
- Kept Stage 2 free of final premium design, real form submission, backend, API routes, auth, database, real contacts, map API, external images, SEO polish, and deploy.

### Goal

Implement the planned page sections with structured placeholder content.

### Expected Result

Each page has meaningful sections, clear CTAs, and replaceable demo copy aligned with the content map.

### Do

- Build page sections from `CONTENT_MAP.md`.
- Keep content modular and easy to replace.
- Add placeholder labels where needed in comments or docs.
- Include CTAs across the user journey.
- Add FAQ and trust sections with demo-safe wording.

### Do Not

- Do not copy reference text.
- Do not invent final legal claims.
- Do not publish unapproved metrics as real facts.
- Do not add copyrighted images or logos.

### Checks

- Run lint/type-check/build if available.
- Review all text for placeholder status.
- Check that CTAs are consistent.
- Check that no competitor copy or brand assets were copied.

## Stage 3 - Premium Visual Design

Status: Completed in Stage 3.

Completed summary:

- Refined global visual tokens, background system, typography base, focus-visible states, card utilities, and section spacing.
- Polished header, footer, CTA buttons, hero, cards, workflow, stats, route visualization, FAQ, contact methods, and static form preview.
- Strengthened the `/routes` page with CSS-only route/path visuals and no map API or external imagery.
- Strengthened the `/contacts` page with premium contact cards and a non-functional future form mockup.
- Kept Stage 3 free of real form submit, backend, API routes, Telegram/email integrations, auth, database, SEO polish, deploy, and real client data.

### Goal

Apply the premium B2B logistics visual system.

### Expected Result

The site looks polished, responsive, credible, and commercially ready as a demo prototype.

### Do

- Implement the graphite, white, metallic, and accent palette.
- Refine typography, spacing, grids, and responsive behavior.
- Add route, service, process, and trust visual treatments.
- Use licensed or generated placeholder visuals only if needed.
- Ensure mobile and desktop layouts are stable.

### Do Not

- Do not overuse decorative gradients or abstract visuals.
- Do not add heavy animation.
- Do not use competitor visuals.
- Do not sacrifice readability for visual effects.

### Checks

- Run lint/type-check/build if available.
- Manually inspect desktop and mobile layouts.
- Check text overflow and CTA visibility.
- Check color contrast for key UI.
- Review image licensing and placeholder status.

## Stage 3.1 - Public UI Micro-Polish

Status: Completed in Stage 3.1.

Completed summary:

- Changed the public-facing brand from `Vector Logistics / Вектор Логистик` to `Logistics`.
- Removed visitor-facing demo, placeholder, prototype, mockup, disabled, and technical stage wording from the UI.
- Cleaned up `/contacts` so contact cards and the form preview read like a neutral request page without adding real submit behavior.
- Cleaned up the footer so it reads as a normal B2B footer while documentation remains honest about temporary data.
- Kept Stage 3.1 free of real form submit, backend, API routes, Telegram/email integrations, auth, database, new dependencies, real contacts, and deploy.

## Stage 3.3 - Subtle Living Logistics Panels

Status: Completed in Stage 3.3.

Completed summary:

- Added CSS-only route, network, process, service-selection, and request-preparation animations to hero visual panels.
- Configured each page with a calmer page-specific panel: route in progress, direction network, process control, service matching, and calculation readiness.
- Added `prefers-reduced-motion` support so animation becomes static for users who request reduced motion.
- Removed no architecture and added no dependencies, client timers, animation libraries, map APIs, external images, backend, API routes, auth, database, or real form submit.
- Stage 4 remains the next step for safe request/calculation form UI.

## Stage 3.4 - Final Client-Ready Visual Cleanup

Status: Completed in Stage 3.4.

Completed summary:

- Fixed the homepage secondary CTA visibility and added guards against empty secondary CTA rendering.
- Tightened inner hero typography and spacing so `/services`, `/routes`, `/about`, and `/contacts` read more compactly.
- Simplified hero route panels and route-card visuals so dots, labels, lines, and markers stay inside their cards.
- Reworked `/routes` so popular route cards and the direction scheme align from a clean desktop grid and stack cleanly on mobile.
- Removed public technical/demo wording from rendered source content, including route/map implementation notes and future-stage phrasing.
- Renamed the contact request data summary component away from preview terminology.
- Kept Stage 3.4 free of backend code, API routes, real form submit, integrations, auth, database, `.env`, secrets, external assets, map APIs, new dependencies, deploy actions, and `dangerouslySetInnerHTML`.
- The project is ready for Vercel deployment preparation via GitHub import, with placeholder content still documented for replacement before real launch.

## Stage 3.5 - Mobile Responsive Final Polish

Status: Completed in Stage 3.5.

Completed summary:

- Tightened mobile section padding, hero spacing, card padding, route card visuals, CTA stacks, and request-summary blocks.
- Reworked the header with a CSS-only mobile layout: logo and compact CTA on the first row, wrapped navigation grid below.
- Made CTA buttons full-width on mobile and auto-width on larger screens.
- Added mobile-safe text balancing and horizontal overflow prevention.
- Improved `/routes` mobile stacking and route/scheme cards so dots, lines, labels, and markers remain contained.
- Improved `/contacts` mobile readability for contact cards, notes, and request summary.
- Preserved desktop structure and kept reduced-motion support intact.
- Kept Stage 3.5 free of backend code, API routes, real form submit, integrations, auth, database, `.env`, secrets, external assets, map APIs, new dependencies, deploy actions, and `dangerouslySetInnerHTML`.
- After this change, push to GitHub and verify automatic Vercel redeploy.

## Stage 4 - Request / Calculation Form

Status: Future approved enhancement, not included in Stage 3.4 client-ready deploy preparation.

### Goal

Implement a safe front-end request form and prepare for future server-side integration.

### Expected Result

The form has clear fields, validation, consent UI, safe error states, and a documented path for future Telegram/email/API integration.

### Do

- Add fields for name, phone, origin, destination, cargo type, weight/volume, and comment.
- Add consent checkbox and privacy policy link placeholder.
- Validate required fields and message lengths.
- Normalize phone input where appropriate.
- Prepare server-side integration architecture without exposing secrets.
- Consider anti-spam controls appropriate to the implementation.

### Do Not

- Do not expose tokens or webhook URLs in client code.
- Do not log personal data.
- Do not store personal data without a reviewed reason.
- Do not connect production messaging without approval.
- Do not add fake authentication.

### Checks

- Run lint/type-check/build if available.
- Test validation states.
- Test responsive form layout.
- Security pass for input handling, secrets, logs, and data flow.
- Confirm legal text remains placeholder until client/legal review.

## Stage 5 - SEO, Responsive Polish, And Vercel Prep

### Goal

Prepare the demo for presentation and future Vercel deployment.

### Expected Result

The site is polished, responsive, metadata-ready, and documented for safe deployment.

### Do

- Add page metadata and Open Graph placeholders.
- Review responsive behavior across common viewports.
- Optimize assets and loading behavior.
- Prepare Vercel deployment notes.
- Document required environment variables for future integrations.
- Finalize demo-safe content review.

### Do Not

- Do not deploy with real integrations before approval.
- Do not add final legal text without review.
- Do not include unapproved client claims.
- Do not leave placeholder warnings hidden from maintainers.

### Checks

- Run lint/type-check/build.
- Run available tests.
- Inspect key pages in browser.
- Review SEO metadata for placeholder status.
- Security pass for env vars, forms, external assets, and deployment settings.
