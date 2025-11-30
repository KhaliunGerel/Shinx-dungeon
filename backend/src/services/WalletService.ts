import { WalletModel } from "../models/WalletModel";

export const WalletService = {
  async linkWallet(userId: string, address: string) {
    const normalized = address.toLowerCase();

    return WalletModel.create(userId, normalized);
  },

  async getUserWallets(userId: string) {
    return WalletModel.findByUser(userId);
  },
};
