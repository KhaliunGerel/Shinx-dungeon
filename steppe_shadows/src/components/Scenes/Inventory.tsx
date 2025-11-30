import { useGameContext } from "../../context/app.contexts";

const Inventory = () => {
  const { player, changeGameState } = useGameContext();

  const backToVillage = () => {
    changeGameState("village");
  };

  return (
    <div className="p-4 text-white overflow-y-scroll h-full touch-auto">
      <h2 className="text-xl font-bold mb-4">Inventory</h2>

      {/* Equipment */}
      <div className="mb-4 bg-gray-700 p-3 rounded overflow-y-scroll">
        <h3 className="text-lg font-semibold mb-2 text-yellow-400">
          Equipment
        </h3>
        <div className="space-y-1 text-sm">
          <p>
            ⚔️ {player.weapon.name} Lv.{player.weapon.level} (DMG:{" "}
            {player.weapon.damage})
          </p>
          <p>
            🛡️ {player.armor.name} Lv.{player.armor.level} (DEF:{" "}
            {player.armor.defense})
          </p>
        </div>
      </div>

      {/* Materials */}
      <div className="mb-4 bg-gray-700 p-3 rounded">
        <h3 className="text-lg font-semibold mb-2 text-blue-400">Materials</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <p>💎 Crystals: {player.inventory.crystals}</p>
          <p>🟤 Leather: {player.inventory.leather}</p>
          <p>⚙️ Metal: {player.inventory.metal}</p>
          <p>🪵 Wood: {player.inventory.wood}</p>
          <p>🪨 Stone: {player.inventory.stone}</p>
        </div>
      </div>

      {/* Consumables */}
      <div className="mb-4 bg-gray-700 p-3 rounded">
        <h3 className="text-lg font-semibold mb-2 text-green-400">
          Consumables
        </h3>
        <div className="space-y-1 text-sm">
          <p>❤️ Health Potion: {player.inventory.healthPotion}</p>
          <p>⭐ Invincibility Pill: {player.inventory.immunePill}</p>
        </div>
      </div>

      {/* Loot Boxes */}
      <div className="mb-4 bg-gray-700 p-3 rounded">
        <h3 className="text-lg font-semibold mb-2 text-purple-400">
          Loot Boxes
        </h3>
        <div className="text-sm">
          {player.lootBoxes.length === 0 ? (
            <p className="text-gray-400">No loot boxes</p>
          ) : (
            <div className="space-y-1">
              {player.lootBoxes.map((box: any, i) => (
                <p
                  key={i}
                  className={`
                          ${box.rarity === "common" ? "text-gray-300" : ""}
                          ${box.rarity === "uncommon" ? "text-green-400" : ""}
                          ${box.rarity === "rare" ? "text-blue-400" : ""}
                          ${box.rarity === "epic" ? "text-purple-400" : ""}
                        `}
                >
                  📦 {box.rarity.charAt(0).toUpperCase() + box.rarity.slice(1)}{" "}
                  Loot Box
                </p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* NFTs */}
      <div className="mb-4 bg-gray-700 p-3 rounded">
        <h3 className="text-lg font-semibold mb-2 text-pink-400">
          NFT Collection
        </h3>
        <div className="text-sm">
          {player.nfts.length === 0 ? (
            <p className="text-gray-400">No NFTs collected yet</p>
          ) : (
            <p>NFTs: {player.nfts.length}</p>
          )}
        </div>
      </div>

      <button
        onClick={backToVillage}
        className="w-full bg-gray-600 p-2 rounded mt-4"
      >
        Close
      </button>
    </div>
  );
};

export default Inventory;
