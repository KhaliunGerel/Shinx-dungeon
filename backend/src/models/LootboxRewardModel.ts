import { supabase } from "../config/supabase";

export const LootboxRewardModel = {
  async create(payload: {
    lootbox_id: string;
    user_id: string;
    reward_type: string;
    amount: number;
    rarity: string;
  }) {
    const { data, error } = await supabase
      .from("lootbox_rewards")
      .insert(payload)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
