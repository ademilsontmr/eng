// Provisional identity: name and domain are still to be decided.
// Everything on the site reads them from here.
export const site = {
  name: 'Engineering Portal',
  tagline: 'Engineering, Technology and the Future of Innovation.',
  url: 'https://example.com',
  description:
    'Clear explanations of engineering, artificial intelligence, clean energy, electric vehicles, robotics and the software behind them.',
};

/** While the domain is the placeholder, robots.txt blocks search engines. */
export const hasRealDomain = new URL(site.url).hostname !== 'example.com';

export const PAGE_SIZE = 12;
