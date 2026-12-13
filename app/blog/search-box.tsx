"use client";

import Form from "next/form";
import { useSearchParams } from "next/navigation";

export default function SearchBox() {
  const q = useSearchParams().get("q") ?? "";

  return (
    <Form action="/blog" className="flex gap-2">
      <input
        key={q}
        type="search"
        name="q"
        defaultValue={q}
        placeholder="Tìm bài viết..."
        className="min-w-0 flex-1 rounded-lg border border-zinc-300 px-3 py-2"
      />
      <button className="rounded-lg bg-black px-3 py-2 font-medium text-white">
        Tìm
      </button>
    </Form>
  );
}
