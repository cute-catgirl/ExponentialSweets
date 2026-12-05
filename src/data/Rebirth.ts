import { Upgrade } from "./Upgrade";

export const candyPerCrystal = 1000;

export interface PermanentUpgrade extends Upgrade {
  maxOwned: number;
  color?: string; 
}

export const permanentUpgrades: PermanentUpgrade[] = [
  {
    id: "permanent1",
    buildingId: "boiler",
    upgradeTypeId: "reduceTime",
    name: "Eternal Flame",
    cost: {
      resourceId: "sugar_crystals",
      amount: 1,
    },
    upgradeEffect: 0.1,
    maxOwned: 5,
  },
  {
    id: "permanent2",
    buildingId: "flavor_adder",
    upgradeTypeId: "reduceTime",
    name: "Flavor Memory",
    cost: {
      resourceId: "sugar_crystals",
      amount: 2,
    },
    upgradeEffect: 0.1,
    maxOwned: 5,
  },
  {
    id: "permanent3",
    buildingId: "flavor_adder",
    upgradeTypeId: "increaseOutput",
    name: "Crystal Infusion",
    color: "plum",
    cost: {
      resourceId: "sugar_crystals",
      amount: 5,
    },
    upgradeEffect: 0.25,
    maxOwned: 4,
  },
];
