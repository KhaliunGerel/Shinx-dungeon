import { Router } from "express";
import { DungeonController } from "../controllers/DungeonController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.post("/start", authMiddleware, DungeonController.startDungeon);
router.post("/finish", authMiddleware, DungeonController.finishDungeon);

export default router;
