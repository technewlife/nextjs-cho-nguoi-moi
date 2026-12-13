import { getPost } from "@/lib/posts";

// GET /api/posts/1045 → một bài viết; không có thì trả về 404
export async function GET(
  _request: Request,
  ctx: RouteContext<"/api/posts/[id]">,
) {
  const { id } = await ctx.params;
  const post = await getPost(id);
  if (!post) {
    return Response.json(
      { error: "Không tìm thấy bài viết" },
      { status: 404 },
    );
  }
  return Response.json(post);
}
