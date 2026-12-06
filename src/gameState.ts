import { create } from "zustand";

interface GameState {
  upgradesOwned: Record<string, number>;
  storedResources: Record<string, number>;
  buildingTimers: Record<string, number>;
  buildingLevels: Record<string, number>;
  permanentUpgradesOwned: Record<string, number>;
  addResource: (resourceId: string, amount: number) => void;
  removeResource: (resourceId: string, amount: number) => void;
  setBuildingTimer: (buildingId: string, amount: number) => void;
  addPermanentUpgrade: (upgradeId: string, amount: number) => void;
  upgradeBuilding: (buildingId: string, amount: number) => void;
  rebirth: (currencyGained: number) => void;
}

export const useGameState = create<GameState>()((set) => ({
  upgradesOwned: {}, // e.g. {upgradeName: 3}
  storedResources: {
    syrup: 30,
    boiling_syrup: 0,
    pulled_sugar: 0,
    lettered_roll: 0,
    rock: 0,
    sugar_crystals: 0,
  }, // e.g. {syrup: 30}
  buildingTimers: {}, // e.g. {boiler: 1500}
  buildingLevels: {
    boiler: 1,
    puller: 1,
    letterer: 1,
    spaghettifier: 1,
  },
  permanentUpgradesOwned: {}, // e.g. {permanent1: 2}, kept after rebirth
  addResource: (resourceId: string, amount: number) =>
    set((state) => ({
      storedResources: {
        ...state.storedResources,
        [resourceId]: (state.storedResources[resourceId] ?? 0) + amount,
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
  addPermanentUpgrade: (upgradeId: string, amount: number) =>
    set((state) => ({
      permanentUpgradesOwned: {
        ...state.permanentUpgradesOwned,
        [upgradeId]: (state.permanentUpgradesOwned[upgradeId] ?? 0) + amount,
      },
    })),

  upgradeBuilding: (buildingId: string, amount: number) =>
    set((state) => ({
      buildingLevels: {
        ...state.buildingLevels,
        [buildingId]: amount,
      },
    })),

  // resets progress back to the start, but keeps sugar crystals and permanent upgrades
  rebirth: (currencyGained: number) =>
    set((state) => ({
      upgradesOwned: {},
      buildingTimers: {},
      storedResources: {
        syrup: 30,
        sugar_crystals:
          (state.storedResources["sugar_crystals"] ?? 0) + currencyGained,
      },
    })),
}));
