# Huurbaken QA Report

## Scope and result

Reviewed against the project brief, technical plan, and design system. A focused local route/API smoke test covered the Dutch and English pages, root redirect, and API validation/configuration/honeypot responses. Browser-based visual and assistive-technology testing remains outstanding.

## Findings and fixes

- Added the planned `/` redirect to `/nl/`.
- Made the inquiry form explicitly POST to `/api/inquiries`, avoiding a GET fallback that could put entered personal data in the URL if JavaScript is unavailable.
- Enforced the 12 KB API body limit against the actual request body as well as `Content-Length`.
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

## Form and API checks

- Form labels, required/optional indicators, unique per-field error IDs, and their `aria-describedby` references were reviewed. Required: name, email, property location, property type. Optional: phone, unit count, message. The same field requirements are enforced server-side.
- Client validation focuses the first invalid field and retains user input on API/network/configuration errors. The submit button is disabled during a request. Success is displayed only when the API returns HTTP success with `accepted: true`.
- Local API checks returned validation `422`, honeypot `400`, and explicit missing-delivery-configuration `503` responses. Email delivery was **not** tested and is not claimed to work.
- Server-side validation, payload bounds, same-origin checks when `Origin` is present, and honeypot handling are implemented. No server-side rate limiting or API idempotency is configured; repeated direct requests remain a spam/duplicate risk.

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
- Configure `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, and `INQUIRY_FROM_EMAIL` in Netlify; verify the sender domain and test actual delivery before launch. These credentials are currently absent.
- Confirm monitored contact route and approved business/process statements. Current copy deliberately avoids unconfirmed service guarantees and contact details.

## Manual tests still required

1. In a browser, visit every route, follow each navigation/footer link, confirm language switches stay on equivalent pages, and test localized unknown-route/404 behavior.
2. At 320px, tablet, and desktop widths, check horizontal overflow, long Dutch/English text, form usability, and navigation behavior; repeat at 200% zoom.
3. Complete keyboard-only and screen-reader checks for navigation, FAQ disclosure, required/optional fields, validation errors, network/configuration failures, and success announcement.
4. Test invalid, oversized, malformed, honeypot, and repeated API submissions in the deployed environment.
5. After configuring Resend, verify accepted delivery and failure cases end-to-end. Do not launch the form as operational until this passes.
6. Re-run `npm audit` after the Netlify toolchain publishes non-vulnerable transitive dependency versions and decide on a reviewed remediation for remaining findings.
