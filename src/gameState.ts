import { create } from "zustand";

interface GameState {
  upgradesOwned: Record<string, number>;
  storedResources: Record<string, number>;
  buildingTimers: Record<string, number>;
  addResource: (resourceId: string, amount: number) => void;
  removeResource: (resourceId: string, amount: number) => void;
  setBuildingTimer: (buildingId: string, amount: number) => void;
}

export const useGameState = create<GameState>()((set) => ({
  upgradesOwned: {},
  storedResources: {},
  buildingTimers: {},
  buildingProgress: {},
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
