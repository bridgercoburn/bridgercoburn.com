import site from '../site';

// Search engines are kept out until site.launched is true in src/site.ts.
export const GET = () =>
  new Response(site.launched ? `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap-index.xml\n` : 'User-agent: *\nDisallow: /\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
