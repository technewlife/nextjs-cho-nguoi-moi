import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPost, searchPosts } from "@/lib/posts";
import { BASE_OG } from "@/lib/site";
import Comments from "./comments";
import BackButton from "./back-button";
import DeleteButton from "./delete-button";
import EditLink from "./edit-link";
import Likes from "./likes";

export async function generateStaticParams() {
  // dựng sẵn trang cho các bài mới nhất (trang đầu của danh sách)
  const { posts } = await searchPosts("", 1);
  return posts.map((post) => ({ id: String(post.id) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[id]">): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: "Không tìm thấy bài viết" };

  const desc = post.body.replace(/\s+/g, " ").slice(0, 155);
  return {
    title: post.title,
    description: desc,
    alternates: { canonical: `/blog/${post.id}` },
    openGraph: {
      ...BASE_OG,
      type: "article",
      title: post.title,
      description: desc,
      publishedTime: post.createdAt.toISOString(),
    },
  };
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
      {post.cover && (
        // khung giữ chỗ đúng tỉ lệ 1200×630, ảnh lấp đầy khung (fill)
        <div className="relative mt-4 aspect-[1200/630] rounded-lg bg-zinc-100">
          <Image
            src={`/uploads/${post.cover}`}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 640px"
            className="rounded-lg object-cover"
            preload
          />
        </div>
      )}
      <p className="mt-6 whitespace-pre-line leading-8">{post.body}</p>

      <div className="flex gap-3">
        <Suspense fallback={<p className="mt-6 h-9" />}>
          <Likes postId={post.id} />
        </Suspense>
        <Suspense>
          <EditLink postId={post.id} authorId={post.authorId} />
        </Suspense>
        <Suspense>
          <DeleteButton postId={post.id} authorId={post.authorId} />
        </Suspense>
      </div>

      <h2 className="mt-6 mb-2 text-xl font-bold">Bình luận</h2>
      <Suspense fallback={<p className="text-zinc-500">Đang tải bình luận...</p>}>
        <Comments postId={post.id} />
      </Suspense>
    </article>
  );
}
