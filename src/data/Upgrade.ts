// interface for upgrade type data
export interface UpgradeType {
  id: string;
  name: string;
  description: string;
  effect: () => string;
}
// list of upgrade tpyes
export const upgradeTypes: UpgradeType[] = [
  {
    id: "syrupCount",
    name: "Syrup Shipments",
    description: "Increases syrup production by 1 per second.",
    effect: () => "TEST",
  },
  {
    id: "reduceTime",
    name: "Reduce Conversion Time",
    description: "Reduce {building} conversion time by {amount}",
    effect: () => "TEST",

    // reduces BUILDING convert time 5%
  },
  {
    id: "reduceCost",
    name: "Reduce Conversion Cost",
    description: "Reduce {building} conversion cost by {amount}",
    effect: () => "TEST",
  },
  {
    id: "increaseOutput",
    name: "Increase Conversion Output",
    description: "Increase {building} conversion output by {amount}",
    effect: () => "TEST",
  },
  {
    id: "unlockBuilding",
    name: "Unlock Building",
    description: "Unlock the {building}",
    effect: () => "TEST",
  },
];

// get an upgrade type buy an id
export function getUpgradeTypeById(id: string) {
  return upgradeTypes.find((upgradeType) => upgradeType.id === id);
}

// interface for upgrade data
export interface Upgrade {
  id: string;
  buildingId: string;
  upgradeTypeId: string;
  name: string;
  cost: {
    resourceId: string;
    amount: number;
  };
  upgradeEffect: number;
  maxOwned?: number;
  color?: string;
  permanent: boolean;
}

// list of upgrades
export const upgrades: Upgrade[] = [
  {
    id: "syrupShipment",
    buildingId: "syrup",
    upgradeTypeId: "syrupCount",
    name: "Syrup Shipments",
    color: "yellow",
    cost: {
      resourceId: "rock",
      amount: 5,
    },
    upgradeEffect: 1,
    permanent: false,
  },
  {
    id: "upgrade1",
    buildingId: "boiler",
    upgradeTypeId: "reduceTime",
    name: "Hotter Flames",
    cost: {
      resourceId: "rock",
      amount: 10,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade2",
    buildingId: "boiler",
    upgradeTypeId: "reduceCost",
    name: "Spill Catcher",
    cost: {
      resourceId: "rock",
      amount: 100,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade3",
    buildingId: "boiler",
    upgradeTypeId: "increaseOutput",
    name: "Anti-Stick Spray",
    cost: {
      resourceId: "rock",
      amount: 1000,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade4",
    buildingId: "puller",
    upgradeTypeId: "reduceTime",
    name: "Pullier Pulling",
    cost: {
      resourceId: "rock",
      amount: 10,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade5",
    buildingId: "puller",
    upgradeTypeId: "reduceCost",
    name: "Auto Flavouring",
    cost: {
      resourceId: "rock",
      amount: 100,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade6",
    buildingId: "puller",
    upgradeTypeId: "increaseOutput",
    name: "Air Injector",
    cost: {
      resourceId: "rock",
      amount: 1000,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade7",
    buildingId: "letterer",
    upgradeTypeId: "reduceTime",
    name: "Robotic Arms",
    cost: {
      resourceId: "rock",
      amount: 10,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade8",
    buildingId: "letterer",
    upgradeTypeId: "reduceCost",
    name: "Waste Recycler",
    cost: {
      resourceId: "rock",
      amount: 100,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade9",
    buildingId: "letterer",
    upgradeTypeId: "increaseOutput",
    name: "Folding Lessons",
    cost: {
      resourceId: "rock",
      amount: 1000,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade10",
    buildingId: "spaghettifier",
    upgradeTypeId: "reduceTime",
    name: "Faster Wheels",
    cost: {
      resourceId: "rock",
      amount: 10,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade11",
    buildingId: "spaghettifier",
    upgradeTypeId: "reduceCost",
    name: "Auto Spiraling",
    cost: {
      resourceId: "rock",
      amount: 100,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
  {
    id: "upgrade12",
    buildingId: "spaghettifier",
    upgradeTypeId: "increaseOutput",
    name: "Efficient Compression",
    cost: {
      resourceId: "rock",
      amount: 1000,
    },
    upgradeEffect: 0.05,
    permanent: false,
  },
];

export const permanentUpgrades: Upgrade[] = [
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
    permanent: true,
  },
  {
    id: "permanent2",
    buildingId: "puller",
    upgradeTypeId: "reduceTime",
    name: "Faster Pulling",
    cost: {
      resourceId: "sugar_crystals",
      amount: 2,
    },
    upgradeEffect: 0.1,
    maxOwned: 5,
    permanent: true,
  },
  {
    id: "permanent3",
    buildingId: "puller",
    upgradeTypeId: "increaseOutput",
    name: "Efficient Pulling",
    color: "plum",
    cost: {
      resourceId: "sugar_crystals",
      amount: 5,
    },
    upgradeEffect: 0.25,
    maxOwned: 4,
    permanent: true,
  },
  {
    id: "unlock_syrup_pump",
    buildingId: "syrup_pump",
    upgradeTypeId: "unlockBuilding",
    name: "Syrup Pump",
    cost: {
      resourceId: "sugar_crystals",
      amount: 15,
    },
    upgradeEffect: 0,
    maxOwned: 1,
    permanent: true,
  },
];

// get an upgrade by an id
export function getUpgradeById(id: string) {
  return upgrades.find((upgrade) => upgrade.id === id);
}
