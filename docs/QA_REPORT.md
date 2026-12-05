# Huurbaken QA Report

## Scope and result

Reviewed against the project brief, technical plan, and design system. A focused local route smoke test covered the Dutch and English pages and root redirect. Browser-based visual and assistive-technology testing remains outstanding.

## Findings and fixes

- Added the planned `/` redirect to `/nl/`.
- Updated the footer language switch to open the corresponding translated page, matching the header behavior.
- Added Open Graph basics and emit canonical/hreflang URLs only when a production `site` URL is configured; no domain has been invented.
- Updated Astro and the Netlify adapter to patched major versions after audit identified a critical Astro issue and high-severity adapter issues: Astro `7.4.14`, `@astrojs/netlify` `8.2.14`.
- Added one localized 404 response: unknown `/en/...` paths receive English copy, and other unknown paths receive Dutch copy. The page is marked `noindex` and does not emit canonical/hreflang links.
- Added `/sitemap.xml` with the 14 localized public routes (seven per locale). It uses configured `site` when present and otherwise derives the serving origin from the request; no production domain is assumed.
- Left Astro's `site` unset pending the owner's production URL. Existing canonical URLs resolve against that configured origin, while `nl`/`en` alternates resolve through the paired localized route map.
- Confirmed `public/robots.txt` allows all crawlers on all paths (`User-agent: *`, `Allow: /`).

## Route, navigation, and content checks

- Dutch routes checked: `/nl/`, `/nl/werkwijze/`, `/nl/over-ons/`, `/nl/faq/`, `/nl/contact/`, `/nl/privacy/`, `/nl/impressum/`.
- English routes checked: `/en/`, `/en/how-it-works/`, `/en/about/`, `/en/faq/`, `/en/contact/`, `/en/privacy/`, `/en/legal-notice/`.
- All listed routes responded successfully in the local smoke test; `/` redirects to `/nl/`. Header/footer navigation and equivalent-page locale mappings were reviewed.
- Each route has localized title/description and the document language is set by locale. Legal pages clearly mark missing information and review requirements; they are drafts, not publication-ready legal advice or notices.

## Form checks

- Form labels, required/optional indicators, unique per-field error IDs, and their `aria-describedby` references were reviewed. Required: name, email, property location, property type. Optional: phone, unit count, message. Field validation is client-side; no custom server-side validation endpoint remains.
- Client validation focuses the first invalid field and retains user input on network/submission errors. The submit button is disabled during a request. Success is displayed only after an HTTP-success response from Netlify Forms.
- The inquiry form uses Netlify Forms with a static form definition, URL-encoded submissions, a honeypot, and disabled-submit duplicate prevention. A real deployed submission and notification were **not** tested and are not claimed to work.
- Client-side field validation and Netlify honeypot handling are implemented. No custom rate limiting or durable idempotency is configured; repeat submissions after a completed request remain possible.

## Accessibility and responsive review

- Semantic header/navigation/main/footer landmarks, skip link, visible focus rules, native keyboard-operable links/details/form controls, field labels, inline errors, and live form status are present.
- CSS includes 320px-friendly gutters, a narrow-screen stacked layout, tablet reflow, desktop columns, keyboard focus styles, and reduced-motion handling. This was a source/CSS review, not a rendered viewport test.
- Manual keyboard, screen-reader, zoom/reflow, contrast, and 320px/tablet/desktop browser checks are still required.

## Build and dependency audit

- Final production build succeeded using the Windows PowerShell command `$env:NAPI_RS_FORCE_WASI="true"; npm run build`; Netlify SSR assets and function were generated. The build emitted Node's experimental WASI warning, with no build errors.
- On this Windows environment, a plain build fails loading Satteri's native binding because the Microsoft C++ runtime is unavailable. The successful local build used the WASI fallback package temporarily (not added as a project dependency). Use a supported build environment or install the required Microsoft runtime for an ordinary Windows build.
- `npm audit` initially reported 20 vulnerabilities, including critical/high Astro-related advisories. Upgrading Astro/adapter removed those advisories. The remaining audit reports **10 vulnerabilities (9 moderate, 1 high)** in Netlify function bundling transitive dependencies (`glob`, `minimatch`, `tar`). `npm audit fix` did not resolve them; remediation would require a breaking adapter downgrade or unreviewed overrides. No forced audit fix was used.

## Remaining risks and launch dependencies

- Set `site` in Astro config to the approved production origin before deployment so canonical and hreflang URLs use the production origin. Verify 404 and sitemap responses on the real Netlify deployment.
- Supply and legally review company details, Impressum, privacy policy, data retention/handling, and any consent language.
- Enable Netlify Forms detection, deploy the static form definition, configure an email submission notification to a monitored and verified recipient, and test actual delivery before launch.
- Confirm monitored contact route and approved business/process statements. Current copy deliberately avoids unconfirmed service guarantees and contact details.

## Manual tests still required

1. In a browser, visit every route, follow each navigation/footer link, confirm language switches stay on equivalent pages, and test localized unknown-route/404 behavior.
2. At 320px, tablet, and desktop widths, check horizontal overflow, long Dutch/English text, form usability, and navigation behavior; repeat at 200% zoom.
3. Complete keyboard-only and screen-reader checks for navigation, FAQ disclosure, required/optional fields, validation errors, network/configuration failures, and success announcement.
4. Test invalid client-side input, honeypot filtering, and repeated submissions in the deployed environment.
5. After enabling Netlify Forms and configuring notifications, verify accepted submission and notification delivery end-to-end. Do not launch the form as operational until this passes.
6. Re-run `npm audit` after the Netlify toolchain publishes non-vulnerable transitive dependency versions and decide on a reviewed remediation for remaining findings.
