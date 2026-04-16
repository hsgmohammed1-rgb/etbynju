import { Router, type IRouter } from "express";
import { desc } from "drizzle-orm";
import { db, applicationsTable } from "@workspace/db";
import {
  ListApplicationsResponse,
  SubmitApplicationBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/applications", async (_req, res): Promise<void> => {
  const apps = await db
    .select()
    .from(applicationsTable)
    .orderBy(desc(applicationsTable.submittedAt));

  res.json(ListApplicationsResponse.parse(apps));
});

router.post("/applications", async (req, res): Promise<void> => {
  const parsed = SubmitApplicationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [app] = await db
    .insert(applicationsTable)
    .values({ ...parsed.data, status: "pending" })
    .returning();

  res.status(201).json(app);
});

export default router;
