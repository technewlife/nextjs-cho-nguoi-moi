import { cacheLife, cacheTag } from "next/cache";
import {
  findAllPostsForSitemap,
  findComments,
  findLocalPost,
  searchLocalPosts,
} from "./db";

export type Post = {
  id: number;
  title: string;
  body: string;
  createdAt: Date;
  authorId: number | null; // id người viết bài
  cover: string | null; // tên file ảnh bìa
};

// Số trang lấy từ URL: chữ, số 0 hay số âm đều quay về trang 1
export function parsePage(value?: string | null) {
  const n = Number.parseInt(value ?? "", 10);
  return Number.isInteger(n) && n > 0 ? n : 1;
}

export async function searchPosts(q: string, page: number) {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  return searchLocalPosts(q, page);
}

export async function getPost(id: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  const postId = Number(id);
  return Number.isInteger(postId) ? findLocalPost(postId) : null;
}

// Danh sách id và ngày đăng cho sitemap.xml, tự làm mới theo thẻ posts
export async function getAllPostIds() {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  return findAllPostsForSitemap();
}

// Bình luận lấy từ database (Tập 9), cache theo từng bài
export async function getComments(postId: number) {
  "use cache";
  cacheLife("hours");
  cacheTag(`comments-${postId}`);
  return findComments(postId);
}
