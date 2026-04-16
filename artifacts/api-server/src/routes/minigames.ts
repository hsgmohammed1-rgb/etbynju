import { Router, type IRouter } from "express";
import { db, minigamesTable } from "@workspace/db";
import { ListMinigamesResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/minigames", async (_req, res): Promise<void> => {
  const games = await db.select().from(minigamesTable);
  res.json(ListMinigamesResponse.parse(games));
});

export default router;
