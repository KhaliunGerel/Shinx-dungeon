import dotenv from "dotenv";
dotenv.config();

export const config = {
  PORT: process.env.PORT,
  JWT_SECRET: process.env.JWT_SECRET!,
  SUPABASE_URL: process.env.SUPABASE_URL!,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY!,
  TREASURY_WALLET: process.env.TREASURY_WALLET!,
  ETH_RPC_URL: process.env.ETH_RPC_URL!,
};
