import type { Metadata } from "next";
import PostForm from "./post-form";

export const metadata: Metadata = {
  title: "Viết bài mới",
  robots: { index: false, follow: false },
};

export default function NewPostPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Viết bài mới</h1>
      <PostForm />
    </div>
  );
}
