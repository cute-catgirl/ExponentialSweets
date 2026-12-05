export interface Resource {
  id: string;
  name: string;
}

export function getResourceById(id: string) {
  return resources.find((resource) => resource.id === id);
}

// list of resources
export const resources: Resource[] = [
  {
    id: "candy",
    name: "Candy",
  },
  {
    id: "syrup",
    name: "Syrup",
  },
  {
    id: "boiling_syrup",
    name: "Boiling Syrup",
  },
  {
    id: "flavored_syrup",
    name: "Flavored Syrup",
  },
  {
    id: "sugar_crystals",
    name: "Sugar Crystals", // rebirth currency
  },
];
