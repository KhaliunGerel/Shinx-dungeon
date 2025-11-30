import { useEffect } from "react";
import { useGameContext } from "../context/app.contexts";

const PlayerComponent = () => {
  const { player, playerPosition, changeDungeonState, changeGameState } =
    useGameContext();

  useEffect(() => {
    if (player.health <= 0) {
      // Stop combat
      changeDungeonState((prev) => ({
        ...prev,
        inCombat: false,
        combatTarget: null,
      }));

      console.log("Game over! you are dead");

      //show game over popup
    }
  }, [changeDungeonState, changeGameState, player.health]);

  return (
    <div
      className="absolute w-8 h-8 bg-blue-500 rounded-full border-2 border-blue-300"
      style={{ left: playerPosition.x - 16, top: playerPosition.y - 16 }}
    />
  );
};

export default PlayerComponent;
