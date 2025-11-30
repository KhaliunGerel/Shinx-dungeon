import { Router } from "express";
import { DepositController } from "../controllers/DepositController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.post("/verify", authMiddleware, DepositController.verifyDeposit);

export default router;
