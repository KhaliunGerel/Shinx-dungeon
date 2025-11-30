import { Router } from "express";
import { BlacksmithController } from "../controllers/BlacksmithController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.post("/upgrade", authMiddleware, BlacksmithController.upgrade);

export default router;
