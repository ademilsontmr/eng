import { site } from '../data/site';

// The usual address of the sitemap. It points to the list of pages that @astrojs/sitemap writes.
export const GET = () =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${new URL('sitemap-0.xml', site.url)}</loc></sitemap></sitemapindex>`);
