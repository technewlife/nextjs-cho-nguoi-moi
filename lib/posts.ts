import { cacheLife, cacheTag } from "next/cache";
import { findComments, findLocalPost, searchLocalPosts } from "./db";


export type Post = {
  id: number;
  title: string;
  body: string;
  createdAt: Date;
  authorId: number | null; // id người viết bài
};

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

// Bình luận lấy từ database (Tập 9), cache theo từng bài
export async function getComments(postId: number) {
  "use cache";
  cacheLife("hours");
  cacheTag(`comments-${postId}`);
  return findComments(postId);
}
