import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "Trang giới thiệu blog học Next.js của TechNewLife.",
};

export default function About() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Giới thiệu</h1>
      <p className="text-lg text-zinc-600">
        Trang này nằm trong thư mục app/about.
      </p>
    </main>
  );
}
