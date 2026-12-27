import { hasRealDomain, site } from '../data/site';

export const GET = () =>
  new Response(
    hasRealDomain
      ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site.url)}\n`
      : 'User-agent: *\nDisallow: /\n',
  );
