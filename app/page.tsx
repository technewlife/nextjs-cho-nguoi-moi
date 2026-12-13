import Link from "next/link";
import { searchPosts } from "@/lib/posts";
import LoadMore from "./load-more";

export default async function Home() {
  // ở server: gọi thẳng hàm lấy dữ liệu, không đi qua API
  const { posts, totalPages } = await searchPosts("", 1);

  return (
    <main>
      <h1 className="mb-6 text-3xl font-bold">Bài mới nhất</h1>
      <ul className="space-y-2">
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`} className="hover:underline">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
      <LoadMore totalPages={totalPages} />
    </main>
  );
}
