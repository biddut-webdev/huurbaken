# Huurbaken — Design System

## Brand and visual direction

Confident, discreet, clear, and dependable: a direct property buyer, not a luxury broker. Use editorial typography, generous whitespace, precise alignment, and authentic architectural/property details. Keep imagery restrained and documentary; avoid stock handshake imagery, house icons, gradients, and ornamental line art. Prioritize clarity and a calm path to inquiry.

## Logo and favicon

- **Logo:** custom wordmark “Huurbaken” paired with a compact geometric boundary/harbor-mark: a simple open frame with a solid, stable base, suggesting a safe point of arrival without depicting a generic house. Use a distinctive wordmark; provide horizontal and compact SVG variants. Primary lockup in deep ink; reverse version in white.
- **Favicon:** simplified boundary mark only, centered and bold enough to remain legible at 16px; deep ink on warm ivory or white on deep ink. Avoid fine detail.

## Color palette

| Role | Color | HEX | Use |
|---|---|---|---|
| Primary | Deep ink | `#17342F` | Brand, headings, primary buttons |
| Secondary | Muted pine | `#42665D` | Secondary actions, accents, icons |
| Accent | Warm brass | `#C38A45` | Small highlights, rules, focus details; not small text on white |
| Background | Warm ivory | `#F7F5EF` | Main canvas |
| Surface | White | `#FFFFFF` | Cards, form fields |
| Text | Charcoal | `#202824` | Body text |
| Muted text | Slate | `#52615B` | Secondary copy |
| Border | Pale stone | `#D9DED8` | Dividers, field borders |
| Error | Deep red | `#A52E2E` | Validation errors and error states |

Use charcoal on ivory/white and white on deep ink for text. Keep brass decorative or use it with deep ink, not as text on a light background. Verify final rendered combinations against WCAG AA; controls, focus indicators, and error states must remain distinguishable without color alone.

## Typography

- **Headings:** `DM Serif Display`, with Georgia fallback; refined editorial character, used sparingly.
- **Body/UI:** `DM Sans`, with Arial/system sans-serif fallback; clear at small sizes and supports Dutch/English characters.
- Self-host optimized WOFF2 files where licensing permits; otherwise use the chosen hosting method with a robust system fallback. Avoid relying on font loading for readable layout.

| Style | Size / line height |
|---|---|
| Display | `clamp(2.5rem, 5vw, 4.5rem)` / 1.05 |
| H1 | `clamp(2.25rem, 4vw, 3.5rem)` / 1.1 |
| H2 | `clamp(1.75rem, 3vw, 2.5rem)` / 1.2 |
| H3 | `1.25rem–1.5rem` / 1.3 |
| Body | `1rem–1.125rem` / 1.6 |
| Small/UI | `0.875rem–1rem` / 1.45 |

Use sentence case, short line lengths (body copy around 60–70 characters), and avoid fixed-height text areas so English and Dutch translations can wrap naturally.

## Layout and component rules

- **Spacing:** 4px base rhythm; common steps 8, 12, 16, 24, 32, 48, 64, 96px. Section padding roughly 64–96px desktop, 40–64px mobile.
- **Container:** max-width `1200px`, centered, with 24px desktop and 20px mobile gutters. Keep reading columns near 680px.
- **Corners:** restrained radius: 4px for controls, 8px for cards, pill only for small labels if needed. Avoid overly rounded “startup” styling.
- **Header:** clean, light background; logo left, primary navigation and clear locale control, high-contrast contact CTA. Sticky behavior only if it does not crowd mobile content.
- **Footer:** deep ink surface with white text; grouped navigation, contact details, locale links, and legal links. Do not invent contact details.
- **Buttons:** primary deep-ink fill with white text; secondary outlined deep ink; minimum 44px touch target, clear hover/pressed/disabled states, visible keyboard focus. Use action-specific labels.
- **Forms:** single-column fields, persistent labels above controls, concise optional markers, white field surface, strong border/focus ring, generous spacing, inline text errors plus announced summary/status. Do not use placeholder text as labels.
- **Cards:** mostly flat white or ivory surfaces with subtle border; consistent padding and alignment, no heavy shadows. Use cards only to group genuinely related benefits or process steps.

## Homepage order and layout

1. **Header:** brand, key links, language switch, contact CTA.
2. **Hero:** direct proposition about buying rented property; short supporting explanation, primary “Discuss your property” CTA, secondary process link. Pair with one authentic, calm property image; avoid unsupported claims or fake trust badges.
3. **Benefits:** three concise owner-focused points, presented as open columns rather than decorative cards.
4. **How it works:** three clear stages with numbered markers and link to the full process.
5. **Who/what fits:** eligible property types and locations, only once confirmed by the business.
6. **Trust and approach:** factual company information and discretion/process details; no invented testimonials or credentials.
7. **FAQ preview:** key owner questions with link to full FAQ.
8. **Inquiry CTA/form:** clear next step with reassuring privacy context; keep form length manageable.
9. **Footer:** contact route, navigation, privacy, Impressum/legal notice, and locale links.

Alternate warm-ivory and white section backgrounds sparingly to aid scanning; preserve visual continuity and generous whitespace.

## Responsive behavior

- **Mobile (<640px):** one-column content; compact header with accessible menu; stack hero copy/image and CTAs; full-width primary CTA and form controls; cards become simple vertical groups. Maintain comfortable gutters and prevent horizontal scrolling.
- **Tablet (640–1023px):** use two-column benefit/process layouts where content permits; reduce oversized display type and section gaps; keep navigation uncluttered and form readable.
- **Desktop (≥1024px):** centered max-width layout; hero split approximately 55/45, balanced two/three-column sections, full navigation. Keep body line lengths bounded and avoid stretching form fields across the full page.
- Breakpoints are content-driven, not device-specific. Test narrow 320px width, translated longer labels, keyboard focus, zoom/reflow, reduced motion, and touch targets at all sizes.
