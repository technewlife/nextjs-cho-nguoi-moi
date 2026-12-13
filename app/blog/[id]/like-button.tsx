"use client";

import { useOptimistic, useTransition } from "react";
import { toggleLike } from "../actions";

type Props = { postId: number; count: number; liked: boolean };

export default function LikeButton({ postId, count, liked }: Props) {
  // giá trị "tạm": hiện ngay khi bấm, server trả lời thì về số thật
  const [optimistic, setOptimistic] = useOptimistic({ count, liked });
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      setOptimistic({
        count: optimistic.count + (optimistic.liked ? -1 : 1),
        liked: !optimistic.liked,
      });
      await toggleLike(postId);
    });
  }

  const style = optimistic.liked
    ? "border-red-200 bg-red-50 text-red-600"
    : "border-zinc-300";

  return (
    <button
      onClick={handleClick}
      className={`mt-6 rounded-full border px-4 py-1.5 ${style}`}
    >
      {optimistic.liked ? "♥" : "♡"} {optimistic.count} lượt thích
      {isPending && (
        <span className="ml-2 text-sm text-zinc-400">đang lưu…</span>
      )}
    </button>
  );
}
