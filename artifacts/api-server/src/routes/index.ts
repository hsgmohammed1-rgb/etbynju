import { Router, type IRouter } from "express";
import healthRouter from "./health";
import membersRouter from "./members";
import kingdomsRouter from "./kingdoms";
import leaderboardRouter from "./leaderboard";
import applicationsRouter from "./applications";
import minigamesRouter from "./minigames";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(membersRouter);
router.use(kingdomsRouter);
router.use(leaderboardRouter);
router.use(applicationsRouter);
router.use(minigamesRouter);
router.use(statsRouter);

export default router;
