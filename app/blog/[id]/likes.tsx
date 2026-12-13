import { connection } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getLikeInfo } from "@/lib/db";
import LikeButton from "./like-button";

// Server Component: lấy dữ liệu, rồi giao cho nút bấm ở trình duyệt
export default async function Likes({ postId }: { postId: number }) {
  await connection(); // lượt thích đổi liên tục: chỉ đọc khi có người xem
  const user = await getCurrentUser();
  const { count, liked } = await getLikeInfo(postId, user?.id);

  return <LikeButton postId={postId} count={count} liked={liked} />;
}
