/* eslint-disable no-unused-vars */
/* eslint-disable react-refresh/only-export-components */
"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import type {
  DungeonState,
  GameState,
  ItemEnums,
  JoyStick,
  Player,
  PlayerInventory,
  PlayerPosition,
} from "../types";
import {
  initialDungeonState,
  initialJoyStickState,
  initialPlayer,
  initialPlayerPosition,
} from "../constants";
import { generateMonsters } from "../utils/game";

interface Game {
  gameState: GameState;
  dungeonState: DungeonState;
  player: Player;
  playerPosition: PlayerPosition;
  joystick: JoyStick;
  joystickRef?: any;
  gameWidth: number;
  spendItem: (_item: ItemEnums) => void;
  enterDungeon: () => void;
  changeDungeonState: (
    dungeon:
      | Partial<DungeonState>
      | ((prev: DungeonState) => Partial<DungeonState>)
  ) => void;
  changePlayerPosition: (playerPosition: PlayerPosition) => void;
  changeGameState: (gameState: GameState) => void;
  changePlayerInventory: (inventory: Partial<PlayerInventory>) => void;
  changeJoyStickState: (joyStickState: Partial<JoyStick>) => void;
  changePlayerState: (
    player: Partial<Player> | ((prev: Player) => Partial<Player>)
  ) => void;
  attack: () => void;
  setGameWidth: (_: number) => void;
}

const initialValue: Game = {
  gameState: "village",
  dungeonState: initialDungeonState,
  player: initialPlayer,
  playerPosition: initialPlayerPosition,
  joystick: initialJoyStickState,
  joystickRef: null,
  gameWidth: 0,
  spendItem: () => {},
  enterDungeon: () => {},
  changeDungeonState: () => {},
  changePlayerPosition: () => {},
  changeGameState: () => {},
  changePlayerInventory: () => {},
  changeJoyStickState: () => {},
  changePlayerState: () => {},
  attack: () => {},
  setGameWidth: () => {},
};

export const GameContext = createContext<Game>(initialValue);
export const useGameContext = () => useContext(GameContext);

export const GameContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const joystickRef = useRef(null);

  const [gameWidth, setGameWidth] = useState<number>(0);
  const [gameState, setGameState] = useState<GameState>("village");
  const [player, setPlayer] = useState<Player>(initialPlayer);
  const [playerPosition, setPlayerPosition] = useState<PlayerPosition>(
    initialPlayerPosition
  );
  const [joystick, setJoystick] = useState<JoyStick>(initialJoyStickState);
  const [dungeonState, setDungeonState] =
    useState<DungeonState>(initialDungeonState);

  const [, startTransition] = useTransition();

  // Enter Dungeon
  const enterDungeon = () => {
    setGameState("dungeon");
    setDungeonState({
      currentRoom: 1,
      monsters: generateMonsters(player, 1),
      boss: null,
      inCombat: false,
      combatTarget: null,
    });
    setPlayerPosition({ x: gameWidth / 2, y: 400 });
  };

  // Use Item
  const spendItem = (item: ItemEnums) => {
    if (item === "healthPotion" && player.inventory.healthPotion > 0) {
      setPlayer((prev) => ({
        ...prev,
        health: Math.min(prev.maxHealth, prev.health + 50),
        inventory: {
          ...prev.inventory,
          healthPotion: prev.inventory.healthPotion - 1,
        },
      }));
    } else if (item === "healthPotion" && player.inventory.immunePill > 0) {
      setPlayer((prev) => ({
        ...prev,
        isImmune: true,
        inventory: {
          ...prev.inventory,
          invincibilityPill: prev.inventory.immunePill - 1,
        },
      }));
      setTimeout(() => togglePlayerImmune(false), 5000);
    }
  };

  // Combat
  const attack = () => {
    if (gameState !== "dungeon" || !dungeonState.inCombat) return;

    const target = dungeonState.combatTarget;
    if (!target) return;
    if (player.health <= 0) return;

    // Player attacks
    const damage = player.weapon.damage;
    const newHealth = target.health - damage;

    if (newHealth <= 0) {
      // Enemy defeated
      const crystals = target.crystals;
      setPlayer((prev) => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          crystals: prev.inventory.crystals + crystals,
        },
      }));

      if (target.id === "boss") {
        // Boss defeated - drop loot box
        const rarities = ["common", "uncommon", "rare", "epic"];
        const rarity = rarities[Math.floor(Math.random() * rarities.length)];
        setPlayer(
          (prev) =>
            ({
              ...prev,
              lootBoxes: [...prev.lootBoxes, { id: Date.now(), rarity }],
            } as any)
        );
        alert(
          `Boss defeated! You earned ${crystals} crystals and a ${rarity} loot box!`
        );
        setGameState("village");
        setPlayerPosition({ x: gameWidth / 2, y: 300 });
        setDungeonState({
          currentRoom: 0,
          monsters: [],
          boss: null,
          inCombat: false,
          combatTarget: null,
        });
      } else {
        // Monster defeated
        setDungeonState((prev) => {
          const newMonsters = prev.monsters.filter((m) => m.id !== target.id);
          return {
            ...prev,
            monsters: newMonsters,
            inCombat: false,
            combatTarget: null,
          };
        });
      }
    } else {
      // Update enemy health
      setDungeonState((prev) => {
        if (target.id === "boss" && prev.boss) {
          return {
            ...prev,
            boss: { ...prev.boss, health: newHealth },
          };
        } else {
          return {
            ...prev,
            monsters: prev.monsters.map((m) =>
              m.id === target.id ? { ...m, health: newHealth } : m
            ),
          };
        }
      });

      setPlayer((prev) => ({ ...prev, isAttacking: true }));
      setTimeout(() => {
        setPlayer((prev) => ({ ...prev, isAttacking: false }));
      }, 250);

      // Enemy counter-attacks
      if (!player.isImmune) {
        const enemyDamage = Math.max(0, target.damage - player.armor.defense);

        setPlayer((prev) => {
          const damage = prev.isAttacking
            ? Number((enemyDamage * 0.4).toFixed(2))
            : enemyDamage;

          return {
            ...prev,
            health: Math.max(0, prev.health - damage),
          };
        });
      }
    }
  };

  const togglePlayerImmune = useCallback((value: boolean) => {
    setPlayer((prev) => ({
      ...prev,
      isImmune: value,
    }));
  }, []);

  const changePlayerInventory = useCallback(
    (inventory: Partial<PlayerInventory>) => {
      setPlayer((prev) => ({
        ...prev,
        inventory: { ...prev.inventory, ...inventory },
      }));
    },
    []
  );

  const changePlayerState = useCallback(
    (update: Partial<Player> | ((prev: Player) => Partial<Player>)) => {
      setPlayer((prev) => {
        const patch = typeof update === "function" ? update(prev) : update;
        return { ...prev, ...patch };
      });
    },
    []
  );

  const changeJoyStickState = useCallback((joyStick: Partial<JoyStick>) => {
    setJoystick((prev) => ({
      ...prev,
      ...joyStick,
    }));
  }, []);

  const changePlayerPosition = useCallback(
    (playerPosition: Partial<PlayerPosition>) => {
      setPlayerPosition((prev) => ({
        ...prev,
        ...playerPosition,
      }));
    },
    []
  );

  const changeDungeonState = useCallback(
    (
      update:
        | Partial<DungeonState>
        | ((prev: DungeonState) => Partial<DungeonState>)
    ) => {
      setDungeonState((prev) => {
        const patch = typeof update === "function" ? update(prev) : update;
        return { ...prev, ...patch };
      });
    },
    []
  );

  useEffect(() => {
    startTransition(() => {
      setPlayerPosition({
        ...initialPlayerPosition,
        x: gameWidth / 2,
      });
    });
  }, [gameWidth]);

  return (
    <GameContext.Provider
      value={{
        dungeonState,
        gameState,
        player,
        playerPosition,
        joystick,
        joystickRef,
        gameWidth,
        spendItem,
        enterDungeon,
        changeDungeonState,
        changePlayerPosition,
        changeGameState: setGameState,
        changePlayerInventory,
        changeJoyStickState,
        changePlayerState,
        attack,
        setGameWidth,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};
