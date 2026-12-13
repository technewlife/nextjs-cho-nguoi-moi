"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { href: string; children: React.ReactNode };

// Link trên menu: gạch chân khi đang ở trang đó (hoặc trang con)
export default function NavLink({ href, children }: Props) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

  const style = active
    ? "text-black underline underline-offset-8"
    : "text-zinc-500";

  return (
    <Link href={href} className={style}>
      {children}
    </Link>
  );
}
