/* eslint-disable react-hooks/exhaustive-deps */
import { ChevronRight } from "lucide-react";
import { useGameContext } from "../../context/app.contexts";
import { generateBoss, generateMonsters } from "../../utils/game";
import { initialPlayerPosition } from "../../constants";
import { useEffect, useRef } from "react";
import type { DungeonState, Enemy } from "../../types";

const Dungeon = () => {
  const {
    gameState,
    player,
    playerPosition,
    dungeonState,
    gameWidth,
    changePlayerState,
    changeDungeonState,
    changePlayerPosition,
    changeGameState,
    changePlayerInventory,
  } = useGameContext();

  const playerPosRef = useRef(playerPosition);

  // Move to Next Room
  const nextRoom = () => {
    if (dungeonState.currentRoom < 3) {
      const nextRoomNum = dungeonState.currentRoom + 1;
      if (nextRoomNum === 3) {
        changeDungeonState({
          currentRoom: 3,
          monsters: [],
          boss: generateBoss(player),
          inCombat: false,
          combatTarget: null,
        });
      } else {
        changeDungeonState({
          currentRoom: nextRoomNum,
          monsters: generateMonsters(player, nextRoomNum),
          boss: null,
          inCombat: false,
          combatTarget: null,
        });
      }
      changePlayerPosition({ x: gameWidth / 2, y: 400 });
    }
  };

  //Flee
  const fleeDungeon = () => {
    changeGameState("village");
    changePlayerInventory({ crystals: 0 });
    changePlayerPosition({
      ...initialPlayerPosition,
      x: gameWidth / 2,
    });
  };

  const getNewGameState = (prevState: DungeonState) => {
    const newMonsters = prevState.monsters.map((monster) => {
      const dx = playerPosRef.current.x - monster.x;
      const dy = playerPosRef.current.y - monster.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 30) {
        const speed = 1.5;
        const moveX = (dx / distance) * speed;
        const moveY = (dy / distance) * speed;

        return {
          ...monster,
          x: monster.x + moveX,
          y: monster.y + moveY,
        };
      }
      return monster;
    });

    // Move boss towards player too
    let newBoss = prevState.boss;
    if (newBoss) {
      const dx = playerPosRef.current.x - newBoss.x;
      const dy = playerPosRef.current.y - newBoss.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 30) {
        const speed = 1;
        const moveX = (dx / distance) * speed;
        const moveY = (dy / distance) * speed;

        newBoss = {
          ...newBoss,
          x: newBoss.x + moveX,
          y: newBoss.y + moveY,
        };
      }
    }

    return {
      monsters: newMonsters,
      boss: newBoss,
    };
  };

  // Monster AI - Move towards player
  useEffect(() => {
    if (gameState !== "dungeon") return;

    const interval = setInterval(() => {
      changeDungeonState((prev) => getNewGameState(prev));
    }, 50);

    return () => clearInterval(interval);
  }, [gameState]);

  // Check collision with monsters (update combat target reference)
  useEffect(() => {
    if (gameState === "dungeon" && !dungeonState.inCombat) {
      const allEnemies = [...dungeonState.monsters, dungeonState.boss].filter(
        Boolean
      ) as Enemy[];
      for (const enemy of allEnemies) {
        const dist = Math.sqrt(
          (playerPosition.x - enemy.x) ** 2 + (playerPosition.y - enemy.y) ** 2
        );
        if (dist < 40) {
          changeDungeonState({
            inCombat: true,
            combatTarget: enemy,
          });
          break;
        }
      }
    } else if (
      gameState === "dungeon" &&
      dungeonState.inCombat &&
      dungeonState.combatTarget
    ) {
      // Update combat target with current health
      const target = dungeonState.combatTarget;
      if (target.id === "boss" && dungeonState.boss) {
        changeDungeonState({ combatTarget: dungeonState.boss });
      } else {
        const currentMonster = dungeonState.monsters.find(
          (m) => m.id === target.id
        );
        if (currentMonster) {
          changeDungeonState({ combatTarget: currentMonster });
        }
      }
    }
  }, [
    playerPosition.x,
    playerPosition.y,
    gameState,
    dungeonState.inCombat,
    dungeonState.monsters,
    dungeonState.boss,
  ]);

  useEffect(() => {
    if (gameState !== "dungeon") return;
    if (!dungeonState.inCombat || !dungeonState.combatTarget) return;

    const interval = setInterval(() => {
      const target = dungeonState.combatTarget;

      if (!target) return;
      if (player.isImmune) return;

      const enemyDamage = Math.max(0, target.damage - player.armor.defense);

      changePlayerState((prev) => {
        const damage = prev.isAttacking
          ? Number((enemyDamage * 0.4).toFixed(2))
          : enemyDamage;

        return {
          ...prev,
          health: Math.max(0, prev.health - damage),
        };
      });
    }, 800);

    return () => clearInterval(interval);
  }, [
    gameState,
    dungeonState.inCombat,
    dungeonState.combatTarget,
    player.isImmune,
    player.armor.defense,
  ]);

  useEffect(() => {
    playerPosRef.current = playerPosition;
  }, [playerPosition]);

  return (
    <>
      {/* Room Info */}
      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-gray-900 px-4 py-1 rounded text-white text-sm">
        Room {dungeonState.currentRoom}/3
      </div>

      {/* Monsters */}
      {dungeonState.monsters.map((monster: any) => (
        <div
          key={monster.id}
          className="absolute"
          style={{ left: monster.x - 16, top: monster.y - 16 }}
        >
          <div className="w-8 h-8 bg-red-600 rounded border-2 border-red-400" />
          <div className="w-full bg-gray-700 h-1 mt-1">
            <div
              className="bg-red-500 h-full"
              style={{
                width: `${(monster.health / monster.maxHealth) * 100}%`,
              }}
            />
          </div>
        </div>
      ))}

      {/* Boss */}
      {dungeonState.boss && (
        <div
          className="absolute"
          style={{
            left: dungeonState.boss.x - 24,
            top: dungeonState.boss.y - 24,
          }}
        >
          <div className="w-12 h-12 bg-purple-600 rounded border-4 border-purple-400" />
          <div className="w-full bg-gray-700 h-2 mt-1">
            <div
              className="bg-purple-500 h-full"
              style={{
                width: `${
                  (dungeonState.boss.health / dungeonState.boss.maxHealth) * 100
                }%`,
              }}
            />
          </div>
          <div className="text-white text-xs text-center mt-1">BOSS</div>
        </div>
      )}

      {dungeonState.monsters.length === 0 &&
        !dungeonState.boss &&
        dungeonState.currentRoom < 3 && (
          <button
            onClick={nextRoom}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-lg flex  items-center gap-2"
          >
            Next Room <ChevronRight className="w-5 h-5" />
          </button>
        )}

      {/* Flee Button */}
      <button
        onClick={fleeDungeon}
        className="absolute top-12 right-2 bg-red-600 text-white px-3 py-1 rounded text-xs"
      >
        Flee
      </button>
    </>
  );
};

export default Dungeon;
