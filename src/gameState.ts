import { create } from "zustand";
import { permanentUpgrades } from "./data/Upgrade";

interface GameState {
  upgradesOwned: Record<string, number>;
  storedResources: Record<string, number>;
  buildingTimers: Record<string, number>;
  totalMade: Record<string, number>;
  rebirthCount: number;
  addResource: (resourceId: string, amount: number) => void;
  removeResource: (resourceId: string, amount: number) => void;
  setBuildingTimer: (buildingId: string, amount: number) => void;
  addUpgrade: (upgradeId: string, amount: number) => void;
  rebirth: (currencyGained: number) => void;
}

export const useGameState = create<GameState>()((set) => ({
  upgradesOwned: {},
  storedResources: {
    syrup: 100,
    boiling_syrup: 0,
    pulled_sugar: 0,
    lettered_roll: 0,
    rock: 5000,
    sugar_crystals: 0,
  },
  buildingTimers: {},
  totalMade: {},
  rebirthCount: 0,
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
