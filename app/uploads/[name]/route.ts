import { readFile } from "node:fs/promises";
import path from "node:path";
import { UPLOAD_DIR } from "@/lib/uploads";

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

// GET /uploads/abc.jpg → đọc file trong thư mục uploads/
export async function GET(
  _request: Request,
  ctx: RouteContext<"/uploads/[name]">,
) {
  const { name } = await ctx.params;
  // chỉ nhận tên file đơn giản: chặn "../" đọc lén file khác
  const ext = name.match(/^[\w-]+\.(jpg|png|webp)$/)?.[1];
  if (!ext) {
    return new Response("Không tìm thấy ảnh", { status: 404 });
  }
  try {
    const bytes = await readFile(path.join(UPLOAD_DIR, name));
    return new Response(bytes, {
      headers: {
        "Content-Type": TYPES[ext],
        // tên file ngẫu nhiên, không bao giờ đổi: cho trình duyệt nhớ lâu
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Không tìm thấy ảnh", { status: 404 });
  }
}
