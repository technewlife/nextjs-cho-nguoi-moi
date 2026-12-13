"use client";

import { useState } from "react";
import Link from "next/link";

type Item = { id: number; title: string };
type Props = { totalPages: number };

// Nút Xem thêm: trình duyệt gọi /api/posts để lấy trang tiếp theo
export default function LoadMore({ totalPages }: Props) {
  const [items, setItems] = useState<Item[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch(`/api/posts?page=${page + 1}`);
    const data = await res.json();
    setItems([...items, ...data.posts]);
    setPage(data.page);
    setLoading(false);
  }

  return (
    <>
      <ul className="mt-2 space-y-2">
        {items.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`} className="hover:underline">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
      {page < totalPages && (
        <button
          onClick={load}
          disabled={loading}
          className="mt-4 rounded-lg border px-3 py-1 disabled:opacity-50"
        >
          {loading ? "Đang tải..." : "Xem thêm"}
        </button>
      )}
    </>
  );
}
