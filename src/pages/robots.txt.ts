import type { APIRoute } from 'astro';
import { siteConfig } from '../config';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(siteConfig.domain);
  const sitemap = new URL('/sitemap.xml', base).href;

  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
