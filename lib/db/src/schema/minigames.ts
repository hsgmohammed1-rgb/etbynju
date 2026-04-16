import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const minigamesTable = pgTable("minigames", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(),
  reward: text("reward").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  participants: integer("participants").notNull().default(0),
  iconUrl: text("icon_url"),
});

export const insertMinigameSchema = createInsertSchema(minigamesTable).omit({ id: true });
export type InsertMinigame = z.infer<typeof insertMinigameSchema>;
export type Minigame = typeof minigamesTable.$inferSelect;
