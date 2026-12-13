// Chỉ chạy ở server: lỡ import vào Client Component là báo lỗi ngay
import "server-only";
import { and, count, desc, eq, ilike } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";
import { comments, likes, posts, users } from "./schema";
import type { Post } from "./posts";

// Kết nối tới PostgreSQL (địa chỉ nằm trong file .env.local)
// logger: true → in mỗi câu SQL ra terminal, để xem Drizzle làm gì
// schema: để Drizzle biết các quan hệ, dùng được db.query … with
const db = drizzle(process.env.DATABASE_URL!, { schema, logger: true });

export const PAGE_SIZE = 5;

// % và _ có nghĩa đặc biệt trong LIKE: thêm \ phía trước để tìm đúng chữ
function escapeLike(text: string) {
  return text.replace(/[\\%_]/g, "\\$&");
}

// Tìm bài theo tiêu đề, chỉ lấy một trang; kèm tổng số bài và số trang
export async function searchLocalPosts(q: string, page: number) {
  const where = q ? ilike(posts.title, `%${escapeLike(q)}%`) : undefined;

  const [{ total }] = await db
    .select({ total: count() })
    .from(posts)
    .where(where);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  // page đến từ URL nên không đáng tin: trang quá lớn thì lấy trang cuối
  const current = Math.min(page, totalPages);

  const rows = await db
    .select()
    .from(posts)
    .where(where)
    .orderBy(desc(posts.id))
    .limit(PAGE_SIZE)
    .offset((current - 1) * PAGE_SIZE);

  return { posts: rows, total, totalPages, page: current };
}

export async function findLocalPost(id: number): Promise<Post | null> {
  const [post] = await db.select().from(posts).where(eq(posts.id, id));
  return post ?? null;
}

// Lấy id và ngày đăng của mọi bài viết để dựng sitemap.xml
export async function findAllPostsForSitemap() {
  return db
    .select({ id: posts.id, createdAt: posts.createdAt })
    .from(posts)
    .orderBy(desc(posts.id));
}

type NewPost = {
  title: string;
  body: string;
  authorId: number;
  cover?: string | null; // tên file ảnh bìa
};

export async function addLocalPost(data: NewPost) {
  const [post] = await db.insert(posts).values(data).returning();
  return post;
}

type PostChanges = { title: string; body: string };

export async function updateLocalPost(
  id: number,
  authorId: number,
  data: PostChanges,
) {
  // chỉ sửa khi đúng id VÀ đúng tác giả; returning: có sửa được không
  const rows = await db
    .update(posts)
    .set(data)
    .where(and(eq(posts.id, id), eq(posts.authorId, authorId)))
    .returning({ id: posts.id });
  return rows.length > 0;
}

export async function deleteLocalPost(id: number, authorId: number) {
  // chỉ xóa khi đúng id VÀ đúng tác giả
  await db
    .delete(posts)
    .where(and(eq(posts.id, id), eq(posts.authorId, authorId)));
}

// ----- Lượt thích -----

// Bài có bao nhiêu lượt thích, và người đang xem đã thích chưa
export async function getLikeInfo(postId: number, userId?: number) {
  const [{ total }] = await db
    .select({ total: count() })
    .from(likes)
    .where(eq(likes.postId, postId));
  const mine = userId
    ? await db
        .select()
        .from(likes)
        .where(and(eq(likes.postId, postId), eq(likes.userId, userId)))
    : [];
  return { count: total, liked: mine.length > 0 };
}

// Đã thích thì bỏ thích, chưa thích thì thêm
export async function toggleLocalLike(postId: number, userId: number) {
  const removed = await db
    .delete(likes)
    .where(and(eq(likes.postId, postId), eq(likes.userId, userId)))
    .returning();
  if (removed.length === 0) {
    await db.insert(likes).values({ postId, userId });
  }
}

// ----- Bình luận -----

// Bình luận của một bài (mới nhất trước), kèm tên người viết
export async function findComments(postId: number) {
  return db.query.comments.findMany({
    where: eq(comments.postId, postId),
    orderBy: desc(comments.id),
    with: { author: { columns: { name: true } } },
  });
}

type NewComment = { postId: number; authorId: number; body: string };

export async function addLocalComment(data: NewComment) {
  await db.insert(comments).values(data);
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
