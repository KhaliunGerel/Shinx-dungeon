import { useGameContext } from "../../context/app.contexts";

const NFTShop = () => {
  const { player, changePlayerState, changeGameState } = useGameContext();

  const buyCommonKey = () => {
    if (player.coins >= 100) {
      changePlayerState({
        coins: player.coins - 100,
      });
      alert("Common Key purchased");
    }
  };

  const buyUncommonKey = () => {
    if (player.coins >= 200) {
      changePlayerState({
        coins: player.coins - 200,
      });
      alert("Uncommon Key purchased");
    }
  };

  const buyRareKey = () => {
    if (player.diamonds >= 50) {
      changePlayerState({
        diamonds: player.diamonds - 50,
      });
      alert("Rare Key purchased");
    }
  };

  const buyEpicKey = () => {
    if (player.diamonds >= 100) {
      changePlayerState({
        diamonds: player.diamonds - 100,
      });
      alert("Epic Key purchased");
    }
  };

  const buyDiamondWithCoin = () => {
    if (player.coins >= 100) {
      changePlayerState({
        coins: player.coins - 100,
        diamonds: player.diamonds + 10,
      });
    }
  };

  const backToVillage = () => {
    changeGameState("village");
  };

  return (
    <div className="p-4 text-white">
      <h2 className="text-xl font-bold mb-4">NFT Shop</h2>
      <div className="space-y-2">
        <p className="text-sm">Loot Boxes: {player.lootBoxes.length}</p>
        <p className="text-sm mb-2">Keys needed to open boxes</p>
        <button
          onClick={buyCommonKey}
          className="w-full bg-gray-600 p-2 rounded text-sm"
        >
          Common Key - 100 coins
        </button>
        <button
          onClick={buyUncommonKey}
          className="w-full bg-green-600 p-2 rounded text-sm"
        >
          Uncommon Key - 200 coins
        </button>
        <button
          onClick={buyRareKey}
          className="w-full bg-blue-600 p-2 rounded text-sm"
        >
          Rare Key - 50 diamonds
        </button>
        <button
          onClick={buyEpicKey}
          className="w-full bg-purple-600 p-2 rounded text-sm"
        >
          Epic Key - 100 diamonds
        </button>
        <button
          onClick={buyDiamondWithCoin}
          className="w-full bg-blue-500 p-2 rounded text-sm mt-4"
        >
          Buy 10 Diamonds - 100 coins
        </button>
      </div>
      <button
        onClick={backToVillage}
        className="w-full bg-gray-600 p-2 rounded mt-4"
      >
        Back
      </button>
    </div>
  );
};

export default NFTShop;
