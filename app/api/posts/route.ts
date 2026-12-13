import { headers } from "next/headers";
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { addLocalPost } from "@/lib/db";
import { parsePage, searchPosts } from "@/lib/posts";

// GET /api/posts?q=next&page=2 → danh sách bài dạng JSON
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const q = (params.get("q") ?? "").trim();
  const result = await searchPosts(q, parsePage(params.get("page")));

  // chỉ trả những gì người gọi cần
  return Response.json({
    page: result.page,
    totalPages: result.totalPages,
    total: result.total,
    posts: result.posts.map((p) => ({ id: p.id, title: p.title })),
  });
}

// POST /api/posts: ứng dụng khác đăng bài, phải gửi kèm khóa API
export async function POST(request: NextRequest) {
  const token = process.env.API_TOKEN;
  const auth = (await headers()).get("authorization");
  if (!token || auth !== `Bearer ${token}`) {
    return Response.json({ error: "Sai khóa API" }, { status: 401 });
  }

  const data = await request.json();
  const title = String(data.title ?? "").trim();
  const body = String(data.body ?? "").trim();
  if (title.length < 5 || body.length < 20) {
    return Response.json(
      { error: "Tiêu đề hoặc nội dung quá ngắn" },
      { status: 400 },
    );
  }

  // khóa API này là của Thanh (người dùng số 1)
  const post = await addLocalPost({ title, body, authorId: 1 });
  revalidateTag("posts", "max");
  return Response.json({ id: post.id }, { status: 201 });
}
