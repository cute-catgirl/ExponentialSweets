import { create } from "zustand";

// Interface for the game state
interface GameState {
  upgradesOwned: Record<string, number>;
  storedResources: Record<string, number>;
  buildingTimers: Record<string, number>;
  addResource: (resourceId: string, amount: number) => void;
  removeResource: (resourceId: string, amount: number) => void;
  setBuildingTimer: (buildingId: string, amount: number) => void;
}

// Zustand store for the game state
export const useGameState = create<GameState>()((set) => ({
  upgradesOwned: {}, // e.g. {upgradeName: 3}
  storedResources: {
    syrup: 30,
  }, // e.g. {syrup: 30}
  buildingTimers: {}, // e.g. {boiler: 1500}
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
}));
