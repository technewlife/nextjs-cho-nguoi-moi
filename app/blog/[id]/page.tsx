import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPost, searchPosts } from "@/lib/posts";
import Comments from "./comments";
import BackButton from "./back-button";
import DeleteButton from "./delete-button";
import Likes from "./likes";

export async function generateStaticParams() {
  // dựng sẵn trang cho các bài mới nhất (trang đầu của danh sách)
  const { posts } = await searchPosts("", 1);
  return posts.map((post) => ({ id: String(post.id) }));
}

function formatDate(date: Date) {
  return date.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
}

export default async function PostPage({ params }: PageProps<"/blog/[id]">) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <article>
      <p className="text-sm text-zinc-500">
        <BackButton /> · Bài viết #{post.id}
        {post.createdAt && ` · Đăng lúc ${formatDate(post.createdAt)}`}
      </p>
      <h1 className="mt-2 text-3xl font-bold">{post.title}</h1>
      <p className="mt-6 whitespace-pre-line leading-8">{post.body}</p>

      <Suspense fallback={<p className="mt-6 h-9" />}>
        <Likes postId={post.id} />
      </Suspense>

      <Suspense>
        <DeleteButton postId={post.id} authorId={post.authorId} />
      </Suspense>

      <h2 className="mt-10 mb-4 text-xl font-bold">Bình luận</h2>
      <Suspense fallback={<p className="text-zinc-500">Đang tải bình luận...</p>}>
        <Comments postId={id} />
      </Suspense>
    </article>
  );
}
