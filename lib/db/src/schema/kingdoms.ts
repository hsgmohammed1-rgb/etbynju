import { pgTable, text, serial, integer, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const kingdomsTable = pgTable("kingdoms", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  color: text("color").notNull(),
  emblemUrl: text("emblem_url"),
  leaderId: integer("leader_id"),
  leaderName: text("leader_name"),
  memberCount: integer("member_count").notNull().default(0),
  power: integer("power").notNull().default(0),
  territory: text("territory").notNull(),
  mapX: real("map_x").notNull().default(0),
  mapY: real("map_y").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertKingdomSchema = createInsertSchema(kingdomsTable).omit({ id: true, createdAt: true });
export type InsertKingdom = z.infer<typeof insertKingdomSchema>;
export type Kingdom = typeof kingdomsTable.$inferSelect;
