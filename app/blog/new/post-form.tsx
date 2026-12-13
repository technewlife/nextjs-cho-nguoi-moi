"use client";

import { useActionState } from "react";
import { createPost, type FormState } from "../actions";

const initialState: FormState = {};

export default function PostForm() {
  const [state, formAction, pending] = useActionState(createPost, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <input
          name="title"
          placeholder="Tiêu đề"
          defaultValue={state.values?.title}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2"
        />
        {state.errors?.title && (
          <p className="mt-1 text-sm text-red-600">{state.errors.title}</p>
        )}
      </div>
      <div>
        <textarea
          name="body"
          placeholder="Nội dung"
          rows={6}
          defaultValue={state.values?.body}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2"
        />
        {state.errors?.body && (
          <p className="mt-1 text-sm text-red-600">{state.errors.body}</p>
        )}
      </div>
      <div>
        <p className="mb-1 text-sm text-zinc-600">Ảnh bìa (không bắt buộc)</p>
        <input
          name="cover"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="text-sm"
        />
        {state.errors?.cover && (
          <p className="mt-1 text-sm text-red-600">{state.errors.cover}</p>
        )}
      </div>
      <button
        disabled={pending}
        className="rounded-lg bg-black px-5 py-2 font-medium text-white disabled:opacity-50"
      >
        {pending ? "Đang đăng..." : "Đăng bài"}
      </button>
    </form>
  );
}
