# Huurbaken MVP — Technical Plan

## 1. Recommended stack

- **Astro + TypeScript**, with content-driven pages and minimal client-side JavaScript. Most pages are static, so Astro gives fast load times and straightforward SEO without introducing a full application framework.
- Use Astro components and CSS (CSS modules or scoped styles); avoid a UI framework unless a specific interactive need emerges. Use native HTML form controls.
- Deploy the static site and one serverless form endpoint on **Netlify** (or an equivalent platform already available to the team). This keeps build, hosting, previews, and a small API in one place.

## 2. Architecture and folder structure

Keep page content separate from shared layout and form handling:

```text
src/
  components/       # Header, footer, CTA, form, shared UI
  content/          # Dutch and English page/FAQ copy and metadata
  layouts/          # Base document and shared site shell
  pages/
    nl/             # Dutch routes
    en/             # English routes
    api/            # Server-side inquiry endpoint
  styles/           # Design tokens, global styles
  utils/            # Locale helpers and form schema
public/
  images/
  logo.svg
  favicon.svg
  robots.txt
```

Use a shared layout for document metadata, language, navigation, and footer. Keep pages mostly static; add JavaScript only for mobile navigation, form interaction, and locale-aware links as needed.

## 3. Routes and localization

- Use explicit locale prefixes: `/nl/`, `/en/`; Dutch is the initial default per brief, pending business confirmation. Redirect `/` to `/nl/` and provide a locale-aware 404.
- Routes per locale: `/`, `/werkwijze/` (`/how-it-works/`), `/over-ons/` (`/about/`), `/veelgestelde-vragen/` (`/faq/`), `/contact/`, `/privacy/`, `/impressum/` (English route may use `/legal-notice/`).
- Keep translations as paired content records with matching page identifiers. Switch language to the equivalent route where one exists; otherwise send to that locale's homepage. Localize all UI strings, form errors and confirmation, title/description, and `lang` attribute. Add reciprocal `hreflang` links only for equivalent published pages.

## 4. Reusable components

- `SiteLayout`, `Header`, responsive `Navigation`, locale switcher, and `Footer`.
- `Button`/CTA link, page title/intro, process steps, benefit cards, FAQ disclosure, and contact details.
- `PropertyInquiryForm` with reusable labeled field, error message, and submission status patterns.
- Use semantic elements and design tokens; do not build a large generic component system for this small site.

## 5. Inquiry form

- Render an HTML form with name, email, optional phone, property location, property type, optional unit count, message, and required privacy acknowledgement if counsel confirms it is necessary. Link to the privacy notice; keep marketing consent separate and optional.
- Submit via `POST` to the server-side endpoint. Validate and normalize again on the server (required values, email format, length limits, allowed property type, and safe text handling); never rely on browser-only validation.
- Return field-level errors without clearing values; disable/relabel submit while pending, prevent duplicate submissions, and announce errors/success via an appropriate live region. Show translated, non-misleading success only after delivery is accepted.
- Add a hidden honeypot and basic rate limiting; add a CAPTCHA only if abuse warrants it. Do not log unnecessary personal data.

## 6. Backend and lead delivery

- Use one serverless endpoint (Netlify Function or platform equivalent) to validate, apply spam controls, and deliver the inquiry to a monitored business mailbox through an email provider such as Resend. Keep provider credentials in deployment environment variables, never in client code.
- Return success only after the provider accepts the message; return a retry-friendly error otherwise. Include a reference ID if operationally useful, but avoid storing submissions in the site or sending sensitive property documents in MVP.
- Before implementation, obtain the monitored recipient address, email provider account/API key and verified sending domain, platform account, and a decision on whether submissions must also enter a CRM. Confirm retention, access, deletion, and breach-handling procedures. If delivery is not configured, the form is not launch-ready.

## 7. SEO, accessibility, and deployment

- Pre-render public routes. Set localized title, description, canonical URL, document `lang`, Open Graph basics, and reciprocal `hreflang` for translations. Generate sitemap; allow indexing of public pages and exclude preview/staging. No structured data unless facts are verifiable.
- Target WCAG 2.2 AA: semantic headings/landmarks, keyboard-operable navigation and disclosures, visible focus, contrast, correctly associated labels, inline and summary error handling, status announcements, reduced-motion respect, and useful/decorative image alternatives. Verify keyboard, screen reader basics, contrast, and mobile layouts.
- Deploy previews for review and production from the approved main branch; set HTTPS, environment secrets, and production domain. Check build, links, both locales, form delivery, sitemap/robots, and legal-page approval before launch. Optimize and size images; use SVG for logo/favicon.

## Decisions and launch dependencies

This plan favors a mostly static Astro site and a single serverless lead endpoint to fit the 24-hour delivery window and keep operational complexity low. Confirm public default language (and whether German is needed), company/legal details, service area and approved claims, privacy/legal copy, domain and hosting ownership, form recipient/CRM, and email credentials before launch. No package installation or application code is part of this plan.
