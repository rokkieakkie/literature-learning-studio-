import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const materialMemos = sqliteTable("material_memos", {
  id: text("id").primaryKey(),
  content: text("content").notNull(),
  revision: integer("revision").notNull(),
  updatedAt: text("updated_at").notNull(),
});
