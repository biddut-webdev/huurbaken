# Huurbaken

A bilingual (Dutch / English) website for a fictional German property-buying company. The site helps owners of rented homes and buildings submit an inquiry so the Huurbaken team can contact them.

## Live website

https://huurbaken-biddut.netlify.app/

## Brand identity

### Logo assets

- Primary logo (SVG): [public/logo.svg](public/logo.svg)
- Favicon (SVG): [public/favicon.svg](public/favicon.svg)

### Color palette

| Role | Name | Hex |
|---|---|---|
| Primary | Deep Ink | `#17342F` |
| Secondary | Muted Pine | `#42665D` |
| Accent | Warm Brass | `#C38A45` |
| Background | Warm Ivory | `#F7F5EF` |
| Surface | White | `#FFFFFF` |
| Text | Charcoal | `#202824` |
| Muted text | Muted Slate | `#52615B` |
| Border | Soft Border | `#D9DED8` |
| Error | Error Red | `#A52E2E` |

### Typography

- Headings: **DM Serif Display**
- Body text and UI: **DM Sans**
- Fallbacks: Georgia, Arial, and system sans-serif

## Features

- Dutch and English localized pages with a language switch
- Responsive layouts for mobile, tablet, and desktop
- Property inquiry form with Netlify Forms submission handling
- Localized content, navigation, and legal-information pages
- Sitemap and robots.txt

## Tech stack

- Astro
- TypeScript
- CSS
- Netlify (hosting and form handling)

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Project documentation

Additional planning, technical, design-system, and QA notes are available in the `docs/` directory.
