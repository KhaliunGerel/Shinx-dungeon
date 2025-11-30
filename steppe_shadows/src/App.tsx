import StatsBar from "./components/StatsBar";
import Village from "./components/Scenes/Village";
import { useGameContext } from "./context/app.contexts";
import PlayerComponent from "./components/Player";
import Dungeon from "./components/Scenes/Dungeon";
import Shop from "./components/Scenes/Shop";
import Blacksmith from "./components/Scenes/Blacksmith";
import NFTShop from "./components/Scenes/NFTShop";
import Inventory from "./components/Scenes/Inventory";
import Controls from "./components/Controls";
import { useEffect, useRef } from "react";

const DungeonAdventure = () => {
  const containerRef = useRef(null);
  const { gameState, setGameWidth } = useGameContext();

  useEffect(() => {
    if (containerRef.current) {
      setGameWidth((containerRef.current as any).offsetWidth);
    }
  }, [setGameWidth]);

  // Render Game
  return (
    <div className="flex items-center justify-center min-h-screen w-screen bg-gray-900">
      <div
        ref={containerRef}
        className="relative w-full max-w-md h-screen bg-gray-800 overflow-hidden"
      >
        {/* Stats Bar */}
        <StatsBar />

        {/* Game Viewport */}
        <div className="absolute top-12 left-0 right-0 bottom-0 bg-linear-to-b from-green-900 to-green-700">
          {gameState === "village" && <Village />}

          {gameState === "dungeon" && <Dungeon />}

          {gameState === "shop" && <Shop />}

          {gameState === "blacksmith" && <Blacksmith />}

          {gameState === "nftshop" && <NFTShop />}

          {gameState === "inventory" && <Inventory />}

          {(gameState === "village" || gameState === "dungeon") && (
            <PlayerComponent />
          )}
        </div>

        {/* Controls */}
        <Controls />
      </div>
    </div>
  );
};

export default DungeonAdventure;
