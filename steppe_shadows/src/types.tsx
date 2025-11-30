export type Player = {
  health: number;
  maxHealth: number;
  coins: number;
  diamonds: number;
  level: number;
  weapon: Weapon;
  armor: Armor;
  isImmune: boolean;
  inventory: PlayerInventory;
  nfts: NFT[];
  lootBoxes: LootBox[];
  isAttacking: boolean;
};

export type PlayerInventory = {
  crystals: number;
  leather: number;
  metal: number;
  healthPotion: number;
  immunePill: number;
  wood: number;
  stone: number;
};

export type PlayerPosition = {
  x: number;
  y: number;
};

export type Weapon = {
  name: string;
  damage: number;
  level: number;
};

export type Armor = {
  name: string;
  defense: number;
  level: number;
};

export type NFT = {
  name: string;
  damage: number;
  level: number;
};

export type LootBox = {
  name: string;
  damage: number;
  level: number;
};

export type DungeonState = {
  currentRoom: number;
  monsters: Enemy[];
  boss: Enemy | null;
  inCombat: boolean;
  combatTarget: Enemy | null;
};

export type JoyStick = { active: boolean; x: number; y: number };

export type Enemy = {
  id: string;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  damage: number;
  crystals: number;
};

export type GameState =
  | "village"
  | "dungeon"
  | "shop"
  | "blacksmith"
  | "nftshop"
  | "inventory"
  | "gameOver";

export type ItemEnums = "healthPotion" | "immunePill";
