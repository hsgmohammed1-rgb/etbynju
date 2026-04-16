import { Router, type IRouter } from "express";
import { desc, eq, inArray } from "drizzle-orm";
import { db, membersTable } from "@workspace/db";
import {
  ListMembersQueryParams,
  ListMembersResponse,
  CreateMemberBody,
  ListTopAdminsResponse,
  ListTopMembersResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/members", async (req, res): Promise<void> => {
  const query = ListMembersQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const { role, limit = 50, offset = 0 } = query.data;

  let dbQuery = db.select().from(membersTable).$dynamic();

  if (role) {
    dbQuery = dbQuery.where(eq(membersTable.role, role));
  }

  const members = await dbQuery
    .orderBy(desc(membersTable.points))
    .limit(limit)
    .offset(offset);

  res.json(ListMembersResponse.parse(members));
});

router.post("/members", async (req, res): Promise<void> => {
  const parsed = CreateMemberBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [member] = await db.insert(membersTable).values(parsed.data).returning();
  res.status(201).json(member);
});

router.get("/members/top-admins", async (_req, res): Promise<void> => {
  const admins = await db
    .select()
    .from(membersTable)
    .where(inArray(membersTable.role, ["admin", "moderator"]))
    .orderBy(desc(membersTable.points))
    .limit(10);

  res.json(ListTopAdminsResponse.parse(admins));
});

router.get("/members/top-members", async (_req, res): Promise<void> => {
  const members = await db
    .select()
    .from(membersTable)
    .where(eq(membersTable.role, "member"))
    .orderBy(desc(membersTable.points))
    .limit(10);

  res.json(ListTopMembersResponse.parse(members));
});

export default router;
