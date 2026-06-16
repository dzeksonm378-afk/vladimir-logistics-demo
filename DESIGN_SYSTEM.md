# Design System Direction

## Visual Direction

The site should feel like a premium B2B logistics company: precise, calm, reliable, and commercially serious.

Core associations:

- route planning;
- controlled cargo movement;
- modern transport operations;
- warehouse and service logistics;
- business reliability;
- clear documentation.

Avoid a generic "AI template" look. The design should be clean, confident, and specific to logistics.

## Color Palette

Current Stage 3 palette for the demo:

- Graphite: `#151A1F`
- Graphite soft: `#1D242B`
- Deep steel: `#27313A`
- Metal gray: `#6F7A84`
- Light gray: `#EEF1F4`
- Surface: `#F7F8FA`
- Surface strong: `#F1F3F5`
- White: `#FFFFFF`
- Accent amber: `#F5A524`
- Accent soft: `#FFF4DB`

Usage:

- graphite and white should carry the main contrast;
- metallic grays should support grids, borders, and quiet UI details;
- the accent should be used for CTAs, route highlights, active states, and selected data points;
- avoid turning the entire interface into one accent color.

## Typography Direction

- Use a modern sans-serif with strong Cyrillic support.
- Headings should be confident and compact.
- Body text should be easy to scan for B2B users.
- Avoid oversized decorative headings inside dense sections.
- Do not use negative letter spacing.
- Keep line lengths controlled for readability.
- Stage 3.4 keeps the homepage hero large, but inner page heroes should be more compact so long Russian headings wrap cleanly.
- Stage 3.5 uses smaller mobile headings and balanced wrapping so 375-430px screens do not create harsh one-word lines.

Possible future font direction:

- system sans-serif for speed and reliability at first;
- later consider an approved web font with strong Cyrillic rendering.

## Layout And Grid Principles

- Use a restrained responsive grid with generous spacing.
- Keep first-screen messaging direct and conversion-focused.
- Let the next section be visible below the hero on common desktop and mobile viewports.
- Use full-width page bands and constrained inner content.
- Avoid nested cards and decorative floating card stacks.
- Use stable dimensions for repeated cards, metrics, route items, and form controls.
- Design for scanning: clear labels, short headings, and predictable CTA placement.
- Stage 3 section spacing uses larger vertical rhythm with compact cards inside each band.
- Route visuals should remain CSS-only until licensed maps or custom assets are approved.
- Stage 3.4 route panels should use safe inner insets so dots, labels, lines, and moving markers never clip at card edges.
- `/routes` popular routes and direction scheme should align from a clean `items-start` desktop grid and stack predictably on mobile.
- Stage 3.5 mobile sections should use tighter padding, one-column cards, full-width stacked CTAs, and no horizontal overflow.
- Mobile header should stay CSS-only: logo and compact CTA first, navigation as a simple wrapped/grid row without client state.

## Components Direction

### Cards

- Use cards for repeated items only: service cards, route cards, FAQ items, metric cards.
- Keep radius at 8px or less unless a future design system says otherwise.
- Use subtle borders and restrained shadows.
- Stage 3 cards use one shared premium treatment: thin border, white/surface background, restrained shadow, and mild hover lift only where useful.

### Buttons

- Primary buttons: strong accent, clear label, high contrast.
- Secondary buttons: outline or quiet filled style.
- Button labels should be action-oriented: `Рассчитать перевозку`, `Обсудить маршрут`, `Получить консультацию`.
- Buttons must keep visible focus states and enough tap area on mobile.
- On mobile, primary and secondary CTAs may span full width; on larger screens they return to content width.

### Forms

- Labels must be visible and clear.
- Required fields must be obvious.
- Error states must be readable and specific.
- Consent area must be present in the future form.
- Form implementation must be planned with validation and safe server-side submission.
- Stage 3 uses only a static form preview. Real input, submit, validation, and integration are Stage 4 work.

## Image Direction

Preferred future assets:

- real client vehicles;
- warehouse and loading process;
- route/control details;
- business cargo and documents;
- staff at work if approved.

If using placeholders during design:

- use licensed or generated assets only;
- do not use competitor imagery;
- do not use copyrighted logos, maps, or brand visuals;
- avoid dark, vague, stock-like photos that do not communicate the service.

## Motion Direction

- Motion should be restrained and operational.
- Use subtle transitions for route highlights, form focus states, and section reveals.
- Avoid flashy effects, excessive parallax, or animation that distracts from conversion.
- Respect reduced-motion preferences in later implementation.
- Stage 3.3 motion is CSS-only: slow route marker travel, calm progress fills, and subtle status pulse.
- Hero panel motion should stay decorative, low-contrast, and secondary to the main heading and CTAs.
- Stage 3.4 keeps motion simple and contained; route markers should never require overflow clipping to look correct.
- Do not add JavaScript timers, client components, animation libraries, map APIs, external icons, or image assets for these effects.

## What Not To Do Visually

- Do not copy TT Terminal, Eurologistics, Деловые Линии, or any other reference design.
- Do not use their logos, visual marks, text, images, or brand colors as a direct copy.
- Do not create a busy dashboard-like homepage.
- Do not use generic truck stock photos as the main identity.
- Do not overuse gradients, decorative blobs, or abstract AI-looking backgrounds.
- Do not make a cheap template landing page.
- Do not hide the logistics offer behind vague slogans.

## Premium B2B Requirements

- Every page should quickly answer: what is offered, for whom, why trust it, and how to request a calculation.
- CTAs should be visible but not aggressive.
- Copy should sound operational and specific.
- The visual system should support credibility before decoration.
- Placeholder content must remain easy to replace with real client data.
