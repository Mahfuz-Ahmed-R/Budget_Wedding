import { fetchAllArticles, SITE_URL } from "@/lib/supabase";

export const revalidate = 300;

function escXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const articles = await fetchAllArticles();
  const itemsXml = articles
    .map((a) => {
      const link = `${SITE_URL}/idea/${a.slug}`;
      const pubDate = a.created_at ? new Date(a.created_at).toUTCString() : new Date().toUTCString();
      const mediaXml = a.img
        ? `\n      <enclosure url="${escXml(a.img)}" type="image/jpeg" />\n      <media:content url="${escXml(a.img)}" medium="image" />`
        : "";
      return `    <item>
      <title>${escXml(a.title)}</title>
      <link>${escXml(link)}</link>
      <guid isPermaLink="true">${escXml(link)}</guid>
      <description>${escXml(a.excerpt)}</description>
      <category>${escXml(a.cat)}</category>
      <pubDate>${escXml(pubDate)}</pubDate>${mediaXml}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>The Budget Wedding — Beautiful Weddings on a Real Budget</title>
    <link>${escXml(SITE_URL)}</link>
    <description>Real wedding budget breakdowns, DIY decor tutorials, and practical planning guides.</description>
    <language>en-us</language>
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
