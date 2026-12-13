import Link from "next/link";

type Props = { q: string; page: number; totalPages: number };

export default function Pagination({ q, page, totalPages }: Props) {
  if (totalPages <= 1) return null;

  // giữ nguyên từ khóa q khi đổi trang
  const href = (p: number) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    params.set("page", String(p));
    return `/blog?${params}`;
  };

  return (
    <nav className="mt-8 flex items-center gap-4">
      <Step href={page > 1 ? href(page - 1) : null}>← Trước</Step>
      <span className="text-zinc-500">
        Trang {page} / {totalPages}
      </span>
      <Step href={page < totalPages ? href(page + 1) : null}>Sau →</Step>
    </nav>
  );
}

type StepProps = { href: string | null; children: React.ReactNode };

function Step({ href, children }: StepProps) {
  const style = "rounded-lg border px-3 py-1";
  if (!href) {
    return (
      <span className={`${style} border-zinc-200 text-zinc-300`}>
        {children}
      </span>
    );
  }
  return (
    <Link href={href} className={`${style} border-zinc-300 hover:bg-zinc-100`}>
      {children}
    </Link>
  );
}
