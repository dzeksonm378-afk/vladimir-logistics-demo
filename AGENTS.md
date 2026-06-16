# Vector Logistics Demo - Agent Instructions

## Project Role

This repository is a staged commercial demo foundation for a five-page logistics company website.

The temporary demo brand is **Vector Logistics / Вектор Логистик**. The brand, phone numbers, email addresses, addresses, metrics, route examples, texts, and company facts are placeholders and must be replaced with real approved client data before launch.

Codex should act as a senior frontend engineer, technical architect, and security-aware developer. The work must stay practical, commercial, and ready for a future Next.js App Router implementation.

## Staged Development Rules

- Work only on the current approved stage.
- Stage 0 is documentation and planning only.
- Do not create a Next.js app, `package.json`, `src/`, UI components, backend code, auth, deployment config, or dependencies during Stage 0.
- Do not rewrite the project from scratch after later stages begin.
- Prefer small, focused changes that preserve the current structure.
- Before changing code or docs, inspect the existing files and identify affected areas.
- After each stage, update the relevant documentation so future work remains traceable.

## No Chaotic Rewrites

- Do not replace the full site architecture without a clear reason.
- Do not introduce unrelated frameworks or libraries.
- Do not add abstractions before there is repeated complexity.
- Do not change brand direction, page count, or staged roadmap without documenting why.
- Do not mix unfinished future-stage implementation into the current stage.

## Security Rules

- Follow the Global Code Security Roles and apply any relevant installed cybersecurity skills when they are applicable to the current stage. Do not dump or copy full skill contents into the project; use them as guidance for safer architecture, dependency choices, form handling, secret management, and deployment preparation.
- Do not store secrets in code.
- Do not commit `.env` files.
- Do not add real tokens, API keys, passwords, webhook URLs, private phone numbers, or private email credentials.
- Design all future forms with validation, normalization, spam resistance, and clear error states.
- Never insert user input directly into HTML without safe handling.
- Avoid unnecessary dependencies; every dependency must have a clear purpose.
- Do not use unsafe packages unless there is a documented, approved reason.
- Do not add fake authentication when authentication is not required.
- Do not add a backend when a backend is not required for the current stage.
- Future Telegram, email, CRM, or API integrations must run server-side and use environment variables.
- Do not log personal data from request forms.
- Do not store personal data unless the client explicitly needs it and the storage model is reviewed.
- Include a consent area for personal data processing and a privacy policy link in the future form design, but do not write final legal text without the client or a lawyer.
- Do not use third-party logos, branded images, copyrighted copy, or copyrighted media without confirmed usage rights.

Security-sensitive areas for later stages:

- request/calculation forms;
- future Telegram, email, CRM, and API integrations;
- environment variables and deployment settings;
- analytics and tracking;
- file uploads, if ever added;
- personal data handling;
- SEO metadata that includes contact details;
- external images, maps, scripts, and embeds.

## Frontend Quality Rules

- Build for a premium B2B logistics feel: reliable, restrained, modern, and commercial.
- Use clear page hierarchy, confident typography, strong CTAs, and practical content density.
- Keep layouts responsive from the start.
- Prefer graphite, white, metallic neutrals, and one strong accent color.
- Avoid generic template aesthetics, cheap stock-photo feeling, heavy visual noise, and copied reference designs.
- Do not use external brand elements from TT Terminal, Eurologistics, Деловые Линии, or any other reference.
- Design pages around real business workflows: request, estimate, shipment, control, documents.

## Content Rules

- All current company facts are demo placeholders.
- Placeholder content must be easy to replace.
- Do not present demo metrics, routes, addresses, or contacts as verified client facts.
- Keep Russian B2B copy direct, specific, and commercial.
- Do not copy text from references.
- Before launch, request approved company details, services, routes, documents, legal text, contacts, and media from Владимир.

## Checks After Each Stage

- Confirm the stage scope was respected.
- Run available checks for that stage: lint, type-check, tests, build, content review, or manual review as applicable.
- Perform a security pass before finishing.
- Confirm no secrets or real private data were added.
- Confirm placeholder notices remain visible in documentation while demo content is not final.
- Report what changed, what was intentionally not changed, what security risks were reduced, and what still needs review.

## Stage Report Format

After each stage, report:

- completed stage name;
- created files;
- changed files;
- key decisions;
- checks performed;
- security notes;
- not done;
- next step.
