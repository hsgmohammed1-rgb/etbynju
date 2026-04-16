import { Router, type IRouter } from "express";
import { eq, count, desc } from "drizzle-orm";
import { db, membersTable, kingdomsTable, applicationsTable, minigamesTable, activityTable } from "@workspace/db";
import {
  GetSummaryStatsResponse,
  GetRecentActivityResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/stats/summary", async (_req, res): Promise<void> => {
  const [memberCountRes] = await db.select({ count: count() }).from(membersTable);
  const [kingdomCountRes] = await db.select({ count: count() }).from(kingdomsTable);
  const [adminCountRes] = await db
    .select({ count: count() })
    .from(membersTable)
    .where(eq(membersTable.role, "admin"));
  const [activeGamesRes] = await db
    .select({ count: count() })
    .from(minigamesTable)
    .where(eq(minigamesTable.isActive, true));
  const [pendingAppsRes] = await db
    .select({ count: count() })
    .from(applicationsTable)
    .where(eq(applicationsTable.status, "pending"));

  const topKingdom = await db
    .select({ name: kingdomsTable.name })
    .from(kingdomsTable)
    .orderBy(desc(kingdomsTable.power))
    .limit(1);

  const topMember = await db
    .select({ displayName: membersTable.displayName })
    .from(membersTable)
    .orderBy(desc(membersTable.points))
    .limit(1);

  const stats = {
    totalMembers: memberCountRes?.count ?? 0,
    totalKingdoms: kingdomCountRes?.count ?? 0,
    totalAdmins: adminCountRes?.count ?? 0,
    activeMinigames: activeGamesRes?.count ?? 0,
    pendingApplications: pendingAppsRes?.count ?? 0,
    topKingdomName: topKingdom[0]?.name ?? null,
    topMemberName: topMember[0]?.displayName ?? null,
  };

  res.json(GetSummaryStatsResponse.parse(stats));
});

router.get("/stats/activity", async (_req, res): Promise<void> => {
  const activity = await db
    .select()
    .from(activityTable)
    .orderBy(desc(activityTable.timestamp))
    .limit(20);

  res.json(GetRecentActivityResponse.parse(activity));
});

export default router;
