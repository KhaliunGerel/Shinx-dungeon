import { useGameContext } from "../../context/app.contexts";

const Shop = () => {
  const { player, changePlayerState, changeGameState } = useGameContext();

  const buyHealthPotion = () => {
    if (player.coins >= 50) {
      changePlayerState({
        coins: player.coins - 50,
        inventory: {
          ...player.inventory,
          healthPotion: player.inventory.healthPotion + 1,
        },
      });
    }
  };

  const buyLeather = () => {
    if (player.coins >= 150) {
      changePlayerState({
        coins: player.coins - 150,
        inventory: {
          ...player.inventory,
          metal: player.inventory.metal + 1,
        },
      });
    }
  };

  const sellCrystal10 = () => {
    if (player.inventory.crystals >= 10) {
      changePlayerState({
        coins: player.coins + 100,
        inventory: {
          ...player.inventory,
          crystals: player.inventory.crystals - 10,
        },
      });
    }
  };

  const backToVillage = () => {
    changeGameState("village");
  };

  return (
    <div className="p-4 text-white">
      <h2 className="text-xl font-bold mb-4">Shop</h2>
      <div className="space-y-2">
        <button onClick={() => {}} className="w-full bg-green-600 p-2 rounded">
          Health Potion - 50 coins
        </button>
        <button
          onClick={buyHealthPotion}
          className="w-full bg-green-600 p-2 rounded"
        >
          Leather - 100 coins
        </button>
        <button
          onClick={buyLeather}
          className="w-full bg-green-600 p-2 rounded"
        >
          Metal - 150 coins
        </button>
        <button
          onClick={sellCrystal10}
          className="w-full bg-blue-600 p-2 rounded"
        >
          Sell 10 Crystals - 100 coins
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

export default Shop;
