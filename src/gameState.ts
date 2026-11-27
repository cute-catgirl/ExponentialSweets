import { create } from "zustand";

interface GameState {
  candy: number;
  upgradesOwned: Record<number, number>;
}

export const useGameState = create<GameState>()((set) => ({
  candy: 0,
  upgradesOwned: {},
}));
