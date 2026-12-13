import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getPost } from "@/lib/posts";
import EditForm from "./edit-form";

export const metadata: Metadata = {
  title: "Sửa bài viết",
  robots: { index: false, follow: false },
};

type Props = PageProps<"/blog/[id]/edit">;

export default async function EditPage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  const user = await getCurrentUser();
  if (!user) redirect("/login");
  // không phải tác giả: coi như trang này không tồn tại
  if (post.authorId !== user.id) notFound();

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Sửa bài viết</h1>
      <EditForm post={post} />
    </div>
  );
}
