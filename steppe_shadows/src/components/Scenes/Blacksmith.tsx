import { useGameContext } from "../../context/app.contexts";

const Blacksmith = () => {
  const { player, changePlayerState, changeGameState } = useGameContext();

  const upgradeWeapon = () => {
    if (player.coins >= 200 && player.inventory.metal >= 2) {
      changePlayerState({
        coins: player.coins - 200,
        inventory: {
          ...player.inventory,
          metal: player.inventory.metal - 2,
        },
        weapon: {
          ...player.weapon,
          damage: player.weapon.damage + 5,
          level: player.weapon.level + 1,
        },
      });
    }
  };

  const upgradeArmor = () => {
    if (player.coins >= 200 && player.inventory.leather >= 2) {
      changePlayerState({
        coins: player.coins - 200,
        inventory: {
          ...player.inventory,
          leather: player.inventory.leather - 2,
        },
        armor: {
          ...player.armor,
          defense: player.armor.defense + 3,
          level: player.armor.level + 1,
        },
      });
    }
  };

  const backToVillage = () => {
    changeGameState("village");
  };

  return (
    <div className="p-4 text-white">
      <h2 className="text-xl font-bold mb-4">Blacksmith</h2>
      <div className="space-y-2">
        <button
          onClick={upgradeWeapon}
          className="w-full bg-orange-600 p-2 rounded"
        >
          Upgrade Weapon - 200 coins + 2 Metal
        </button>
        <button
          onClick={upgradeArmor}
          className="w-full bg-orange-600 p-2 rounded"
        >
          Upgrade Armor - 200 coins + 2 Leather
        </button>
      </div>
      <div className="mt-4 p-2 bg-gray-700 rounded">
        <p>
          Weapon: {player.weapon.name} Lv.{player.weapon.level} (DMG:{" "}
          {player.weapon.damage})
        </p>
        <p>
          Armor: {player.armor.name} Lv.{player.armor.level} (DEF:{" "}
          {player.armor.defense})
        </p>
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

export default Blacksmith;
