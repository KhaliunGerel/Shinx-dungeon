import { Request, Response } from "express";
import { DepositService } from "../services/DepositService";

export const DepositController = {
  async verifyDeposit(req: Request, res: Response) {
    const userId = (req as any).userId;
    const { txHash } = req.body;

    if (!txHash) {
      return res.status(400).json({ error: "txHash required" });
    }

    const result = await DepositService.verifyAndCredit(userId, txHash);

    res.json(result);
  },
};
