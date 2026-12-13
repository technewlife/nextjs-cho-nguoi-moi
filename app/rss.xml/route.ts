import { searchPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

// & < > trong tiêu đề làm hỏng XML: đổi sang dạng an toàn
function escapeXml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// GET /rss.xml → 5 bài mới nhất theo chuẩn RSS 2.0
export async function GET() {
  const { posts } = await searchPosts("", 1);
  const items = posts
    .map(
      (p) => `
    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${SITE_URL}/blog/${p.id}</link>
      <pubDate>${p.createdAt.toUTCString()}</pubDate>
    </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog TechNewLife</title>
    <link>${SITE_URL}</link>
    <description>Học Next.js cùng TechNewLife</description>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
