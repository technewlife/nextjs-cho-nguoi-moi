import Link from "next/link";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <div className="flex gap-10">
      <aside className="w-56 shrink-0 space-y-4">
        <h2 className="text-xl font-bold">Blog</h2>
        <Link
          href="/blog/new"
          className="block rounded-lg bg-black px-3 py-2 text-center font-medium text-white"
        >
          + Viết bài mới
        </Link>
        <input
          type="search"
          placeholder="Tìm bài viết..."
          className="w-full rounded-lg border border-zinc-300 px-3 py-2"
        />
        <p className="text-sm text-zinc-500">
          Sidebar này nằm trong app/blog/layout.tsx
        </p>
      </aside>
      <section className="flex-1">{children}</section>
    </div>
  );
}
