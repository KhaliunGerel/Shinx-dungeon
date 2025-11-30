import { Heart, Coins, Diamond } from "lucide-react";
import { useGameContext } from "../context/app.contexts";

const StatsBar = () => {
  const { player, gameState, changeGameState } = useGameContext();

  const onToggleInventory = () => {
    changeGameState(gameState === "inventory" ? "village" : "inventory");
  };

  return (
    <div className="absolute top-0 left-0 right-0 bg-gray-900 p-2 z-20 flex justify-between items-center text-xs">
      <div className="flex items-center gap-2">
        <Heart className="w-4 h-4 text-red-500" />
        <span className="text-white">
          {player.health.toFixed(0)}/{player.maxHealth}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-yellow-500">Lv.{player.level}</span>
      </div>
      <div className="flex items-center gap-2">
        <Coins className="w-4 h-4 text-yellow-500" />
        <span className="text-white">{player.coins}</span>
      </div>
      <div className="flex items-center gap-2">
        <Diamond className="w-4 h-4 text-blue-400" />
        <span className="text-white">{player.diamonds}</span>
      </div>
      <button
        onClick={onToggleInventory}
        className="bg-gray-700 px-2 py-1 rounded text-white"
      >
        📦
      </button>
    </div>
  );
};

export default StatsBar;
