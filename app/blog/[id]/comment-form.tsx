"use client";

import { useActionState } from "react";
import { addComment } from "../actions";

export default function CommentForm({ postId }: { postId: number }) {
  const [state, formAction, pending] = useActionState(addComment, {});

  return (
    <form action={formAction} className="mb-2">
      <input type="hidden" name="postId" value={postId} />
      <div className="flex gap-2">
        <input
          name="body"
          placeholder="Viết bình luận…"
          defaultValue={state.body}
          className="flex-1 rounded-lg border border-zinc-300 px-3 py-2"
        />
        <button
          disabled={pending}
          className="rounded-lg bg-black px-4 text-white disabled:opacity-50"
        >
          {pending ? "Đang gửi…" : "Gửi"}
        </button>
      </div>
      {state.error && (
        <p className="mt-1 text-sm text-red-600">{state.error}</p>
      )}
    </form>
  );
}
