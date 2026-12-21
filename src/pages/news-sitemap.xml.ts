import { getCollection } from 'astro:content';

// Google News sitemap: only articles published in the last two days.
// The site rebuilds on every post (3 per day), so this stays fresh.
// Spec: https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap
export async function GET(context) {
  const twoDaysAgo = Date.now() - 2 * 24 * 60 * 60 * 1000;
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .filter((post) => post.data.pubDate.valueOf() >= twoDaysAgo)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .slice(0, 1000);

  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
     .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

  const urls = posts.map((post) => {
    const loc = new URL(`/blog/${post.id}/`, context.site).href;
    const keywords = [post.data.category, ...post.data.tags].join(', ');
    return `  <url>
    <loc>${esc(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>Car Bhaiya</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${post.data.pubDate.toISOString()}</news:publication_date>
      <news:title>${esc(post.data.title)}</news:title>
      <news:keywords>${esc(keywords)}</news:keywords>
    </news:news>
  </url>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
