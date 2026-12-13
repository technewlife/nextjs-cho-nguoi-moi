import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { Be_Vietnam_Pro } from "next/font/google";
import { BASE_OG, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";
import NavLink from "./nav-link";
import UserMenu from "./user-menu";

// Font làm riêng cho tiếng Việt; Next.js tải về lúc build và tự phục vụ
const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese"],
  weight: ["400", "600", "700"],
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s | TechNewLife",
  },
  description: "Blog học Next.js 16 từ con số 0 cùng TechNewLife",
  openGraph: {
    ...BASE_OG,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-zinc-200">
          <nav className="mx-auto flex max-w-4xl items-center gap-6 px-6 py-4 font-medium">
            {/* public/logo.png → đường dẫn /logo.png */}
            <Image src="/logo.png" alt="TechNewLife" width={32} height={32} />
            <NavLink href="/">Trang chủ</NavLink>
            <NavLink href="/about">Giới thiệu</NavLink>
            <NavLink href="/blog">Blog</NavLink>
            <Suspense>
              <UserMenu />
            </Suspense>
          </nav>
        </header>
        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 py-10">
          {children}
        </div>
        <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500">
          © 2026 TechNewLife
        </footer>
      </body>
    </html>
  );
}
