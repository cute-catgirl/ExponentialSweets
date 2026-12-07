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
    id: "rock",
    name: "Candy Rock",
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
    id: "pulled_sugar",
    name: "Pulled Sugar",
  },
  {
    id: "lettered_roll",
    name: "Lettered Roll",
  },
  {
    id: "sugar_crystals",
    name: "Sugar Crystals", // rebirth currency
  },
];
