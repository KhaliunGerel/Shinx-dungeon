import { supabase } from "../config/supabase";

export const InventoryModel = {
  async findByName(userId: string, itemName: string) {
    const { data, error } = await supabase
      .from("inventories")
      .select("item_id, quantity, shop_items(name)")
      .eq("user_id", userId)
      .eq("shop_items.name", itemName)
      .single();

    if (error) return null;
    return data;
  },

  async deduct(userId: string, itemId: string, amount: number) {
    const { error } = await supabase.rpc("deduct_inventory", {
      uid: userId,
      iid: itemId,
      amt: amount,
    });

    if (error) throw error;
  },

  async consumeKey(userId: string, itemId: string) {
    const { error } = await supabase.rpc("consume_key", {
      uid: userId,
      key_item_id: itemId,
    });

    if (error) throw error;
  },
};
