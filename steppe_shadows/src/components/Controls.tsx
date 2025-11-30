import { Sword, Heart, Pointer, Star } from "lucide-react";
import { useGameContext } from "../context/app.contexts";
import { useCallback, useEffect, useState } from "react";
import { villagePOIs } from "./Scenes/Village";
import type { GameState } from "../types";

const Controls = () => {
  const {
    joystick,
    joystickRef,
    gameState,
    dungeonState,
    playerPosition,
    player,
    gameWidth,
    enterDungeon,
    changeGameState,
    changePlayerPosition,
    changeJoyStickState,
    spendItem,
    attack,
  } = useGameContext();

  // Keyboard controls
  const [keysPressed, setKeysPressed] = useState<any>({});

  // Action Button
  const handleAction = useCallback(() => {
    if (gameState === "village") {
      // Check proximity to POIs
      for (const poi of villagePOIs) {
        const x = gameWidth / 2 - poi.x - 24;
        const dist = Math.sqrt(
          (playerPosition.x - x) ** 2 + (playerPosition.y - poi.y) ** 2
        );
        if (dist < 50) {
          if (poi.type === "dungeon") {
            enterDungeon();
          } else {
            changeGameState(poi.type as GameState);
          }
          return;
        }
      }
    } else if (gameState === "dungeon") {
      if (dungeonState.inCombat) {
        attack();
      }
    }
  }, [
    changeGameState,
    enterDungeon,
    attack,
    gameWidth,
    gameState,
    playerPosition.x,
    playerPosition.y,
    dungeonState.inCombat,
  ]);

  useEffect(() => {
    const handleKeyDown = (e: any) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        setKeysPressed((prev: any) => ({ ...prev, [e.key]: true }));
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handleAction();
      }
    };

    const handleKeyUp = (e: any) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        setKeysPressed((prev: any) => ({ ...prev, [e.key]: false }));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gameState, dungeonState, handleAction]);

  // Keyboard Movement
  useEffect(() => {
    const interval = setInterval(() => {
      const speed = 3;
      let dx = 0;
      let dy = 0;

      if (keysPressed["ArrowUp"]) dy -= 1;
      if (keysPressed["ArrowDown"]) dy += 1;
      if (keysPressed["ArrowLeft"]) dx -= 1;
      if (keysPressed["ArrowRight"]) dx += 1;

      if (dx !== 0 || dy !== 0) {
        const newX = playerPosition.x + dx * speed;
        const newY = playerPosition.y + dy * speed;

        // Keep player in bounds
        const boundedX = Math.max(20, Math.min(380, newX));
        const boundedY = Math.max(20, Math.min(580, newY));

        changePlayerPosition({ x: boundedX, y: boundedY });
      }
    }, 16);

    return () => clearInterval(interval);
  }, [changePlayerPosition, keysPressed, playerPosition.x, playerPosition.y]);

  // Joystick Movement
  useEffect(() => {
    if (!joystick.active) return;

    const interval = setInterval(() => {
      const speed = 3;
      const newX = playerPosition.x + joystick.x * speed;
      const newY = playerPosition.y + joystick.y * speed;

      // Keep player in bounds
      const boundedX = Math.max(20, Math.min(380, newX));
      const boundedY = Math.max(20, Math.min(580, newY));

      changePlayerPosition({ x: boundedX, y: boundedY });
    }, 16);

    return () => clearInterval(interval);
  }, [changePlayerPosition, joystick, playerPosition.x, playerPosition.y]);

  // Joystick handlers
  const handleJoystickStart = (e: any) => {
    e.preventDefault();
    const touch = e.touches ? e.touches[0] : e;
    const rect = (joystickRef.current as any).getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = touch.clientX - centerX;
    const deltaY = touch.clientY - centerY;
    const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2);
    // const maxDistance = 30;

    const normalizedX = distance > 0 ? deltaX / distance : 0;
    const normalizedY = distance > 0 ? deltaY / distance : 0;

    changeJoyStickState({ active: true, x: normalizedX, y: normalizedY });
  };

  const handleJoystickMove = (e: any) => {
    if (!joystick.active) return;
    e.preventDefault();
    const touch = e.touches ? e.touches[0] : e;
    const rect = (joystickRef.current as any).getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = touch.clientX - centerX;
    const deltaY = touch.clientY - centerY;
    const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2);

    const normalizedX = distance > 0 ? deltaX / distance : 0;
    const normalizedY = distance > 0 ? deltaY / distance : 0;

    changeJoyStickState({ x: normalizedX, y: normalizedY });
  };

  const handleJoystickEnd = () => {
    changeJoyStickState({ active: false, x: 0, y: 0 });
  };

  return (
    <div className="absolute bottom-24 sm:bottom-4 left-0 right-0 h-32 bg-opacity-80">
      {/* Joystick */}
      <div className="absolute bottom-4 left-6 md:hidden">
        <div
          ref={joystickRef}
          onTouchStart={handleJoystickStart}
          onTouchMove={handleJoystickMove}
          onTouchEnd={handleJoystickEnd}
          onMouseDown={handleJoystickStart}
          onMouseMove={handleJoystickMove}
          onMouseUp={handleJoystickEnd}
          onMouseLeave={handleJoystickEnd}
          className="w-20 h-20 bg-gray-700 rounded-full border-4 border-gray-600 flex items-center justify-center"
        >
          <div
            className="w-8 h-8 bg-gray-500 rounded-full"
            style={{
              transform: `translate(${joystick.x * 20}px, ${
                joystick.y * 20
              }px)`,
            }}
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="absolute bottom-0 right-6">
        <button
          onTouchStart={handleAction}
          onClick={handleAction}
          className="w-18 h-18 bg-red-600 rounded-full! border-4 border-red-400 flex items-center justify-center text-white font-bold outline-none focus:outline-none active:outline-none"
        >
          {gameState === "dungeon" && dungeonState.inCombat ? (
            <Sword className="w-8 h-8" />
          ) : (
            <Pointer />
          )}
        </button>
        <div className="text-xs text-gray-200 mt-2">Press enter</div>
      </div>

      {/* Arrow instruction — show keyboard arrow keys and hint */}
      <div className="absolute bottom-0 left-4 hidden md:flex flex-col items-center gap-2">
        <div className="grid grid-cols-3 gap-1">
          <div />
          <div className="w-8 h-8 bg-gray-700 border border-gray-500 rounded flex items-center justify-center text-white font-mono">
            ↑
          </div>
          <div />

          <div className="w-8 h-8 bg-gray-700 border border-gray-500 rounded flex items-center justify-center text-white font-mono">
            ←
          </div>
          <div className="w-8 h-8 bg-gray-700 border border-gray-500 rounded flex items-center justify-center text-white font-mono">
            ↓
          </div>
          <div className="w-8 h-8 bg-gray-700 border border-gray-500 rounded flex items-center justify-center text-white font-mono">
            →
          </div>
        </div>
        <div className="text-xs text-gray-200">Use arrows to move</div>
      </div>

      {/* Quick Items */}
      {gameState === "dungeon" && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          <button
            onClick={() => spendItem("healthPotion")}
            className="w-[50px] h-[50px] p-0! bg-green-600 rounded border-2 border-green-400 text-white flex flex-col items-center justify-center"
          >
            <Heart className="w-6 h-6 text-red-500" />
            <span className="text-xs font-bold">
              {player.inventory.healthPotion}
            </span>
          </button>
          <button
            onClick={() => spendItem("immunePill")}
            className="w-[50px] h-[50px] p-0! bg-yellow-600 rounded border-2 border-yellow-400 text-white text-xs flex flex-col items-center justify-center"
          >
            <Star className="w-6 h-6 text-yellow-500" />
            <span className="text-xs font-bold">
              {player.inventory.immunePill}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

export default Controls;
