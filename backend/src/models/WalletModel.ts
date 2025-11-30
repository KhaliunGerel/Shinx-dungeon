import { supabase } from "../config/supabase";

export const WalletModel = {
  async create(userId: string, address: string) {
    const { data, error } = await supabase
      .from("wallets")
      .insert({
        user_id: userId,
        wallet_address: address,
        chain: "ethereum",
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async findByUser(userId: string) {
    const { data, error } = await supabase
      .from("wallets")
      .select("*")
      .eq("user_id", userId);

    if (error) throw error;
    return data;
  },
};
