import type { APIRoute } from 'astro';
import { routePaths } from '../content/site';

export const prerender = false;

export const GET: APIRoute = ({ request, site }) => {
  const origin = site ?? new URL(request.url);
  const urls = Object.values(routePaths).flatMap((locale) => Object.values(locale));
  const entries = urls.map((path) => `  <url><loc>${new URL(path, origin).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
};
