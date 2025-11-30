import { Router } from "express";
import { ShopController } from "../controllers/ShopController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/items", authMiddleware, ShopController.getItems);
router.post("/buy", authMiddleware, ShopController.buyItem);
router.post("/sell/crystal", authMiddleware, ShopController.sellCrystals);
router.get(
  "/price-history/:itemId",
  authMiddleware,
  ShopController.getPriceHistory
);

export default router;
