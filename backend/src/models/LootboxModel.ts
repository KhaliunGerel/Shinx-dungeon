import { supabase } from "../config/supabase";

export const LootboxModel = {
  async create(userId: string, rarity: string) {
    const { data, error } = await supabase
      .from("lootboxes")
      .insert({
        user_id: userId,
        rarity,
        is_opened: false,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async findById(id: string) {
    const { data, error } = await supabase
      .from("lootboxes")
      .select("*")
      .eq("id", id)
      .single();

    if (error) return null;
    return data;
  },

  async markOpened(id: string) {
    const { error } = await supabase
      .from("lootboxes")
      .update({ is_opened: true })
      .eq("id", id);

    if (error) throw error;
  },
};
