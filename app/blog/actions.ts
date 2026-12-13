"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { checkCover, saveCover } from "@/lib/uploads";
import {
  addLocalComment,
  addLocalPost,
  deleteLocalPost,
  toggleLocalLike,
  updateLocalPost,
} from "@/lib/db";

export type FormState = {
  errors?: { title?: string; body?: string; cover?: string };
  values?: { title: string; body: string };
  message?: string;
};

// Kiểm tra tiêu đề và nội dung: dùng chung cho đăng bài và sửa bài
function checkPost(title: string, body: string) {
  const errors: FormState["errors"] = {};
  if (title.length < 5) errors.title = "Tiêu đề cần ít nhất 5 ký tự.";
  if (body.length < 20) errors.body = "Nội dung cần ít nhất 20 ký tự.";
  return errors.title || errors.body ? errors : null;
}

export async function createPost(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login"); // kiểm tra lại ở server

  const title = String(formData.get("title")).trim();
  const body = String(formData.get("body")).trim();

  const errors = checkPost(title, body);
  if (errors) return { errors, values: { title, body } };

  // ảnh bìa không bắt buộc: chỉ xử lý khi người dùng có chọn file
  const cover = formData.get("cover");
  let coverName: string | null = null;
  if (cover instanceof File && cover.size > 0) {
    const error = checkCover(cover);
    if (error) return { errors: { cover: error }, values: { title, body } };
    coverName = await saveCover(cover);
  }

  await new Promise((r) => setTimeout(r, 1500)); // giả lập lưu chậm
  const post = await addLocalPost({
    title,
    body,
    authorId: user.id,
    cover: coverName,
  });
  updateTag("posts");
  redirect(`/blog/${post.id}`);
}

export async function updatePost(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login"); // phải đăng nhập mới sửa được

  const id = Number(formData.get("id"));
  const title = String(formData.get("title")).trim();
  const body = String(formData.get("body")).trim();
  const errors = checkPost(title, body);
  if (errors) return { errors, values: { title, body } };

  // id đến từ form, ai cũng sửa được: luôn kiểm tra tác giả ở đây
  const ok = await updateLocalPost(id, user.id, { title, body });
  if (!ok) return { message: "Bạn không có quyền sửa bài này." };

  updateTag("posts");
  redirect(`/blog/${id}`);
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

export type CommentState = { error?: string; body?: string };

export async function addComment(
  prevState: CommentState,
  formData: FormData,
): Promise<CommentState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const postId = Number(formData.get("postId"));
  const body = String(formData.get("body")).trim();
  if (body.length < 2) return { error: "Bình luận quá ngắn.", body };

  await addLocalComment({ postId, authorId: user.id, body });
  updateTag(`comments-${postId}`); // làm mới bình luận của bài này
  return {};
}
