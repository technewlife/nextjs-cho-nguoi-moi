import { relations } from "drizzle-orm";
import {
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

// Bảng users: mỗi dòng là một tài khoản
export const users = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: text().notNull(),
  email: text().notNull().unique(),
  password: text().notNull(), // mật khẩu đã băm, không lưu bản gốc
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
  cover: text(), // tên file ảnh bìa (Tập 11), có thể để trống
});

// Bảng likes: mỗi dòng là "người dùng X thích bài Y"
export const likes = pgTable(
  "likes",
  {
    postId: integer("post_id")
      .notNull()
      .references(() => posts.id, { onDelete: "cascade" }),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
  },
  // khóa chính gồm 2 cột: mỗi người chỉ thích một bài một lần
  (t) => [primaryKey({ columns: [t.postId, t.userId] })],
);

// Bảng comments: mỗi bình luận thuộc về MỘT bài và MỘT người viết
export const comments = pgTable("comments", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  postId: integer("post_id")
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
  authorId: integer("author_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  body: text().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Quan hệ nhiều-một: nhiều bình luận → một người viết
export const commentsRelations = relations(comments, ({ one }) => ({
  author: one(users, {
    fields: [comments.authorId],
    references: [users.id],
  }),
}));
