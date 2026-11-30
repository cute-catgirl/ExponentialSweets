// interface for upgrade data
export interface Upgrade {
  id: string;
  name: String;
  cost: number;
  baseEffect: number;
}

// list of upgrades
export const upgrades: Upgrade[] = [
  {
    id: "upgrade1",
    name: "Low Upgrade",
    cost: 10,
    baseEffect: 1,
  },
  {
    id: "upgrade2",
    name: "Medium Upgrade",
    cost: 100,
    baseEffect: 10,
  },
  {
    id: "upgrade3",
    name: "High Upgrade",
    cost: 1000,
    baseEffect: 50,
  },
];
