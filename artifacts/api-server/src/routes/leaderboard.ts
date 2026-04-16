import { Router, type IRouter } from "express";
import { desc } from "drizzle-orm";
import { db, membersTable, kingdomsTable } from "@workspace/db";
import {
  GetLeaderboardQueryParams,
  GetLeaderboardResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/leaderboard", async (req, res): Promise<void> => {
  const query = GetLeaderboardQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const limit = query.data.limit ?? 50;

  const members = await db
    .select({
      id: membersTable.id,
      username: membersTable.username,
      displayName: membersTable.displayName,
      avatarUrl: membersTable.avatarUrl,
      kingdomId: membersTable.kingdomId,
      points: membersTable.points,
      rank: membersTable.rank,
      role: membersTable.role,
    })
    .from(membersTable)
    .orderBy(desc(membersTable.points))
    .limit(limit);

  const kingdoms = await db.select().from(kingdomsTable);
  const kingdomMap = new Map(kingdoms.map((k) => [k.id, k.name]));

  const entries = members.map((m, index) => ({
    rank: index + 1,
    memberId: m.id,
    username: m.username,
    displayName: m.displayName,
    avatarUrl: m.avatarUrl ?? null,
    kingdomName: m.kingdomId ? (kingdomMap.get(m.kingdomId) ?? null) : null,
    points: m.points,
    wins: Math.floor(m.points / 100),
    role: m.role,
  }));

  res.json(GetLeaderboardResponse.parse(entries));
});

export default router;
