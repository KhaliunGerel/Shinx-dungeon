import { Router } from "express";
import { WalletController } from "../controllers/WalletController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.post("/link", authMiddleware, WalletController.linkWallet);
router.get("/my", authMiddleware, WalletController.myWallets);

export default router;
