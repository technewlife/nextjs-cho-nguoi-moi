"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { href: string; children: React.ReactNode };

// Link trên menu: gạch chân khi đang ở trang đó (hoặc trang con)
export default function NavLink(props: Props) {
  // URL chưa biết lúc build (vd /blog/123/edit): hiện link thường trước
  const plain = (
    <Link href={props.href} className="text-zinc-500">
      {props.children}
    </Link>
  );
  return (
    <Suspense fallback={plain}>
      <ActiveLink {...props} />
    </Suspense>
  );
}

function ActiveLink({ href, children }: Props) {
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
