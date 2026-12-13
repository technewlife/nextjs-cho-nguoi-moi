"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { addLocalPost, deleteLocalPost, toggleLocalLike } from "@/lib/db";

export type FormState = {
  errors?: { title?: string; body?: string };
  values?: { title: string; body: string };
};

export async function createPost(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login"); // kiểm tra lại ở server

  const title = String(formData.get("title")).trim();
  const body = String(formData.get("body")).trim();

  const errors: FormState["errors"] = {};
  if (title.length < 5) errors.title = "Tiêu đề cần ít nhất 5 ký tự.";
  if (body.length < 20) errors.body = "Nội dung cần ít nhất 20 ký tự.";
  if (errors.title || errors.body) {
    return { errors, values: { title, body } };
  }

  await new Promise((r) => setTimeout(r, 1500)); // giả lập lưu chậm
  const post = await addLocalPost({ title, body, authorId: user.id });
  updateTag("posts");
  redirect(`/blog/${post.id}`);
}

export async function deletePost(id: number) {
  const user = await getCurrentUser();
  if (!user) redirect("/login"); // tab cũ, đã đăng xuất → không cho xóa

  await deleteLocalPost(id, user.id);
  updateTag("posts");
  redirect("/blog");
}

export async function toggleLike(postId: number) {
  const user = await getCurrentUser();
  if (!user) redirect("/login"); // phải đăng nhập mới thích được

  await new Promise((r) => setTimeout(r, 1500)); // giả lập mạng chậm
  await toggleLocalLike(postId, user.id);
  refresh(); // dựng lại dữ liệu của trang đang xem
}
