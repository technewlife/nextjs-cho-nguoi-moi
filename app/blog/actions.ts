"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { addLocalPost, deleteLocalPost } from "@/lib/db";

export type FormState = {
  errors?: { title?: string; body?: string };
  values?: { title: string; body: string };
};

export async function createPost(prevState: FormState, formData: FormData): Promise<FormState> {
  const title = String(formData.get("title")).trim();
  const body = String(formData.get("body")).trim();

  const errors: FormState["errors"] = {};
  if (title.length < 5) errors.title = "Tiêu đề cần ít nhất 5 ký tự.";
  if (body.length < 20) errors.body = "Nội dung cần ít nhất 20 ký tự.";
  if (errors.title || errors.body) {
    return { errors, values: { title, body } };
  }

  await new Promise((resolve) => setTimeout(resolve, 1500)); // giả lập lưu chậm
  const post = await addLocalPost({ title, body });
  updateTag("posts");
  redirect(`/blog/${post.id}`);
}

export async function deletePost(id: number) {
  await deleteLocalPost(id);
  updateTag("posts");
  redirect("/blog");
}
