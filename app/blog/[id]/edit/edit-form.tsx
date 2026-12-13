"use client";

import { useActionState } from "react";
import { updatePost, type FormState } from "../../actions";
import type { Post } from "@/lib/posts";

const init: FormState = {};

export default function EditForm({ post }: { post: Post }) {
  const [state, formAction, pending] = useActionState(updatePost, init);
  const errors = state.errors;

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="id" value={post.id} />
      <input
        name="title"
        defaultValue={state.values?.title ?? post.title}
        className="w-full rounded-lg border border-zinc-300 px-3 py-2"
      />
      {errors?.title && (
        <p className="text-sm text-red-600">{errors.title}</p>
      )}
      <textarea
        name="body"
        rows={4}
        defaultValue={state.values?.body ?? post.body}
        className="w-full rounded-lg border border-zinc-300 px-3 py-2"
      />
      {errors?.body && (
        <p className="text-sm text-red-600">{errors.body}</p>
      )}
      {state.message && <p className="text-red-600">{state.message}</p>}
      <button
        disabled={pending}
        className="rounded-lg bg-black px-5 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Đang lưu..." : "Lưu thay đổi"}
      </button>
    </form>
  );
}
