import { supabase } from "../config/supabase";

export const ShopModel = {
  async getAll() {
    const { data, error } = await supabase
      .from("shop_items")
      .select("*")
      .order("name");

    if (error) throw error;
    return data;
  },

  async findById(itemId: string) {
    const { data, error } = await supabase
      .from("shop_items")
      .select("*")
      .eq("id", itemId)
      .single();

    if (error) return null;
    return data;
  },

  async buy(userId: string, itemId: string, quantity: number, price: number) {
    const { error } = await supabase.rpc("buy_item", {
      uid: userId,
      itemid: itemId,
      qty: quantity,
      price,
    });

    if (error) throw error;
  },

  async sellCrystals(userId: string, amount: number) {
    const { error } = await supabase.rpc("sell_crystals", {
      uid: userId,
      crystal_amount: amount,
    });

    if (error) throw error;
  },

  async getPriceHistory(itemId: string) {
    const { data, error } = await supabase
      .from("price_history")
      .select("*")
      .eq("item_id", itemId)
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) throw error;
    return data;
  },
};
