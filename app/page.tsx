import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Xin chào Next.js!</h1>
      <p className="text-lg text-zinc-600">Đây là trang web đầu tiên của mình.</p>
      <Link href="/about" className="text-blue-600 underline">
        Xem trang Giới thiệu
      </Link>
    </main>
  );
}
