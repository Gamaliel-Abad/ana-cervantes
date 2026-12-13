import type { APIRoute } from 'astro';
import { siteConfig } from '../config';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(siteConfig.domain);
  const loc = new URL('/', base).href;
  const lastmod = new Date().toISOString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
