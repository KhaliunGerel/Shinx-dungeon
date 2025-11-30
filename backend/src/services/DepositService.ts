import { ethers } from "ethers";
import { config } from "../config/env";
import { WalletModel } from "../models/WalletModel";
import { DepositModel } from "../models/DepositModel";
import { BalanceModel } from "../models/BalanceModel";

const provider = new ethers.JsonRpcProvider(config.ETH_RPC_URL);

const RATE = {
  coinPerEth: 100000,
  diamondPerEth: 1000,
};

export const DepositService = {
  async verifyAndCredit(userId: string, txHash: string) {
    // 1. Prevent replay
    const existing = await DepositModel.findByTx(txHash);
    if (existing) {
      throw new Error("Transaction already processed");
    }

    // 2. Fetch transaction
    const tx = await provider.getTransaction(txHash);
    if (!tx) throw new Error("Transaction not found");

    // 3. Wait for confirmation
    const receipt = await provider.waitForTransaction(txHash, 1);
    if (!receipt || receipt.status !== 1) {
      throw new Error("Transaction failed");
    }

    // 4. Validate receiver
    if (tx.to?.toLowerCase() !== config.TREASURY_WALLET.toLowerCase()) {
      throw new Error("Invalid destination wallet");
    }

    // 5. Validate sender is linked
    const wallets = await WalletModel.findByUser(userId);
    const linked = wallets.find(
      (w) => w.wallet_address.toLowerCase() === tx.from.toLowerCase()
    );

    if (!linked) {
      throw new Error("Wallet not linked");
    }

    // 6. Convert ETH → Game Currency
    const ethAmount = Number(ethers.formatEther(tx.value));

    const gameCoin = Math.floor(ethAmount * RATE.coinPerEth);
    const diamond = Math.floor(ethAmount * RATE.diamondPerEth);

    // 7. Store deposit
    await DepositModel.create({
      user_id: userId,
      wallet_address: tx.from,
      eth_amount: ethAmount,
      game_coin_added: gameCoin,
      diamond_added: diamond,
      tx_hash: txHash,
      status: "confirmed",
    });

    // 8. Credit balances
    await BalanceModel.addCoins(userId, gameCoin);
    await BalanceModel.addDiamonds(userId, diamond);

    return {
      success: true,
      ethAmount,
      gameCoinAdded: gameCoin,
      diamondAdded: diamond,
    };
  },
};
