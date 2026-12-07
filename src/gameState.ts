import { create } from "zustand";
import { permanentUpgrades } from "./data/Upgrade";

interface GameState {
  upgradesOwned: Record<string, number>;
  storedResources: Record<string, number>;
  buildingTimers: Record<string, number>;
  totalMade: Record<string, number>; // resources made since the last rebirth
  rebirthCount: number;
  addResource: (resourceId: string, amount: number) => void;
  removeResource: (resourceId: string, amount: number) => void;
  setBuildingTimer: (buildingId: string, amount: number) => void;
  addUpgrade: (upgradeId: string, amount: number) => void;
  rebirth: (currencyGained: number) => void;
}

export const useGameState = create<GameState>()((set) => ({
  upgradesOwned: {}, // e.g. {upgradeName: 3}
  storedResources: {
    syrup: 0,
    boiling_syrup: 0,
    pulled_sugar: 0,
    lettered_roll: 0,
    rock: 0,
    sugar_crystals: 0,
  }, // e.g. {syrup: 30}
  buildingTimers: {}, // e.g. {boiler: 1500}
  totalMade: {}, // e.g. {rock: 250}
  rebirthCount: 0,
  permanentUpgradesOwned: {}, // e.g. {permanent1: 2}, kept after rebirth
  addResource: (resourceId: string, amount: number) =>
    set((state) => ({
      storedResources: {
        ...state.storedResources,
        [resourceId]: (state.storedResources[resourceId] ?? 0) + amount,
      },
      totalMade: {
        ...state.totalMade,
        [resourceId]: (state.totalMade[resourceId] ?? 0) + amount,
      },
    })),
  removeResource: (resourceId: string, amount: number) =>
    set((state) => ({
      storedResources: {
        ...state.storedResources,
        [resourceId]: (state.storedResources[resourceId] ?? 0) - amount,
      },
    })),
  setBuildingTimer: (buildingId: string, timer: number) =>
    set((state) => ({
      buildingTimers: {
        ...state.buildingTimers,
        [buildingId]: timer,
      },
    })),
  addUpgrade: (upgradeId: string, amount: number) =>
    set((state) => ({
      upgradesOwned: {
        ...state.upgradesOwned,
        [upgradeId]: (state.upgradesOwned[upgradeId] ?? 0) + amount,
      },
    })),
  // resets progress back to the start, but keeps sugar crystals and permanent upgrades
  rebirth: (currencyGained: number) =>
    set((state) => ({
      upgradesOwned: Object.fromEntries(
        permanentUpgrades.map((upgrade) => [
          upgrade.id,
          state.upgradesOwned[upgrade.id] ?? 0,
        ]),
      ),
      buildingTimers: {},
      totalMade: {},
      rebirthCount: state.rebirthCount + 1,
      storedResources: {
        syrup: 0,
        boiling_syrup: 0,
        pulled_sugar: 0,
        lettered_roll: 0,
        rock: 0,
        sugar_crystals:
          (state.storedResources["sugar_crystals"] ?? 0) + currencyGained,
      },
    })),
}));
