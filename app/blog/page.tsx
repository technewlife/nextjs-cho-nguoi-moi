import Link from "next/link";
import { getPosts } from "@/lib/posts";

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Bài viết mới nhất</h1>
      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`} className="hover:underline">
              {post.id}. {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
