import { useGameState } from "@/gameState";
import { permanentUpgrades, upgrades } from "./Upgrade";

// interface for building data
export interface Building {
  id: string;
  name: string;
  color: string;
  baseTime: number; // milliseconds
  takes?: {
    resourceId: string;
    amount: number;
  };
  gives: {
    resourceId: string;
    amount: number;
  };
}

// get a building buy an id
export function getBuildingById(id: string) {
  return buildings.find((building) => building.id === id);
}

export function getBuildingTimerMulti(buildingId: string) {
  const game = useGameState.getState();
  let timeMulti = 1;
  for (const upgrade of [...upgrades, ...permanentUpgrades]) {
    if (
      upgrade.buildingId == buildingId &&
      upgrade.upgradeTypeId == "reduceTime" &&
      game.upgradesOwned[upgrade.id] > 0
    ) {
      timeMulti *=
        (1 - upgrade.upgradeEffect) ** game.upgradesOwned[upgrade.id];
    }
  }
  return timeMulti;
}

export function getBuildingCostMulti(buildingId: string) {
  const game = useGameState.getState();
  let costMulti = 1;
  for (const upgrade of [...upgrades, ...permanentUpgrades]) {
    if (
      upgrade.buildingId == buildingId &&
      upgrade.upgradeTypeId == "reduceCost" &&
      game.upgradesOwned[upgrade.id] > 0
    ) {
      costMulti *=
        (1 - upgrade.upgradeEffect) ** game.upgradesOwned[upgrade.id];
    }
  }
  return costMulti;
}

export function getBuildingOutputMulti(buildingId: string) {
  const game = useGameState.getState();
  let outputMulti = 1;
  for (const upgrade of [...upgrades, ...permanentUpgrades]) {
    if (
      upgrade.buildingId == buildingId &&
      upgrade.upgradeTypeId == "increaseOutput" &&
      game.upgradesOwned[upgrade.id] > 0
    ) {
      outputMulti *=
        (1 + upgrade.upgradeEffect) ** game.upgradesOwned[upgrade.id];
    }
  }
  return outputMulti;
}

// list of buildings
export const buildings: Building[] = [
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
