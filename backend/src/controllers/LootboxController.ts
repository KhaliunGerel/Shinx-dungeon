import { Request, Response } from "express";
import { LootboxService } from "../services/LootboxService";

export const LootboxController = {
  async open(req: Request, res: Response) {
    const userId = (req as any).userId;
    const { lootboxId } = req.body;

    if (!lootboxId) {
      return res.status(400).json({ error: "lootboxId is required" });
    }

    const result = await LootboxService.openLootbox(userId, lootboxId);

    res.json(result);
  },
};
