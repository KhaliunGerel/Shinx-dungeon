import { Router } from "express";
import { LootboxController } from "../controllers/LootboxController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.post("/open", authMiddleware, LootboxController.open);

export default router;
