export interface Building {
  id: string;
  name: string;
  color: string;
  baseTime: number; // milliseconds
  unlockedBy?: string; // upgrade id; always unlocked if not set
  takes?: {
    resourceId: string;
    amount: number;
  };
  gives: {
    resourceId: string;
    amount: number;
  };
}

export function getBuildingById(id: string) {
  return buildings.find((building) => building.id === id);
}

export function isBuildingUnlocked(
  building: Building,
  upgradesOwned: Record<string, number>,
) {
  return !building.unlockedBy || (upgradesOwned[building.unlockedBy] ?? 0) > 0;
}

export const buildings: Building[] = [
  {
    id: "syrup_pump",
    name: "Syrup Pump",
    color: "gold",
    baseTime: 4000,
    unlockedBy: "unlock_syrup_pump",
    gives: {
      resourceId: "syrup",
      amount: 1,
    },
  },
  {
    id: "boiler",
    name: "Boiler",
    color: "orange",
    baseTime: 5000,
    takes: {
      resourceId: "syrup",
      amount: 1,
    },
    gives: {
      resourceId: "boiling_syrup",
      amount: 1,
    },
  },
  {
    id: "puller",
    name: "Pulling Machine",
    color: "pink",
    baseTime: 6000,
    takes: {
      resourceId: "boiling_syrup",
      amount: 1,
    },
    gives: {
      resourceId: "pulled_sugar",
      amount: 1,
    },
  },
  {
    id: "letterer",
    name: "Lettering Folder",
    color: "aqua",
    baseTime: 7000,
    takes: {
      resourceId: "pulled_sugar",
      amount: 1,
    },
    gives: {
      resourceId: "lettered_roll",
      amount: 1,
    },
  },
  {
    id: "spaghettifier",
    name: "Spaghettifier",
    color: "salmon",
    baseTime: 10000,
    takes: {
      resourceId: "lettered_roll",
      amount: 1,
    },
    gives: {
      resourceId: "rock",
      amount: 1,
    },
  },
];
