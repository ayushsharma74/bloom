import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const bouquets = sqliteTable("bouquets", {
  id: text("id").primaryKey(),
  flowers: text("flowers").notNull(),
  arrangement: text("arrangement").notNull(),
  wrapping: text("wrapping").notNull(),
  themeId: text("theme_id").notNull(),
  letter: text("letter"),
  recipientName: text("recipient_name"),
  senderName: text("sender_name"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});

export type Bouquet = typeof bouquets.$inferSelect;
export type NewBouquet = typeof bouquets.$inferInsert;
