import { DungeonRunModel } from "../models/DungeonRunModel";
import { BalanceModel } from "../models/BalanceModel";
import { InventoryModel } from "../models/InventoryModel";
import { LootboxModel } from "../models/LootboxModel";

const MAX_RUNTIME_SECONDS = 300; // 5 minutes
const MAX_CRYSTALS_PER_RUN = 500; // anti-cheat cap

function getLootboxRarity(level: number) {
  if (level >= 10) return "epic";
  if (level >= 7) return "rare";
  if (level >= 4) return "uncommon";
  return "common";
}

export const DungeonService = {
  async startDungeon(userId: string, level: number) {
    if (!level || level < 1 || level > 100) {
      throw new Error("Invalid dungeon level");
    }

    const run = await DungeonRunModel.create(userId, level);

    return {
      runId: run.id,
      level,
      startedAt: run.created_at,
    };
  },

  async finishDungeon(
    userId: string,
    runId: string,
    success: boolean,
    crystalsEarned: number,
    runtimeSeconds: number,
    itemsUsed: {
      healthPorridge: number;
      immunePill: number;
    }
  ) {
    // -----------------------
    // 1) Validate basic input
    // -----------------------
    if (runtimeSeconds > MAX_RUNTIME_SECONDS)
      throw new Error("Dungeon runtime exceeded limit");

    if (crystalsEarned < 0 || crystalsEarned > MAX_CRYSTALS_PER_RUN)
      throw new Error("Invalid crystal amount");

    const run = await DungeonRunModel.findById(runId);

    if (!run || run.user_id !== userId) throw new Error("Invalid dungeon run");
    if (run.is_finished) throw new Error("Dungeon already finished");

    // -----------------------
    // 2) Validate & Deduct Used Items
    // -----------------------
    for (const [itemName, amountUsed] of Object.entries(itemsUsed)) {
      if (amountUsed <= 0) continue;

      const inventoryItem = await InventoryModel.findByName(userId, itemName);

      if (!inventoryItem || inventoryItem.quantity < amountUsed) {
        throw new Error(`Not enough ${itemName}`);
      }

      await InventoryModel.deduct(userId, inventoryItem.item_id, amountUsed);
    }

    // -----------------------
    // 3) Finalize Dungeon Run
    // -----------------------
    const finalCrystals = success ? crystalsEarned : 0;

    await DungeonRunModel.finish(
      runId,
      success,
      finalCrystals,
      runtimeSeconds,
      itemsUsed
    );

    // -----------------------
    // 4) Apply Rewards if Success
    // -----------------------
    let lootbox = null;

    if (success) {
      await BalanceModel.addCrystals(userId, crystalsEarned);
      const rarity = getLootboxRarity(run.level);
      lootbox = await LootboxModel.create(userId, rarity);
    }

    return {
      success,
      crystalsEarned: finalCrystals,
      lootbox,
    };
  },
};
