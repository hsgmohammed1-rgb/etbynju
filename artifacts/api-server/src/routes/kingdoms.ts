import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, kingdomsTable } from "@workspace/db";
import {
  ListKingdomsResponse,
  CreateKingdomBody,
  GetKingdomParams,
  GetKingdomResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/kingdoms", async (_req, res): Promise<void> => {
  const kingdoms = await db
    .select()
    .from(kingdomsTable)
    .orderBy(desc(kingdomsTable.power));

  res.json(ListKingdomsResponse.parse(kingdoms));
});

router.post("/kingdoms", async (req, res): Promise<void> => {
  const parsed = CreateKingdomBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [kingdom] = await db.insert(kingdomsTable).values(parsed.data).returning();
  res.status(201).json(kingdom);
});

router.get("/kingdoms/:id", async (req, res): Promise<void> => {
  const params = GetKingdomParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [kingdom] = await db
    .select()
    .from(kingdomsTable)
    .where(eq(kingdomsTable.id, params.data.id));

  if (!kingdom) {
    res.status(404).json({ error: "Kingdom not found" });
    return;
  }

  res.json(GetKingdomResponse.parse(kingdom));
});

export default router;
