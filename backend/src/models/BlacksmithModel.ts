import { supabase } from "../config/supabase";

export const BlacksmithModel = {
  async getEquipment(userId: string, type: string) {
    const { data, error } = await supabase
      .from("user_equipments")
      .select("*")
      .eq("user_id", userId)
      .eq("item_type", type)
      .single();

    if (error) return null;
    return data;
  },

  async upgradeStatic(
    userId: string,
    type: string,
    coinCost: number,
    materialCost: number,
    materialItemId: string
  ) {
    const { error } = await supabase.rpc("blacksmith_upgrade_static", {
      uid: userId,
      equipment_type: type,
      coin_cost: coinCost,
      material_cost: materialCost,
      material_item_id: materialItemId,
    });

    if (error) throw error;
  },
};
