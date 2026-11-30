# TODO

## Mobile navigation is thumb-friendly without changing desktop navigation
- On phone widths, the site presents a compact sticky header with the existing brand assets, an accessible menu trigger, and a full-height menu panel with large touch targets.
- The desktop navigation and desktop quote CTA remain available at large breakpoints with their current structure and styling.

## Mobile landing experience is visually distinct and conversion-focused
- On phone widths, the hero uses a mobile-specific composition with a readable headline, full-width primary/secondary actions, and a compact supporting status row.
- The hero preserves the InfiniTechnologies navy/orange/cyan visual system and remains readable at narrow widths.

## Mobile content is easier to scan and use one-handed
- Mobile sections use comfortable spacing, 16px-or-larger body copy, full-width buttons where appropriate, and card/list treatments that do not force desktop columns into a narrow viewport.
- A phone-only persistent action dock provides shortcuts to Home, Services, Pricing, and Quote without appearing on desktop.

## Routing and build remain valid
- `public/manus-routes.json` declares the home, service, privacy, and terms page routes.
- The project continues to build with `npm run build` and lint with `npm run lint`.
