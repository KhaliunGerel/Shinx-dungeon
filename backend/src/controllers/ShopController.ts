import { Request, Response } from "express";
import { ShopService } from "../services/ShopService";

export const ShopController = {
  async getItems(req: Request, res: Response) {
    const items = await ShopService.getItems();
    res.json(items);
  },

  async buyItem(req: Request, res: Response) {
    const userId = (req as any).userId;
    const { itemId, quantity } = req.body;

    const result = await ShopService.buyItem(userId, itemId, quantity);

    res.json(result);
  },

  async sellCrystals(req: Request, res: Response) {
    const userId = (req as any).userId;
    const { amount } = req.body;

    const result = await ShopService.sellCrystals(userId, amount);

    res.json(result);
  },

  async getPriceHistory(req: Request, res: Response) {
    const { itemId } = req.params;
    const history = await ShopService.getPriceHistory(itemId);
    res.json(history);
  },
};
