import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

// Bảng users: mỗi dòng là một tài khoản
export const users = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: text().notNull(),
  email: text().notNull().unique(),
  password: text().notNull(), // mật khẩu đã băm, không bao giờ lưu bản gốc
});

// Bảng posts trong PostgreSQL: mỗi dòng là một bài viết
export const posts = pgTable("posts", {
  id: integer().primaryKey().generatedAlwaysAsIdentity({ startWith: 1001 }),
  title: text().notNull(),
  body: text().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  authorId: integer("author_id").references(() => users.id),
});
