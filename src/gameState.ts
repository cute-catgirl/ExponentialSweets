import { create } from "zustand";

interface GameState {
  upgradesOwned: Record<string, number>;
  storedResources: Record<string, number>;
  addResource: (resourceId: string, amount: number) => void;
}

export const useGameState = create<GameState>()((set) => ({
  upgradesOwned: {},
  storedResources: {
    syrup: 100,
  },
  addResource: (resourceId: string, amount: number) =>
    set((state) => ({
      storedResources: {
        ...state.storedResources,
        [resourceId]: (state.storedResources[resourceId] ?? 0) + amount,
      },
    })),
}));
