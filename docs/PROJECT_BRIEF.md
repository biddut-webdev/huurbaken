# Huurbaken — Project Brief

## Business goals and audience

- Generate qualified leads from owners considering a direct sale of a rented property.
- Explain the value and process clearly enough to build trust and encourage a low-friction inquiry.
- Audience: private property owners and landlords in Germany, including owners of single properties and portfolios. They may value certainty, speed, discretion, or avoiding a conventional sale process.

## Core user journey

1. Arrive from search, referral, or direct visit and understand immediately that Huurbaken buys rented properties directly.
2. Review the benefits, eligible properties, and how the process works; find answers to common concerns.
3. Choose Dutch or English, then submit contact details and basic property information.
4. See an accessible confirmation and understand that Huurbaken will follow up. The team reviews the inquiry and contacts the owner.

## Required pages and features

- **Home:** clear proposition, primary contact CTA, benefits, process summary, and trust signals.
- **How it works / selling process:** clear stages and what owners should expect.
- **About:** company identity, approach, and credible contact information.
- **FAQ:** explain buying tenanted properties, valuation, timeline, costs, and obligations without unsupported guarantees.
- **Contact / property submission:** lead form and alternate contact route.
- **Privacy policy** and **legal notice (Impressum):** German-market legal pages, with publication content reviewed by the business/legal adviser.
- Shared header/footer, language switcher, responsive navigation, clear calls to action, branded SVG logo and favicon.

## Dutch and English

- Provide equivalent Dutch and English content across all public pages, form labels, validation, confirmation, navigation, and metadata.
- Make the current language evident and the switcher keyboard-accessible; retain the equivalent page where practical when switching.
- Use correct `lang` metadata and localized titles/descriptions. Dutch is the default for this brief; confirm whether English or German should be the public default. The target market is Germany, but a German-language site was not specified.

## Form requirements

- Collect only what is needed for a useful first response: name, email, phone (optional unless required by the business), property location, property type, number of units (optional), and a short message/property context.
- Clearly identify required versus optional fields; allow a simple inquiry without requiring documents or a precise valuation estimate.
- Validate on client and server, preserve entered values after errors, provide field-specific accessible errors, and prevent duplicate submissions.
- Include a privacy notice/link and appropriate consent where legally required; do not treat marketing consent as a condition of responding to an inquiry.
- On success, show an in-language confirmation. Route submissions to a monitored destination, protect against spam, and do not claim delivery until a working backend/email integration exists.

## Responsive, accessibility, and SEO

- Responsive layouts for small phones through desktop; no horizontal overflow, readable text, touch-friendly controls, and usable navigation/form at every viewport.
- Target WCAG 2.2 AA: semantic structure, keyboard operation, visible focus, sufficient contrast, labeled controls, announced errors/status, meaningful link text, and useful alt text (decorative images ignored by assistive tech).
- Use descriptive page titles and meta descriptions in both languages, one clear page heading, semantic HTML, crawlable links, canonical/hreflang where appropriate, and an XML sitemap/robots configuration. Optimize images and avoid misleading structured data or unsupported claims.

## MVP scope and acceptance criteria

- Deliver the pages and features above with original, consistent branding, including an SVG logo and SVG favicon.
- All pages and core content are available in Dutch and English, with working navigation and language switching.
- A property owner can complete and submit the form on mobile and desktop; validation, error, success, spam protection, and lead delivery are verified end to end.
- Keyboard and screen-reader checks cover navigation and form; contrast and responsive behavior are checked at representative viewports.
- Each public page has localized SEO metadata; legal pages are present and approved before launch.
- No fabricated testimonials, credentials, purchase guarantees, or legally unreviewed claims.

## Assumptions and open questions

- Germany is the principal market; Dutch and English are required languages despite the German target market. Confirm whether German is also needed and which language is default.
- Confirm legal entity details, service area, eligible property types, valuation/purchase process, expected follow-up time, and approved trust claims.
- Confirm lead recipient/CRM, hosting/backend, retention and deletion policy, and spam-control approach; these are necessary for a genuinely working form.
- Confirm whether phone is optional, whether portfolio submissions need additional fields, and who supplies/reviews Impressum and privacy content.
- Treat the website as an informational lead-generation service, not legal, tax, or investment advice.
