# InfiniTechnologies mobile redesign

## Goal
Keep the existing desktop UI intact while introducing a distinct, thumb-friendly mobile presentation for phones. The mobile experience should feel like a compact business command center: fast to scan, easy to navigate one-handed, and focused on starting a conversation.

## Design
- **Design movement:** Editorial mobile utility with a calm, high-contrast software-dashboard feel.
- **Core principles:** One clear action per viewport, generous touch targets, strong visual hierarchy, and progressive disclosure instead of dense side-by-side layouts.
- **Color philosophy:** Preserve the navy/orange/cyan brand system; use navy as an anchor and orange only for decisive actions so the interface feels trustworthy but energetic.
- **Layout paradigm:** Full-width mobile bands, asymmetric hero composition, and horizontal snap rows where users can browse without losing their place.
- **Signature elements:** A compact mobile top bar, a phone-only “quick start” action dock, and a floating orbital brand mark in the hero.
- **Interaction philosophy:** Navigation and quote actions should be reachable with one thumb; links become visibly larger touch targets; long content remains linear and scannable.
- **Animation:** Keep motion subtle and respect reduced-motion preferences; use the existing fade/slide language only for the mobile menu and hero mark.
- **Typography system:** Keep Space Grotesk for headings and Inter for body text; mobile headlines use tight line-height and short measure, while body copy stays at a comfortable 16px.
- **Brand essence:** Practical digital systems for small businesses that want to work smarter without enterprise complexity. Personality: capable, direct, human.
- **Brand voice:** Clear, warm, decisive. Example lines: “Make the next step obvious.” / “Tell us what you need; we’ll shape the right system.”
- **Wordmark & logo:** Reuse the existing supplied mark and wordmark assets; never recreate them in CSS.
- **Signature brand color:** Infini orange (#FF7A1A), reserved for primary actions and moment-of-decision UI.

## Implementation
- Add a phone-only mobile action dock component with Home, Services, Pricing, and Quote shortcuts.
- Refine the Header at mobile widths with a compact 64px bar, brand mark lockup, and more spacious menu panel while leaving desktop behavior unchanged.
- Refine the Hero with a phone-specific glow/orb treatment, full-width CTA stack, and a compact “built for” status row.
- Improve mobile spacing, section rhythm, card radii, horizontal overflow behavior, safe-area padding, and focus visibility in the global stylesheet.
- Add/maintain the required route manifest for the home, service, privacy, and terms routes.

## Project structure
- `src/components/Header.jsx`: responsive primary navigation and mobile menu.
- `src/components/Hero.jsx`: responsive landing hero.
- `src/components/MobileActionDock.jsx`: phone-only persistent quick actions.
- `src/index.css`: shared tokens and mobile-specific presentation rules.
- `public/manus-routes.json`: route declarations for the webdev runtime.
