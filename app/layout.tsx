import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import UserMenu from "./user-menu";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My App",
  description: "Học Next.js cùng TechNewLife",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-zinc-200">
          <nav className="mx-auto flex max-w-4xl gap-6 px-6 py-4 font-medium">
            <Link href="/">Trang chủ</Link>
            <Link href="/about">Giới thiệu</Link>
            <Link href="/blog">Blog</Link>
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
