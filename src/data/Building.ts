// interface for building data
export interface Building {
  id: string;
  name: string;
  color: string;
  takes?: string;
  baseResourcesConverted: number;
  gives: string;
}

// list of buildings
export const buildings: Building[] = [
  {
    id: "boiler",
    name: "Boiler",
    color: "yellow",
    takes: "syrup",
    baseResourcesConverted: 1,
    gives: "boiling_syrup",
  },
  {
    id: "flavor_adder",
    name: "Flavor Adder",
    color: "yellow",
    takes: "boiling_syrup",
    baseResourcesConverted: 4,
    gives: "flavored_syrup",
  },
];
