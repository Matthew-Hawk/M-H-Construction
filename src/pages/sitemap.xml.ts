import type { APIRoute } from 'astro';
import { services } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const paths = ['/', ...services.map(service => `/${service.slug}/`), '/our-work/', '/about/', '/contact/', '/privacy-policy/'];
  const urls = paths.map(path => `  <url><loc>${new URL(path, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
