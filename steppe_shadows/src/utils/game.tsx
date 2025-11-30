import type { Enemy, Player } from "../types";

// Generate Monsters for Current Room
export const generateMonsters = (
  player: Player,
  roomIndex: number
): Enemy[] => {
  const baseMonsters = 2 + Math.floor(player.level / 2);
  const monsters = [];
  for (let i = 0; i < baseMonsters; i++) {
    monsters.push({
      id: `monster-${roomIndex}-${i}`,
      x: 100 + Math.random() * 200,
      y: 100 + Math.random() * 300,
      health: 30 + player.level * 5,
      maxHealth: 30 + player.level * 5,
      damage: 5 + player.level * 2,
      crystals: 10 + player.level * 5,
    });
  }
  return monsters;
};

export const generateBoss = (player: Player) => {
  return {
    id: "boss",
    x: 200,
    y: 200,
    health: 100 + player.level * 20,
    maxHealth: 100 + player.level * 20,
    damage: 15 + player.level * 5,
    crystals: 50 + player.level * 20,
  };
};
