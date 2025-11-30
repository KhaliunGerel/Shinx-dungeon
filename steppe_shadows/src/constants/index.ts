import type {
  Armor,
  DungeonState,
  JoyStick,
  Player,
  PlayerPosition,
  Weapon,
} from "../types";

export const initialWeapon: Weapon = {
  name: "Basic Sword",
  damage: 10,
  level: 1,
};

export const initialArmor: Armor = {
  name: "Basic Armor",
  defense: 5,
  level: 1,
};

export const initialPlayer: Player = {
  health: 100,
  maxHealth: 100,
  coins: 1000,
  diamonds: 0,
  level: 1,
  weapon: initialWeapon,
  armor: initialArmor,
  isImmune: false,
  isAttacking: false,
  inventory: {
    crystals: 0,
    leather: 0,
    metal: 0,
    healthPotion: 2,
    immunePill: 0,
    wood: 0,
    stone: 0,
  },
  nfts: [],
  lootBoxes: [],
};

export const initialPlayerPosition: PlayerPosition = {
  x: 100,
  y: 300,
};

export const initialDungeonState: DungeonState = {
  currentRoom: 0,
  monsters: [],
  boss: null,
  inCombat: false,
  combatTarget: null,
};

export const initialJoyStickState: JoyStick = { active: false, x: 0, y: 0 };
