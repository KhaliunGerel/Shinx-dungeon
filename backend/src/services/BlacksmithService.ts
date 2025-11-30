import { BlacksmithModel } from "../models/BlacksmithModel";
import { ShopModel } from "../models/ShopModel";

function getStaticUpgradeCost(type: "weapon" | "armor", level: number) {
  if (type === "weapon") {
    return {
      coinCost: level * 200,
      materialCost: level * 2,
      materialItemId: "9fca21ff-7a4a-4cad-ab93-2ca9ed33a9ce",
    };
  } else {
    return {
      coinCost: level * 180,
      materialCost: level * 2,
      materialItemId: "b0bbadf2-a4b7-4cb5-8878-54bc44bbe669",
    };
  }
}

export const BlacksmithService = {
  async upgrade(userId: string, type: "weapon" | "armor") {
    const current = await BlacksmithModel.getEquipment(userId, type);
    const currentLevel = current?.level || 1;
    const nextLevel = currentLevel + 1;

    const cost = getStaticUpgradeCost(type, nextLevel);

    const material = await ShopModel.findById(cost.materialItemId);
    if (!material) {
      throw new Error("Required material not found in shop");
    }

    await BlacksmithModel.upgradeStatic(
      userId,
      type,
      cost.coinCost,
      cost.materialCost,
      material.id
    );

    return {
      success: true,
      type,
      level: nextLevel,
      cost,
    };
  },
};
