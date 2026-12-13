import { cacheLife, cacheTag } from "next/cache";
import { readLocalPosts } from "./db";

const API_URL = "https://jsonplaceholder.typicode.com";

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
  createdAt?: Date; // chỉ bài lưu trong database mới có
  authorId?: number | null; // id người viết bài
};

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  const local = await readLocalPosts();
  const res = await fetch(`${API_URL}/posts?_limit=10`);
  const remote: Post[] = await res.json();
  return [...local, ...remote];
}

export async function getPost(id: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("posts");
  const local = (await readLocalPosts()).find((p) => String(p.id) === id);
  if (local) return local;
  const res = await fetch(`${API_URL}/posts/${id}`);
  if (!res.ok) return null;
  return res.json();
}

export type Comment = { id: number; name: string; email: string; body: string };

export async function getComments(postId: string): Promise<Comment[]> {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // giả lập mạng chậm
  const res = await fetch(`${API_URL}/posts/${postId}/comments`);
  return res.json();
}
