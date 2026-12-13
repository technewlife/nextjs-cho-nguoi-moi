import { cacheLife, cacheTag } from "next/cache";
import { findLocalPost, searchLocalPosts } from "./db";

const API_URL = "https://jsonplaceholder.typicode.com";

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

export type Comment = { id: number; name: string; email: string; body: string };

export async function getComments(postId: string): Promise<Comment[]> {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // giả lập mạng chậm
  const res = await fetch(`${API_URL}/posts/${postId}/comments`);
  return res.json();
}
