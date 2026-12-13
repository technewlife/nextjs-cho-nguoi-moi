import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { getComments } from "@/lib/posts";
import CommentForm from "./comment-form";

export default async function Comments({ postId }: { postId: number }) {
  const user = await getCurrentUser();
  const comments = await getComments(postId);

  return (
    <>
      {user ? (
        <CommentForm postId={postId} />
      ) : (
        <p className="mb-2 text-zinc-500">
          <Link href="/login" className="underline">
            Đăng nhập
          </Link>{" "}
          để bình luận.
        </p>
      )}
      <ul className="space-y-1">
        {comments.map((c) => (
          <li key={c.id}>
            <b>{c.author.name}:</b> {c.body}
          </li>
        ))}
      </ul>
    </>
  );
}
