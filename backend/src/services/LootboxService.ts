import { LootboxModel } from "../models/LootboxModel";
import { LootboxRewardModel } from "../models/LootboxRewardModel";
import { BalanceModel } from "../models/BalanceModel";
import { ShopModel } from "../models/ShopModel";
import { InventoryModel } from "../models/InventoryModel";

// ----------Reward Table by Rarity----------
// | Rarity   | Coin  | Diamond | Crystal | NFT   |
// | -------- | ----- | ------- | ------- | ----- |
// | Common   | ✅ 70% | ❌       | ✅ 30%   | ❌     |
// | Uncommon | ✅ 50% | ✅ 20%   | ✅ 30%   | ❌     |
// | Rare     | ✅ 40% | ✅ 30%   | ✅ 20%   | ✅ 10% |
// | Epic     | ✅ 30% | ✅ 30%   | ✅ 20%   | ✅ 20% |

// ----------Range----------
// | Type    | Min | Max |
// | ------- | --- | --- |
// | Coin    | 100 | 600 |
// | Diamond | 1   | 4   |
// | Crystal | 10  | 60  |

function rollReward(rarity: string) {
  const rand = Math.random() * 100;

  const tables: any = {
    common: [
      { type: "coin", chance: 70 },
      { type: "crystal", chance: 30 },
    ],
    uncommon: [
      { type: "coin", chance: 50 },
      { type: "diamond", chance: 20 },
      { type: "crystal", chance: 30 },
    ],
    rare: [
      { type: "coin", chance: 40 },
      { type: "diamond", chance: 30 },
      { type: "crystal", chance: 20 },
      { type: "nft", chance: 10 },
    ],
    epic: [
      { type: "coin", chance: 30 },
      { type: "diamond", chance: 30 },
      { type: "crystal", chance: 20 },
      { type: "nft", chance: 20 },
    ],
  };

  let acc = 0;
  for (const entry of tables[rarity]) {
    acc += entry.chance;
    if (rand <= acc) return entry.type;
  }

  return "coin";
}

function rollAmount(type: string) {
  switch (type) {
    case "coin":
      return Math.floor(100 + Math.random() * 500);
    case "diamond":
      return Math.floor(1 + Math.random() * 4);
    case "crystal":
      return Math.floor(10 + Math.random() * 50);
    case "nft":
      return 1;
    default:
      return 0;
  }
}

function getRequiredKeyID(rarity: string) {
  const map: Record<string, string> = {
    common: "5ad54791-929c-4ff9-b4e7-b5e2a4ca99a0",
    uncommon: "f84a0784-ce05-418b-be40-b864757a1572",
    rare: "16fcfeb9-6276-4eb1-82ff-a023d14aa278",
    epic: "ea6cbc12-fd33-4207-9ca9-ba7b6a917c22",
  };
  return map[rarity];
}

export const LootboxService = {
  async openLootbox(userId: string, lootboxId: string) {
    // 1. Load lootbox
    const lootbox = await LootboxModel.findById(lootboxId);

    if (!lootbox || lootbox.user_id !== userId) {
      throw new Error("Lootbox not found");
    }

    if (lootbox.is_opened) {
      throw new Error("Lootbox already opened");
    }

    // 2. Find required key
    const keyId = getRequiredKeyID(lootbox.rarity);
    const keyItem = await ShopModel.findById(keyId);

    if (!keyItem) {
      throw new Error("Key item not found in shop configuration");
    }

    // 3. Consume key (atomic)
    await InventoryModel.consumeKey(userId, keyItem.id);

    // 4. Roll reward
    const rewardType = rollReward(lootbox.rarity);
    const amount = rollAmount(rewardType);

    // 5. Store reward
    const reward = await LootboxRewardModel.create({
      lootbox_id: lootboxId,
      user_id: userId,
      reward_type: rewardType,
      amount,
      rarity: lootbox.rarity,
    });

    // 6. Apply reward
    if (rewardType === "coin") {
      await BalanceModel.addCoins(userId, amount);
    }

    if (rewardType === "diamond") {
      await BalanceModel.addDiamonds(userId, amount);
    }

    if (rewardType === "crystal") {
      await BalanceModel.addCrystals(userId, amount);
    }

    // NFT will be minted later in on-chain phase

    // 7. Mark lootbox as opened
    await LootboxModel.markOpened(lootboxId);

    return {
      success: true,
      requiredKey: keyId,
      reward,
    };
  },
};
