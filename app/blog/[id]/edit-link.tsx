import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

type Props = { postId: number; authorId?: number | null };

export default async function EditLink({ postId, authorId }: Props) {
  const user = await getCurrentUser();
  if (!user || user.id !== authorId) return null; // chỉ tác giả thấy nút

  return (
    <Link
      href={`/blog/${postId}/edit`}
      className="mt-6 rounded-lg border border-zinc-300 px-4 py-2"
    >
      Sửa bài
    </Link>
  );
}
