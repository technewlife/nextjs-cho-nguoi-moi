import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Post } from "./posts";

// Lưu bài viết vào một file JSON ngay trong dự án (chỉ để học, tập sau dùng database)
const FILE = path.join(process.cwd(), "data", "posts.json");

export async function readLocalPosts(): Promise<Post[]> {
  const text = await readFile(FILE, "utf8");
  return JSON.parse(text);
}

export async function addLocalPost(data: { title: string; body: string }) {
  const posts = await readLocalPosts();
  const id = Math.max(1000, ...posts.map((p) => p.id)) + 1;
  const post: Post = { userId: 0, id, ...data };
  await writeFile(FILE, JSON.stringify([post, ...posts], null, 2));
  return post;
}

export async function deleteLocalPost(id: number) {
  const posts = await readLocalPosts();
  await writeFile(FILE, JSON.stringify(posts.filter((p) => p.id !== id), null, 2));
}
