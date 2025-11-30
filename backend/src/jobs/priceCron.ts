import cron from "node-cron";
import { supabase } from "../config/supabase";

export function startPriceCron() {
  // Every 10 minutes
  cron.schedule("*/2 * * * *", async () => {
    try {
      console.log("📈 Recalculating shop prices...");

      const { error } = await supabase.rpc("recalc_shop_prices");

      if (error) {
        console.error("❌ Price recalculation failed:", error.message);
      } else {
        console.log("✅ Shop prices updated successfully");
      }
    } catch (err: any) {
      console.error("🔥 Cron error:", err.message);
    }
  });
}
