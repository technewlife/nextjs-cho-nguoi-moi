import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

// Bảng posts trong PostgreSQL: mỗi dòng là một bài viết
export const posts = pgTable("posts", {
  id: integer().primaryKey().generatedAlwaysAsIdentity({ startWith: 1001 }),
  title: text().notNull(),
  body: text().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
