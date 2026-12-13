import { desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { posts } from "./schema";
import type { Post } from "./posts";

// Kết nối tới PostgreSQL (địa chỉ nằm trong file .env.local)
const db = drizzle(process.env.DATABASE_URL!);

export async function readLocalPosts(): Promise<Post[]> {
  const rows = await db.select().from(posts).orderBy(desc(posts.id));
  return rows.map((row) => ({ userId: 0, ...row }));
}

export async function addLocalPost(data: { title: string; body: string }) {
  const [post] = await db.insert(posts).values(data).returning();
  return post;
}

export async function deleteLocalPost(id: number) {
  await db.delete(posts).where(eq(posts.id, id));
}
