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

// list of buildings
export const buildings: Building[] = [
  {
    id: "boiler",
    name: "Boiler",
    color: "orange",
    baseTime: 5000,
    takes: {
      resourceId: "syrup",
      amount: 2,
    },
    gives: {
      resourceId: "boiling_syrup",
      amount: 1,
    },
  },
  {
    id: "flavor_adder",
    name: "Flavor Adder",
    color: "pink",
    baseTime: 10000,
    takes: {
      resourceId: "boiling_syrup",
      amount: 1,
    },
    gives: {
      resourceId: "flavored_syrup",
      amount: 1,
    },
  },
];
