import { supabase } from "../config/supabase";

export const BalanceModel = {
  async addCrystals(userId: string, amount: number) {
    const { data, error } = await supabase.rpc("add_crystals", {
      uid: userId,
      amount,
    });

    if (error) throw error;
    return data;
  },
  async addDiamonds(userId: string, amount: number) {
    const { error } = await supabase.rpc("add_diamonds", {
      uid: userId,
      amount,
    });
    if (error) throw error;
  },
  async addCoins(userId: string, amount: number) {
    const { error } = await supabase.rpc("add_game_coins", {
      uid: userId,
      amount,
    });
    if (error) throw error;
  },
};
