import { supabase } from "../config/supabase";

export const DungeonRunModel = {
  async create(userId: string, level: number) {
    const { data, error } = await supabase
      .from("dungeon_runs")
      .insert({
        user_id: userId,
        level,
        success: false,
        crystals_earned: 0,
        runtime_seconds: 0,
        items_used: {},
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async findById(id: string) {
    const { data, error } = await supabase
      .from("dungeon_runs")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  },

  async finish(
    id: string,
    success: boolean,
    crystals: number,
    runtimeSeconds: number,
    itemsUsed: {
      healthPorridge: number;
      immunePill: number;
    }
  ) {
    const { error } = await supabase
      .from("dungeon_runs")
      .update({
        success,
        crystals_earned: crystals,
        runtime_seconds: runtimeSeconds,
        items_used: itemsUsed,
        is_finished: true,
      })
      .eq("id", id);

    if (error) throw error;
  },
};
