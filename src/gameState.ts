import { create } from "zustand";

interface GameState {
  upgradesOwned: Record<number, number>;
  storedResources: Record<number, number>;
  addResource: (resourceId: number, amount: number) => void;
}

export const useGameState = create<GameState>()((set) => ({
  upgradesOwned: {},
  storedResources: {
    1: 1,
  },
  addResource: (resourceId: number, amount: number) =>
    set((state) => ({
      storedResources: {
        ...state.storedResources,
        [resourceId]: (state.storedResources[resourceId] ?? 0) + amount,
      },
    })),
}));
