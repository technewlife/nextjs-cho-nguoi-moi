import { Suspense } from "react";
import Link from "next/link";
import { searchPosts } from "@/lib/posts";
import Pagination from "./pagination";

type Props = { searchParams: Promise<{ q?: string; page?: string }> };

// Số trang lấy từ URL: chữ, số 0 hay số âm đều quay về trang 1
function parsePage(value?: string) {
  const n = Number.parseInt(value ?? "", 10);
  return Number.isInteger(n) && n > 0 ? n : 1;
}

export default function BlogPage({ searchParams }: Props) {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Bài viết mới nhất</h1>
      <Suspense fallback={<p className="text-zinc-500">Đang tải...</p>}>
        <PostList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function PostList({ searchParams }: Props) {
  const params = await searchParams;
  const q = (params.q ?? "").trim();
  const result = await searchPosts(q, parsePage(params.page));
  const { posts, total, page, totalPages } = result;
  const label = q ? `Tìm thấy ${total} bài cho “${q}”` : `${total} bài viết`;

  return (
    <>
      <p className="mb-4 text-zinc-500">{label}</p>
      {posts.length === 0 && <p>Không có bài nào khớp.</p>}
      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`} className="hover:underline">
              <Highlight text={post.title} q={q} />
            </Link>
          </li>
        ))}
      </ul>
      <Pagination q={q} page={page} totalPages={totalPages} />
    </>
  );
}

// Tô vàng từ khóa trong tiêu đề
function Highlight({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-yellow-200">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}
