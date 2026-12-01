// interface for upgrade type data
export interface UpgradeType {
  id: string;
  name: string;
  effect: () => string;
};
// list of upgrade tpyes
export const upgradeTypes: UpgradeType[] = [
  {
    id: "reduceTime",
    name: "Reduce Convertion Time",
    effect: () => "TEST",
    // reduces BUILDING convert time 5%
  },
  {
    id: "reduceCost",
    name: "Reduce Convertion Cost",
    effect: () => "TEST",
  },
  {
    id: "IncreaseOutput",
    name: "Increase Convertion Output",
    effect: () => "TEST",
  },
];

// get an upgrade type buy an id
export function getUpgradeById(id: string) {
  return upgradeTypes.find((upgradeType) => upgradeType.id === id);
};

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
};

// list of upgrades
export const upgrades: Upgrade[] = [
  {
    id: "upgrade1",
    buildingId: "boiler",
    upgradeTypeId: "reduceTime",
    name: "Upgrade A",
    cost: {
      resourceId: "candy",
      amount: 10,
    },
    upgradeEffect: 0.05,
  },
  {
    id: "upgrade2",
    buildingId: "boiler",
    upgradeTypeId: "reduceCost",
    name: "Upgrade B",
    cost: {
      resourceId: "candy",
      amount: 100,
    },
    upgradeEffect: 0.05,
  },
  {
    id: "upgrade3",
    buildingId: "boiler",
    upgradeTypeId: "increaseOutput",
    name: "Upgrade C",
    cost: {
      resourceId: "candy",
      amount: 1000,
    },
    upgradeEffect: 0.05,
  },
];
