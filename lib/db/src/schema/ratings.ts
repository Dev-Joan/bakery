import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { menuItemsTable } from "./menu-items";

export const ratingsTable = pgTable("ratings", {
  id: serial("id").primaryKey(),
  menuItemId: integer("menu_item_id").references(() => menuItemsTable.id).notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  reviewerName: text("reviewer_name"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertRatingSchema = createInsertSchema(ratingsTable).omit({ id: true, createdAt: true });
export type InsertRating = z.infer<typeof insertRatingSchema>;
export type Rating = typeof ratingsTable.$inferSelect;
