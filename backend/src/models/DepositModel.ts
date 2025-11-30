import { supabase } from "../config/supabase";

export const DepositModel = {
  async findByTx(txHash: string) {
    const { data } = await supabase
      .from("eth_deposits")
      .select("*")
      .eq("tx_hash", txHash)
      .single();

    return data;
  },

  async create(payload: any) {
    const { error } = await supabase.from("eth_deposits").insert(payload);

    if (error) throw error;
  },
};
