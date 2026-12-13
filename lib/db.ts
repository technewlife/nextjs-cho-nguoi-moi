import { and, desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { posts, users } from "./schema";
import type { Post } from "./posts";

// Kết nối tới PostgreSQL (địa chỉ nằm trong file .env.local)
const db = drizzle(process.env.DATABASE_URL!);

export async function readLocalPosts(): Promise<Post[]> {
  const rows = await db.select().from(posts).orderBy(desc(posts.id));
  return rows.map((row) => ({ userId: 0, ...row }));
}

type NewPost = { title: string; body: string; authorId: number };

export async function addLocalPost(data: NewPost) {
  const [post] = await db.insert(posts).values(data).returning();
  return post;
}

export async function deleteLocalPost(id: number, authorId: number) {
  // chỉ xóa khi đúng id VÀ đúng tác giả
  await db
    .delete(posts)
    .where(and(eq(posts.id, id), eq(posts.authorId, authorId)));
}

// ----- Tài khoản người dùng -----

type NewUser = { name: string; email: string; password: string };

export async function createUser(data: NewUser) {
  const [user] = await db
    .insert(users)
    .values(data)
    .returning({ id: users.id });
  return user;
}

export async function findUserByEmail(email: string) {
  const [user] = await db.select().from(users).where(eq(users.email, email));
  return user;
}

export async function findUserById(id: number) {
  const [user] = await db
    .select({ id: users.id, name: users.name }) // không lấy mật khẩu
    .from(users)
    .where(eq(users.id, id));
  return user;
}
