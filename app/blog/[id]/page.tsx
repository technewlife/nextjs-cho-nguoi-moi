import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/posts";
import Comments from "./comments";
import { deletePost } from "../actions";

export async function generateStaticParams() {
  const posts = await getPosts();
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
        Bài viết #{post.id}
        {post.createdAt && ` · Đăng lúc ${formatDate(post.createdAt)}`}
      </p>
      <h1 className="mt-2 text-3xl font-bold">{post.title}</h1>
      <p className="mt-6 whitespace-pre-line leading-8">{post.body}</p>

      {post.id > 1000 && (
        <form action={deletePost.bind(null, post.id)} className="mt-6">
          <button className="rounded-lg border border-red-300 px-4 py-2 text-red-600">
            Xóa bài
          </button>
        </form>
      )}

      <h2 className="mt-10 mb-4 text-xl font-bold">Bình luận</h2>
      <Suspense fallback={<p className="text-zinc-500">Đang tải bình luận...</p>}>
        <Comments postId={id} />
      </Suspense>
    </article>
  );
}
