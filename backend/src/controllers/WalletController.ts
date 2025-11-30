import { Request, Response } from "express";
import { WalletService } from "../services/WalletService";

export const WalletController = {
  async linkWallet(req: Request, res: Response) {
    const userId = (req as any).userId;
    const { walletAddress } = req.body;

    if (!walletAddress) {
      return res.status(400).json({ error: "walletAddress required" });
    }

    const result = await WalletService.linkWallet(userId, walletAddress);

    res.json(result);
  },

  async myWallets(req: Request, res: Response) {
    const userId = (req as any).userId;
    const wallets = await WalletService.getUserWallets(userId);
    res.json(wallets);
  },
};
