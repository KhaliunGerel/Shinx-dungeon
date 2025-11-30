import { Request, Response } from "express";
import { BlacksmithService } from "../services/BlacksmithService";

export const BlacksmithController = {
  async upgrade(req: Request, res: Response) {
    const userId = (req as any).userId;
    const { type } = req.body;

    if (!type || !["weapon", "armor"].includes(type)) {
      return res.status(400).json({
        error: "Invalid equipment type. Must be 'weapon' or 'armor'.",
      });
    }

    const result = await BlacksmithService.upgrade(userId, type);

    res.json(result);
  },
};
