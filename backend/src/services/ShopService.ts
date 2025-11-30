import { ShopModel } from "../models/ShopModel";

export const ShopService = {
  async getItems() {
    return ShopModel.getAll();
  },

  async buyItem(userId: string, itemId: string, quantity: number) {
    if (!quantity || quantity < 1) {
      throw new Error("Invalid quantity");
    }

    const item = await ShopModel.findById(itemId);

    if (!item) {
      throw new Error("Item not found");
    }

    if (item.current_stock < quantity) {
      throw new Error("Not enough stock");
    }

    await ShopModel.buy(userId, itemId, quantity, item.dynamic_price);

    return { success: true };
  },

  async sellCrystals(userId: string, amount: number) {
    if (!amount || amount <= 0) {
      throw new Error("Invalid amount");
    }

    await ShopModel.sellCrystals(userId, amount);

    return { success: true };
  },

  async getPriceHistory(itemId: string) {
    return ShopModel.getPriceHistory(itemId);
  },
};
