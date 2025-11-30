import { Request, Response } from "express";
import { DungeonService } from "../services/DungeonService";

export const DungeonController = {
  async startDungeon(req: Request, res: Response) {
    const userId = (req as any).userId;
    const { level } = req.body;

    const run = await DungeonService.startDungeon(userId, level);
    res.json(run);
  },

  async finishDungeon(req: Request, res: Response) {
    const userId = (req as any).userId;

    const { runId, success, crystalsEarned, runtimeSeconds, itemsUsed } =
      req.body;

    const result = await DungeonService.finishDungeon(
      userId,
      runId,
      success,
      crystalsEarned,
      runtimeSeconds,
      itemsUsed
    );

    res.json(result);
  },
};
