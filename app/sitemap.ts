import type { MetadataRoute } from "next";
import { getAllPostIds } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPostIds();
  const latest = posts[0]?.createdAt;

  return [
    { url: SITE_URL, lastModified: latest, priority: 1 },
    { url: `${SITE_URL}/about`, priority: 0.8 },
    { url: `${SITE_URL}/blog`, lastModified: latest, priority: 0.9 },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.id}`,
      lastModified: post.createdAt,
      priority: 0.7,
    })),
  ];
}
