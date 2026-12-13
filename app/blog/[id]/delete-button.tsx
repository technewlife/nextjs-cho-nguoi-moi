import { getCurrentUser } from "@/lib/auth";
import { deletePost } from "../actions";

type Props = { postId: number; authorId?: number | null };

export default async function DeleteButton({ postId, authorId }: Props) {
  const user = await getCurrentUser();
  if (!user || user.id !== authorId) return null; // chỉ tác giả mới thấy nút

  return (
    <form action={deletePost.bind(null, postId)} className="mt-6">
      <button className="rounded-lg border border-red-300 px-4 py-2 text-red-600">
        Xóa bài
      </button>
    </form>
  );
}
